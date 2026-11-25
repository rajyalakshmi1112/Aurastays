import { Router, Request, Response } from 'express';

export const healthRouter = Router();

healthRouter.get('/', (req: Request, res: Response) => {
  res.json({
    success: true,
    data: {
      status: 'healthy',
      system: 'AURAStays Hospitality OS & POS API',
      version: '1.1.0',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    },
  });
});
