import { Router, Response } from 'express';
import { z } from 'zod';
import { prisma } from '@hms/database';
import { authenticate, AuthenticatedRequest } from '../../middleware/auth';
import { requirePermission } from '../../middleware/rbac';

export const housekeepingRouter = Router();

housekeepingRouter.get(
  '/tasks',
  authenticate,
  requirePermission('housekeeping.tasks.view'),
  async (req: AuthenticatedRequest, res: Response, next) => {
    try {
      const tasks = await prisma.roomTask.findMany({
        include: { room: true },
        orderBy: [{ priority: 'desc' }, { startedAt: 'asc' }],
      });

      res.json({
        success: true,
        data: tasks,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      next(error);
    }
  }
);

housekeepingRouter.patch(
  '/tasks/:id/status',
  authenticate,
  requirePermission('housekeeping.tasks.update'),
  async (req: AuthenticatedRequest, res: Response, next) => {
    try {
      const { id } = req.params;
      const schema = z.object({
        status: z.enum(['PENDING', 'IN_PROGRESS', 'INSPECTED', 'COMPLETED']),
      });

      const { status } = schema.parse(req.body);

      const updated = await prisma.$transaction(async (tx) => {
        const task = await tx.roomTask.update({
          where: { id },
          data: {
            status,
            completedAt: status === 'COMPLETED' ? new Date() : undefined,
          },
          include: { room: true },
        });

        // Automatically update room's housekeeping status when task completes
        if (status === 'INSPECTED') {
          await tx.room.update({
            where: { id: task.roomId },
            data: { housekeepingStatus: 'INSPECTED' },
          });
        } else if (status === 'COMPLETED') {
          await tx.room.update({
            where: { id: task.roomId },
            data: { housekeepingStatus: 'VACANT_CLEAN' },
          });
        }

        return task;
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
