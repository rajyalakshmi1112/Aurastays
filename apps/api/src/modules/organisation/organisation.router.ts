import { Router, Response } from 'express';
import { prisma } from '@hms/database';
import { authenticate, AuthenticatedRequest } from '../../middleware/auth';
import { requirePermission } from '../../middleware/rbac';

export const organisationRouter = Router();

// List accessible properties
organisationRouter.get(
  '/properties',
  authenticate,
  requirePermission('property.view'),
  async (req: AuthenticatedRequest, res: Response, next) => {
    try {
      const user = req.user!;
      const whereClause = user.isSuperAdmin ? {} : { id: { in: user.propertyIds } };

      const properties = await prisma.property.findMany({
        where: whereClause,
        include: {
          outlets: {
            where: { isActive: true },
          },
        },
      });

      res.json({
        success: true,
        data: properties,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      next(error);
    }
  }
);

// List outlets and their dining tables
organisationRouter.get(
  '/properties/:propertyId/outlets',
  authenticate,
  requirePermission('property.view', { checkProperty: true }),
  async (req: AuthenticatedRequest, res: Response, next) => {
    try {
      const { propertyId } = req.params;
      const outlets = await prisma.outlet.findMany({
        where: { propertyId, isActive: true },
        include: {
          diningAreas: {
            include: {
              tables: true,
            },
          },
        },
      });

      res.json({
        success: true,
        data: outlets,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      next(error);
    }
  }
);
