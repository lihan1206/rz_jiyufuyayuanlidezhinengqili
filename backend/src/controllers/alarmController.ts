import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authMiddleware } from '../middleware/authMiddleware';

const router = express.Router();
const prisma = new PrismaClient();

router.get('/active', authMiddleware, async (req, res, next) => {
    try {
        const alarms = await prisma.alarm.findMany({
            where: { isHandled: false },
            include: { device: true },
            orderBy: { createdAt: 'desc' }
        });
        res.json({ success: true, data: alarms });
    } catch (error) {
        next(error);
    }
});

router.post('/confirm', authMiddleware, async (req, res, next) => {
    try {
        const { alarmId } = req.body;
        await prisma.alarm.update({
            where: { id: alarmId },
            data: { isHandled: true }
        });
        res.json({ success: true, message: '报警已确认' });
    } catch (error) {
        next(error);
    }
});

router.get('/history', authMiddleware, async (req, res, next) => {
    try {
        const history = await prisma.alarm.findMany({
            include: { device: true },
            orderBy: { createdAt: 'desc' },
            take: 100
        });
        res.json({ success: true, data: history });
    } catch (error) {
        next(error);
    }
});

// Delete alert with UI confirmation (handled by frontend, backend provides delete endpoint)
router.delete('/:id', authMiddleware, async (req, res, next) => {
    try {
        const { id } = req.params;
        await prisma.alarm.delete({ where: { id: parseInt(id) } });
        res.json({ success: true, message: '报警记录已删除' });
    } catch (error) {
        next(error);
    }
});

export default router;
