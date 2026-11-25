import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { UserContext } from '@hms/shared-types';

export interface AuthenticatedRequest extends Request {
  user?: UserContext;
}

export function authenticate(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      error: 'Authentication token missing or invalid',
      timestamp: new Date().toISOString(),
    });
  }

  const token = authHeader.split(' ')[1];
  const jwtSecret = process.env.JWT_SECRET || 'dev_super_secret_jwt_key_change_in_production_min_32_chars';

  try {
    const decoded = jwt.verify(token, jwtSecret) as UserContext;
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: 'Token expired or invalid',
      timestamp: new Date().toISOString(),
    });
  }
}
