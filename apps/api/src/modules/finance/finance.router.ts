import { Router, Response } from 'express';
import { prisma } from '@hms/database';
import { authenticate, AuthenticatedRequest } from '../../middleware/auth';
import { requirePermission } from '../../middleware/rbac';

export const financeRouter = Router();

// List Invoices
financeRouter.get(
  '/invoices',
  authenticate,
  requirePermission('finance.invoices.view'),
  async (req: AuthenticatedRequest, res: Response, next) => {
    try {
      const invoices = await prisma.invoice.findMany({
        include: { legalEntity: true },
        orderBy: { issuedDate: 'desc' },
      });

      res.json({
        success: true,
        data: invoices,
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      next(error);
    }
  }
);

// Execute Night Audit EOD Roll
financeRouter.post(
  '/night-audit',
  authenticate,
  requirePermission('finance.night_audit.run'),
  async (req: AuthenticatedRequest, res: Response, next) => {
    try {
      const propertyId = (req.headers['x-property-id'] as string) || req.body?.propertyId;
      if (!propertyId) {
        return res.status(400).json({ success: false, error: 'Property ID required' });
      }

      const result = await prisma.$transaction(async (tx) => {
        const property = await tx.property.findUnique({
          where: { id: propertyId },
        });

        if (!property) {
          throw new Error('Property not found');
        }

        // Advance current business date by 1 day
        const currentDate = new Date(property.currentBusinessDate);
        currentDate.setDate(currentDate.getDate() + 1);

        const updated = await tx.property.update({
          where: { id: propertyId },
          data: { currentBusinessDate: currentDate },
        });

        return {
          previousDate: property.currentBusinessDate,
          newBusinessDate: updated.currentBusinessDate,
          status: 'SUCCESS',
        };
      });

      res.json({
        success: true,
        data: result,
        message: 'Night audit completed successfully. Business date rolled forward.',
        timestamp: new Date().toISOString(),
      });
    } catch (error) {
      next(error);
    }
  }
);
