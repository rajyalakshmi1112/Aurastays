import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import { app } from './app';

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

// Initialize Socket.io for Real-Time KDS, POS, and Front Desk Notifications
export const io = new SocketIOServer(server, {
  cors: {
    origin: process.env.CLIENT_URL || '*',
    methods: ['GET', 'POST'],
  },
});

io.on('connection', (socket) => {
  console.log(`[Socket.io] Client connected: ${socket.id}`);

  socket.on('join_outlet', (outletId: string) => {
    socket.join(`outlet:${outletId}`);
    console.log(`[Socket.io] Client ${socket.id} joined room outlet:${outletId}`);
  });

  socket.on('disconnect', () => {
    console.log(`[Socket.io] Client disconnected: ${socket.id}`);
  });
});

server.listen(PORT, () => {
  console.log(`🚀 [HMS API] Server running in ${process.env.NODE_ENV || 'development'} on port ${PORT}`);
  console.log(`📡 [HMS API] Health endpoint at http://localhost:${PORT}/api/v1/health`);
});
