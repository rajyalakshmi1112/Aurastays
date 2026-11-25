import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from './auth';
import { PermissionKey } from '@hms/shared-types';

export function requirePermission(permissionKey: PermissionKey, options?: { checkProperty?: boolean }) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const user = req.user;

    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Unauthenticated',
        timestamp: new Date().toISOString(),
      });
    }

    // Super Admin has break-glass universal override
    if (user.isSuperAdmin) {
      return next();
    }

    // Property scope check if requested
    if (options?.checkProperty) {
      const propertyId = (req.headers['x-property-id'] as string) || req.body?.propertyId;
      if (propertyId && !user.propertyIds.includes(propertyId)) {
        return res.status(403).json({
          success: false,
          error: 'Forbidden: You do not have access to this property',
          timestamp: new Date().toISOString(),
        });
      }
    }

    // Dynamic Permission Key check
    if (!user.permissions || !user.permissions.includes(permissionKey)) {
      return res.status(403).json({
        success: false,
        error: 'Forbidden',
        message: `Missing required permission: ${permissionKey}`,
        timestamp: new Date().toISOString(),
      });
    }

    next();
  };
}
