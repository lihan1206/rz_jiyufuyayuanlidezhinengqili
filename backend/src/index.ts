import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';
import authRoutes from './controllers/authController';
import monitorRoutes from './controllers/monitorController';
import controlRoutes from './controllers/controlController';
import alarmRoutes from './controllers/alarmController';
import settingsRoutes from './controllers/settingsController';
import { errorMiddleware } from './middleware/errorMiddleware';

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST']
    }
});

app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/monitor', monitorRoutes);
app.use('/api/control', controlRoutes);
app.use('/api/alarm', alarmRoutes);
app.use('/api/settings', settingsRoutes);

// Error Handling
app.use(errorMiddleware);

const PORT = process.env.PORT || 8000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// Socket.io for real-time updates
io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);
    socket.on('disconnect', () => {
        console.log('Client disconnected');
    });
});

export { io };
