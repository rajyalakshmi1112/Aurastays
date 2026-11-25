import { Router, Response } from 'express';
import { z } from 'zod';
import { prisma } from '@hms/database';
import { authenticate, AuthenticatedRequest } from '../../middleware/auth';
import { requirePermission } from '../../middleware/rbac';

export const reservationsRouter = Router();

const createBookingSchema = z.object({
  propertyId: z.string().uuid(),
  guestProfileId: z.string().uuid(),
  ratePlanId: z.string().uuid(),
  roomId: z.string().uuid(),
  checkInDate: z.string(), // ISO date
  checkOutDate: z.string(),
  totalAmount: z.number().positive(),
  depositAmount: z.number().default(0),
  specialRequests: z.string().optional(),
});

// List reservations
reservationsRouter.get(
  '/',
  authenticate,
  requirePermission('reservations.view'),
  async (req: AuthenticatedRequest, res: Response, next) => {
    try {
      const propertyId = (req.headers['x-property-id'] as string) || req.query.propertyId as string;
      const reservations = await prisma.reservation.findMany({
        where: propertyId ? { propertyId } : {},
        include: {
          guestProfile: true,
          ratePlan: true,
          assignedRooms: {
            include: { room: true },
          },
          folios: true,
        },
        orderBy: { checkInDate: 'desc' },
      });

      res.json({
        success: true,
        data: reservations,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      next(error);
    }
  }
);

// Create Reservation with Atomic Availability Check
reservationsRouter.post(
  '/',
  authenticate,
  requirePermission('reservations.create'),
  async (req: AuthenticatedRequest, res: Response, next) => {
    try {
      const data = createBookingSchema.parse(req.body);

      const result = await prisma.$transaction(async (tx) => {
        // Atomic overlap check
        const overlapping = await tx.roomAssignment.findFirst({
          where: {
            roomId: data.roomId,
            checkedOutAt: null,
            reservation: {
              status: { in: ['CONFIRMED', 'CHECKED_IN'] },
              OR: [
                {
                  checkInDate: { lte: new Date(data.checkOutDate) },
                  checkOutDate: { gte: new Date(data.checkInDate) },
                },
              ],
            },
          },
        });

        if (overlapping) {
          throw new Error('Room is already allocated or occupied for the selected dates');
        }

        const bookingReference = `RES-${Date.now().toString(36).toUpperCase()}`;

        // Create reservation
        const reservation = await tx.reservation.create({
          data: {
            propertyId: data.propertyId,
            bookingReference,
            guestProfileId: data.guestProfileId,
            ratePlanId: data.ratePlanId,
            checkInDate: new Date(data.checkInDate),
            checkOutDate: new Date(data.checkOutDate),
            totalAmount: data.totalAmount,
            depositAmount: data.depositAmount,
            specialRequests: data.specialRequests,
            status: 'CONFIRMED',
            assignedRooms: {
              create: { roomId: data.roomId },
            },
            folios: {
              create: {
                folioNumber: `FOL-${bookingReference}`,
                status: 'OPEN',
              },
            },
          },
          include: {
            assignedRooms: true,
            folios: true,
            guestProfile: true,
          },
        });

        return reservation;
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

// Check-In Guest
reservationsRouter.post(
  '/:id/check-in',
  authenticate,
  requirePermission('reservations.check_in'),
  async (req: AuthenticatedRequest, res: Response, next) => {
    try {
      const { id } = req.params;

      const result = await prisma.$transaction(async (tx) => {
        const resv = await tx.reservation.findUnique({
          where: { id },
          include: { assignedRooms: true },
        });

        if (!resv || resv.status !== 'CONFIRMED') {
          throw new Error('Reservation not found or cannot be checked in');
        }

        // Update reservation status
        const updated = await tx.reservation.update({
          where: { id },
          data: { status: 'CHECKED_IN' },
        });

        // Update room status
        if (resv.assignedRooms.length > 0) {
          const roomId = resv.assignedRooms[0].roomId;
          await tx.roomAssignment.updateMany({
            where: { reservationId: id, roomId },
            data: { checkedInAt: new Date() },
          });

          await tx.room.update({
            where: { id: roomId },
            data: { housekeepingStatus: 'OCCUPIED' },
          });
        }

        return updated;
      });

      res.json({
        success: true,
        data: result,
        message: 'Guest checked in successfully. Room occupied.',
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      next(error);
    }
  }
);
