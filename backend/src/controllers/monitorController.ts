import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authMiddleware } from '../middleware/authMiddleware';
import { queryApi } from '../utils/influxClient';

const router = express.Router();
const prisma = new PrismaClient();

// Get current status of all devices
router.get('/status', authMiddleware, async (req, res, next) => {
    try {
        const devices = await prisma.device.findMany();
        // In a real app, we'd combine this with real-time data from Redis/InfluxDB
        res.json({ success: true, data: devices });
    } catch (error) {
        next(error);
    }
});

// Get historical trend data from InfluxDB
router.get('/history', authMiddleware, async (req, res, next) => {
    try {
        const { type, range = '1h' } = req.query;
        const fluxQuery = `
      from(bucket: "${process.env.INFLUXDB_BUCKET || 'sensor-data'}")
        |> range(start: -${range})
        |> filter(fn: (r) => r["_measurement"] == "sensor_reading")
        |> filter(fn: (r) => r["type"] == "${type}")
        |> aggregateWindow(every: 10s, fn: mean, createEmpty: false)
        |> yield(name: "mean")
    `;

        const results: any[] = [];
        queryApi.queryRows(fluxQuery, {
            next(row, tableMeta) {
                results.push(tableMeta.toObject(row));
            },
            error(error) {
                next(error);
            },
            complete() {
                res.json({ success: true, data: results });
            },
        });
    } catch (error) {
        next(error);
    }
});

export default router;
