import { InfluxDB, Point } from '@influxdata/influxdb-client';

const url = process.env.INFLUXDB_URL || 'http://localhost:8086';
const token = process.env.INFLUXDB_TOKEN || 'my-super-secret-auth-token';
const org = process.env.INFLUXDB_ORG || 'smart-factory';
const bucket = process.env.INFLUXDB_BUCKET || 'sensor-data';

const influxDB = new InfluxDB({ url, token });
export const writeApi = influxDB.getWriteApi(org, bucket);
export const queryApi = influxDB.getQueryApi(org);

export const saveSensorData = (type: string, value: number, unit: string) => {
    const point = new Point('sensor_reading')
        .tag('type', type)
        .tag('unit', unit)
        .floatField('value', value);
    writeApi.writePoint(point);
};
