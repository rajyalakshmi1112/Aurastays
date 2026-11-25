import { Router, Response } from 'express';
import { z } from 'zod';
import { prisma } from '@hms/database';
import { authenticate, AuthenticatedRequest } from '../../middleware/auth';
import { requirePermission } from '../../middleware/rbac';

export const inventoryRouter = Router();

inventoryRouter.get(
  '/items',
  authenticate,
  requirePermission('inventory.view'),
  async (req: AuthenticatedRequest, res: Response, next) => {
    try {
      const propertyId = (req.headers['x-property-id'] as string) || req.query.propertyId as string;
      const items = await prisma.stockItem.findMany({
        where: propertyId ? { propertyId } : {},
        include: {
          batches: { include: { store: true } },
        },
      });

      res.json({
        success: true,
        data: items,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      next(error);
    }
  }
);

inventoryRouter.post(
  '/adjust',
  authenticate,
  requirePermission('inventory.adjust'),
  async (req: AuthenticatedRequest, res: Response, next) => {
    try {
      const schema = z.object({
        stockItemId: z.string().uuid(),
        storeId: z.string().uuid(),
        quantity: z.number(), // positive or negative
        reason: z.string(),
      });

      const { stockItemId, storeId, quantity, reason } = schema.parse(req.body);

      const result = await prisma.$transaction(async (tx) => {
        // Find or create batch
        const batch = await tx.stockBatch.findFirst({
          where: { stockItemId, storeId },
        });

        const currentQty = batch ? Number(batch.quantity) : 0;
        const newQty = currentQty + quantity;

        if (newQty < 0) {
          throw new Error('Negative stock not permitted');
        }

        if (batch) {
          await tx.stockBatch.update({
            where: { id: batch.id },
            data: { quantity: newQty },
          });
        }

        // Immutable stock ledger entry
        const ledger = await tx.stockLedger.create({
          data: {
            stockItemId,
            storeId,
            movementType: 'STOCK_ADJUSTMENT',
            quantity,
            balanceAfter: newQty,
            costPerUnit: batch ? batch.unitCost : 0,
            referenceDocId: reason,
          },
        });

        return { ledger, balance: newQty };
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
