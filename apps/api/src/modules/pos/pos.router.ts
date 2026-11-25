import { Router, Response } from 'express';
import { z } from 'zod';
import { prisma } from '@hms/database';
import { authenticate, AuthenticatedRequest } from '../../middleware/auth';
import { requirePermission } from '../../middleware/rbac';
import { io } from '../../server';

export const posRouter = Router();

// Validation Schemas
const createOrderSchema = z.object({
  outletId: z.string().uuid(),
  tableId: z.string().uuid().optional(),
  roomNumber: z.string().optional(),
  orderType: z.enum(['DINE_IN', 'TAKEAWAY', 'ROOM_SERVICE', 'BANQUET']),
  covers: z.number().int().min(1).default(1),
  items: z.array(
    z.object({
      menuItemId: z.string().uuid(),
      itemName: z.string(),
      quantity: z.number().int().min(1),
      unitPrice: z.number().positive(),
      modifiersText: z.string().optional(),
      courseSequence: z.enum(['BEVERAGE', 'STARTER', 'MAIN', 'DESSERT']).default('MAIN'),
      stationId: z.string().uuid().optional(),
    })
  ),
});

const payRoomFolioSchema = z.object({
  billId: z.string().uuid(),
  roomNumber: z.string(),
  guestSignature: z.string().optional(),
});

// 1. Create Order & Generate KOT
posRouter.post(
  '/orders',
  authenticate,
  requirePermission('pos.order.create'),
  async (req: AuthenticatedRequest, res: Response, next) => {
    try {
      const data = createOrderSchema.parse(req.body);
      const user = req.user!;

      // Execute in PostgreSQL atomic transaction
      const result = await prisma.$transaction(async (tx) => {
        // 1. Create POS Order
        const order = await tx.order.create({
          data: {
            outletId: data.outletId,
            tableId: data.tableId,
            roomNumber: data.roomNumber,
            orderType: data.orderType,
            covers: data.covers,
            serverName: user.fullName,
            status: 'OPEN',
          },
        });

        // 2. Update table status if DINE_IN
        if (data.tableId) {
          await tx.diningTable.update({
            where: { id: data.tableId },
            data: { status: 'OCCUPIED' },
          });
        }

        // 3. Create Order Lines
        const createdLines = [];
        for (const item of data.items) {
          const line = await tx.orderLine.create({
            data: {
              orderId: order.id,
              menuItemId: item.menuItemId,
              itemName: item.itemName,
              quantity: item.quantity,
              unitPrice: item.unitPrice,
              totalPrice: item.unitPrice * item.quantity,
              modifiersText: item.modifiersText,
              courseSequence: item.courseSequence,
              status: 'SENT_TO_KITCHEN',
            },
          });
          createdLines.push(line);
        }

        return { order, items: createdLines };
      });

      // Broadcast order event to KDS via Socket.io
      io.to(`outlet:${data.outletId}`).emit('ORDER_PLACED', {
        orderId: result.order.id,
        orderNumber: result.order.orderNumber,
        tableId: data.tableId,
        roomNumber: data.roomNumber,
        items: result.items,
        timestamp: new Date().toISOString(),
      });

      res.status(201).json({
        success: true,
        data: result,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      next(error);
    }
  }
);

// 2. Post Restaurant Bill to Hotel Room Folio (Section 6 & 9)
posRouter.post(
  '/bills/pay-room-folio',
  authenticate,
  requirePermission('folios.charge'),
  async (req: AuthenticatedRequest, res: Response, next) => {
    try {
      const { billId, roomNumber } = payRoomFolioSchema.parse(req.body);
      const user = req.user!;

      const result = await prisma.$transaction(async (tx) => {
        // 1. Fetch Bill
        const bill = await tx.bill.findUnique({
          where: { id: billId },
          include: { order: true },
        });

        if (!bill || bill.status === 'PAID' || bill.status === 'POSTED_TO_ROOM') {
          throw new Error('Bill not found or already settled');
        }

        // 2. Verify active checked-in reservation for roomNumber
        const room = await tx.room.findFirst({
          where: { roomNumber },
        });

        if (!room) {
          throw new Error(`Room ${roomNumber} not found`);
        }

        const activeAssignment = await tx.roomAssignment.findFirst({
          where: {
            roomId: room.id,
            checkedOutAt: null,
            reservation: { status: 'CHECKED_IN' },
          },
          include: {
            reservation: {
              include: {
                folios: { where: { status: 'OPEN' } },
                guestProfile: true,
              },
            },
          },
        });

        if (!activeAssignment || activeAssignment.reservation.folios.length === 0) {
          throw new Error(`No active checked-in guest with an open folio found for Room ${roomNumber}`);
        }

        const openFolio = activeAssignment.reservation.folios[0];

        // 3. Post charge line to guest room folio
        const folioLine = await tx.folioLine.create({
          data: {
            folioId: openFolio.id,
            chargeType: 'RESTAURANT_POS',
            description: `F&B Outlet Charge (Bill #${bill.billNumber})`,
            amount: bill.grandTotal,
            referenceId: bill.id,
            postedBy: user.fullName,
          },
        });

        // 4. Update Folio Balance
        await tx.folio.update({
          where: { id: openFolio.id },
          data: {
            balance: { increment: bill.grandTotal },
          },
        });

        // 5. Create Payment record for POS Bill
        const payment = await tx.payment.create({
          data: {
            billId: bill.id,
            method: 'ROOM_FOLIO',
            amount: bill.grandTotal,
            transactionRef: `FOLIO:${openFolio.folioNumber}`,
            status: 'SUCCESS',
          },
        });

        // 6. Mark Bill as POSTED_TO_ROOM
        const updatedBill = await tx.bill.update({
          where: { id: bill.id },
          data: { status: 'POSTED_TO_ROOM' },
        });

        return {
          bill: updatedBill,
          payment,
          folioLine,
          guestName: `${activeAssignment.reservation.guestProfile.firstName} ${activeAssignment.reservation.guestProfile.lastName}`,
          roomNumber,
        };
      });

      // Notify front desk in real-time
      io.emit('FOLIO_UPDATED', {
        roomNumber: result.roomNumber,
        guestName: result.guestName,
        chargeAmount: result.payment.amount,
        timestamp: new Date().toISOString(),
      });

      res.json({
        success: true,
        data: result,
        message: `Successfully posted charge of ${result.payment.amount} to Room ${result.roomNumber}`,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      next(error);
    }
  }
);
