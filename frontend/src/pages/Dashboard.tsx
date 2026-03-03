import { Row, Col, Card, Statistic, Table, Tag } from 'antd';
import ReactECharts from 'echarts-for-react';

const Dashboard = () => {
    // Mock data for visualization
    const sensorStatus = [
        { title: '负压', value: -42.5, unit: 'kPa', color: '#1677ff' },
        { title: '流量', value: 85.2, unit: 'm³/h', color: '#52c41a' },
        { title: '风机转速', value: 1450, unit: 'RPM', color: '#722ed1' },
        { title: '仓泵位', value: 65, unit: '%', color: '#faad14' },
    ];

    const trendOption = {
        title: { text: '负压变化趋势 (1h)' },
        tooltip: { trigger: 'axis' },
        xAxis: { type: 'time' },
        yAxis: { type: 'value', name: 'kPa' },
        series: [{
            name: '负压',
            type: 'line',
            smooth: true,
            areaStyle: {
                color: {
                    type: 'linear',
                    x: 0, y: 0, x2: 0, y2: 1,
                    colorStops: [{ offset: 0, color: '#1677ff' }, { offset: 1, color: '#ffffff' }]
                }
            },
            data: Array.from({ length: 20 }, (_, i) => [Date.now() - (20 - i) * 60000, -40 + Math.random() * 5])
        }]
    };

    const deviceColumns = [
        { title: '设备名称', dataIndex: 'name', key: 'name' },
        {
            title: '状态', dataIndex: 'status', key: 'status', render: (status: boolean) => (
                <Tag color={status ? 'success' : 'error'}>{status ? '在线' : '离线'}</Tag>
            )
        },
        { title: '当前读数', dataIndex: 'value', key: 'value' },
    ];

    const deviceData = [
        { key: '1', name: '1号输送风机', status: true, value: '1450 RPM' },
        { key: '2', name: '主进气阀', status: true, value: '开启' },
        { key: '3', name: '负压传感器', status: true, value: '-42.5 kPa' },
    ];

    return (
        <div className="space-y-6">
            <Row gutter={[16, 16]}>
                {sensorStatus.map((item, index) => (
                    <Col span={6} key={index}>
                        <Card className="hover:shadow-md transition-shadow">
                            <Statistic
                                title={item.title}
                                value={item.value}
                                precision={1}
                                valueStyle={{ color: item.color }}
                                suffix={item.unit}
                            />
                        </Card>
                    </Col>
                ))}
            </Row>

            <Row gutter={[16, 16]}>
                <Col span={16}>
                    <Card className="shadow-sm">
                        <ReactECharts option={trendOption} style={{ height: '400px' }} />
                    </Card>
                </Col>
                <Col span={8}>
                    <Card title="设备运行概览" className="shadow-sm">
                        <Table
                            columns={deviceColumns}
                            dataSource={deviceData}
                            pagination={false}
                            size="small"
                        />
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default Dashboard;
