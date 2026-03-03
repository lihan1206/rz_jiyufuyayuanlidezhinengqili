import { PrismaClient, Role, DeviceType } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
    const hashedPassword = await bcrypt.hash('123456', 10);

    // Users
    await prisma.user.upsert({
        where: { username: 'admin' },
        update: {},
        create: {
            username: 'admin',
            password: hashedPassword,
            role: Role.ADMIN,
        },
    });

    await prisma.user.upsert({
        where: { username: 'operator' },
        update: {},
        create: {
            username: 'operator',
            password: hashedPassword,
            role: Role.OPERATOR,
        },
    });

    // Devices
    const devices = [
        { name: '1号负压传感器', type: DeviceType.SENSOR_PRESSURE, unit: 'kPa', minVal: -10, maxVal: 50, address: 'sensor/pressure/1' },
        { name: '流量计', type: DeviceType.SENSOR_FLOW, unit: 'm³/h', minVal: 0, maxVal: 100, address: 'sensor/flow/1' },
        { name: '输送风机', type: DeviceType.ACTUATOR_FAN, address: 'actuator/fan/1' },
        { name: '出料阀', type: DeviceType.ACTUATOR_VALVE, address: 'actuator/valve/1' },
    ];

    for (const device of devices) {
        await prisma.device.create({ data: device });
    }

    // Strategies
    await prisma.controlStrategy.create({
        data: {
            name: '自动输送策略 A',
            kp: 0.5,
            ki: 0.1,
            kd: 0.05,
            targetVal: 25.0,
            isActive: true,
        },
    });

    console.log('Seed data created successfully');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
