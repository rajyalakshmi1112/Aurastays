import { Router, Response } from 'express';
import { z } from 'zod';
import { prisma } from '@hms/database';
import { authenticate, AuthenticatedRequest } from '../../middleware/auth';
import { requirePermission } from '../../middleware/rbac';

export const membershipRouter = Router();

// List Members with Tiers & Benefits
membershipRouter.get(
  '/',
  authenticate,
  requirePermission('membership.view'),
  async (req: AuthenticatedRequest, res: Response, next) => {
    try {
      const members = await prisma.member.findMany({
        include: {
          guestProfile: true,
          memberships: {
            include: {
              plan: true,
              tier: true,
              vouchers: true,
            },
          },
        },
      });

      res.json({
        success: true,
        data: members,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      next(error);
    }
  }
);

// Points Ledger - Append-Only Transaction
membershipRouter.post(
  '/:membershipId/points',
  authenticate,
  requirePermission('membership.points.adjust'),
  async (req: AuthenticatedRequest, res: Response, next) => {
    try {
      const { membershipId } = req.params;
      const schema = z.object({
        eventType: z.enum(['EARN', 'REDEEM', 'EXPIRE', 'ADJUST', 'REVERSE']),
        points: z.number().int(),
        notes: z.string().optional(),
      });

      const { eventType, points, notes } = schema.parse(req.body);

      const result = await prisma.$transaction(async (tx) => {
        const membership = await tx.membership.findUnique({
          where: { id: membershipId },
        });

        if (!membership) {
          throw new Error('Membership not found');
        }

        const newBalance = membership.pointsBalance + points;
        if (newBalance < 0) {
          throw new Error('Insufficient points balance');
        }

        // 1. Update membership points
        await tx.membership.update({
          where: { id: membershipId },
          data: { pointsBalance: newBalance },
        });

        // 2. Append to PointsLedger (Immutable)
        const entry = await tx.pointsLedger.create({
          data: {
            membershipId,
            eventType,
            points,
            balanceAfter: newBalance,
            referenceType: 'MANUAL_ADJUST',
            notes,
          },
        });

        return { entry, balance: newBalance };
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
