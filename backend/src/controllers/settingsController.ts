import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authMiddleware, roleMiddleware } from '../middleware/authMiddleware';

const router = express.Router();
const prisma = new PrismaClient();

router.get('/thresholds', authMiddleware, async (req, res, next) => {
    try {
        const devices = await prisma.device.findMany({
            select: { id: true, name: true, minVal: true, maxVal: true }
        });
        res.json({ success: true, data: devices });
    } catch (error) {
        next(error);
    }
});

router.post('/thresholds', authMiddleware, roleMiddleware(['ADMIN', 'ENGINEER']), async (req, res, next) => {
    try {
        const { deviceId, minVal, maxVal } = req.body;
        await prisma.device.update({
            where: { id: deviceId },
            data: { minVal, maxVal }
        });
        res.json({ success: true, message: '阈值配置已更新' });
    } catch (error) {
        next(error);
    }
});

router.get('/strategies', authMiddleware, async (req, res, next) => {
    try {
        const strategies = await prisma.controlStrategy.findMany();
        res.json({ success: true, data: strategies });
    } catch (error) {
        next(error);
    }
});

export default router;
