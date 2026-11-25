import { Router, Response } from 'express';
import { z } from 'zod';
import { prisma } from '@hms/database';
import { authenticate, AuthenticatedRequest } from '../../middleware/auth';
import { requirePermission } from '../../middleware/rbac';

export const roomsRouter = Router();

roomsRouter.get(
  '/',
  authenticate,
  requirePermission('property.view'),
  async (req: AuthenticatedRequest, res: Response, next) => {
    try {
      const propertyId = (req.headers['x-property-id'] as string) || req.query.propertyId as string;
      const rooms = await prisma.room.findMany({
        where: propertyId ? { propertyId } : {},
        include: {
          roomType: true,
        },
        orderBy: [{ floor: 'asc' }, { roomNumber: 'asc' }],
      });

      res.json({
        success: true,
        data: rooms,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      next(error);
    }
  }
);

roomsRouter.patch(
  '/:id/status',
  authenticate,
  requirePermission('housekeeping.tasks.update'),
  async (req: AuthenticatedRequest, res: Response, next) => {
    try {
      const { id } = req.params;
      const schema = z.object({
        housekeepingStatus: z.enum(['VACANT_CLEAN', 'VACANT_DIRTY', 'OCCUPIED', 'INSPECTED', 'CLEANING_IN_PROGRESS']).optional(),
        maintenanceStatus: z.enum(['OPERATIONAL', 'OUT_OF_SERVICE', 'OUT_OF_ORDER', 'BLOCKED']).optional(),
      });

      const data = schema.parse(req.body);
      const updated = await prisma.room.update({
        where: { id },
        data,
      });

      res.json({
        success: true,
        data: updated,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      next(error);
    }
  }
);
