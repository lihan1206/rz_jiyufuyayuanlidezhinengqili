import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authMiddleware, roleMiddleware, AuthRequest } from '../middleware/authMiddleware';
import { io } from '../index';

const router = express.Router();
const prisma = new PrismaClient();

// Start/Stop device
router.post('/toggle', authMiddleware, roleMiddleware(['ADMIN', 'ENGINEER', 'OPERATOR']), async (req: AuthRequest, res, next) => {
    try {
        const { deviceId, action } = req.body;
        const user = req.user;

        const device = await prisma.device.findUnique({ where: { id: deviceId } });
        if (!device) return res.status(404).json({ success: false, message: '设备不存在' });

        // Mock PLC command via MQTT/Modbus normally goes here
        console.log(`Sending command ${action} to device ${device.name}`);

        // Log the control action
        await prisma.controlLog.create({
            data: {
                userId: user.userId,
                action: action === 'start' ? '启动' : '停止',
                content: `操作设备: ${device.name}`
            }
        });

        // Notify clients via WebSocket
        io.emit('device_status_change', { deviceId, status: action === 'start' });

        res.json({ success: true, message: '指令已下发' });
    } catch (error) {
        next(error);
    }
});

// Set fan speed
router.post('/set-speed', authMiddleware, async (req: AuthRequest, res, next) => {
    try {
        const { deviceId, speed } = req.body; // 0-100
        const user = req.user;

        await prisma.controlLog.create({
            data: {
                userId: user.userId,
                action: '调节转速',
                content: `设置风机转速为 ${speed}%`
            }
        });

        res.json({ success: true, message: `转速已设置为 ${speed}%` });
    } catch (error) {
        next(error);
    }
});

router.get('/logs', authMiddleware, async (req, res, next) => {
    try {
        const logs = await prisma.controlLog.findMany({
            include: { user: { select: { username: true } } },
            orderBy: { createdAt: 'desc' },
            take: 50
        });
        res.json({ success: true, data: logs });
    } catch (error) {
        next(error);
    }
});

export default router;
