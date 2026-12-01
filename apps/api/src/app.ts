import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { healthRouter } from './modules/health/health.router';
import { authRouter } from './modules/auth/auth.router';
import { organisationRouter } from './modules/organisation/organisation.router';
import { posRouter } from './modules/pos/pos.router';
import { reservationsRouter } from './modules/reservations/reservations.router';
import { roomsRouter } from './modules/rooms/rooms.router';
import { membershipRouter } from './modules/membership/membership.router';
import { financeRouter } from './modules/finance/finance.router';
import { inventoryRouter } from './modules/inventory/inventory.router';
import { housekeepingRouter } from './modules/housekeeping/housekeeping.router';
import { receptionRouter } from './modules/reception/reception.router';
import { errorHandler } from './middleware/errorHandler';

dotenv.config();

export const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || true, credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Core API Domain Routers
app.use('/api/v1/health', healthRouter);
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/organisation', organisationRouter);
app.use('/api/v1/pos', posRouter);
app.use('/api/v1/reservations', reservationsRouter);
app.use('/api/v1/rooms', roomsRouter);
app.use('/api/v1/membership', membershipRouter);
app.use('/api/v1/finance', financeRouter);
app.use('/api/v1/inventory', inventoryRouter);
app.use('/api/v1/housekeeping', housekeepingRouter);
app.use('/api/v1/reception', receptionRouter);

// Centralized Error Handling
app.use(errorHandler);
