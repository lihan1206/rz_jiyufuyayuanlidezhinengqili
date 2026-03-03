import { Card, Tabs, Form, InputNumber, Button, Table } from 'antd';
import { SettingOutlined, UserOutlined, BellOutlined } from '@ant-design/icons';

const Settings = () => {
    const thresholdData = [
        { key: '1', name: '负压传感器 1', min: -10, max: 60, unit: 'kPa' },
        { key: '2', name: '流量计 1', min: 0, max: 120, unit: 'm³/h' },
        { key: '3', name: '温度传感器 1', min: 0, max: 80, unit: '°C' },
    ];

    const columns = [
        { title: '设备名称', dataIndex: 'name', key: 'name' },
        { title: '报警下限', dataIndex: 'min', key: 'min', render: (val: number) => <InputNumber defaultValue={val} /> },
        { title: '报警上限', dataIndex: 'max', key: 'max', render: (val: number) => <InputNumber defaultValue={val} /> },
        { title: '单位', dataIndex: 'unit', key: 'unit' },
        { title: '操作', key: 'action', render: () => <Button type="link">保存</Button> },
    ];

    const items = [
        {
            key: '1',
            label: <span><BellOutlined />报警阈值设置</span>,
            children: <Table columns={columns} dataSource={thresholdData} pagination={false} />,
        },
        {
            key: '2',
            label: <span><SettingOutlined />PID 控制参数</span>,
            children: (
                <Card className="max-w-md border-none">
                    <Form layout="vertical" initialValues={{ kp: 0.5, ki: 0.1, kd: 0.05, target: 45 }}>
                        <Form.Item label="比例系数 (Kp)" name="kp"><InputNumber className="w-full" /></Form.Item>
                        <Form.Item label="积分系数 (Ki)" name="ki"><InputNumber className="w-full" /></Form.Item>
                        <Form.Item label="微分系数 (Kd)" name="kd"><InputNumber className="w-full" /></Form.Item>
                        <Form.Item label="目标值 (Set Point)" name="target"><InputNumber className="w-full" addonAfter="kPa" /></Form.Item>
                        <Button type="primary" block>更新控制策略</Button>
                    </Form>
                </Card>
            ),
        },
        {
            key: '3',
            label: <span><UserOutlined />账号管理</span>,
            children: <div className="p-8 text-center text-gray-400">仅管理员可见</div>,
        },
    ];

    return (
        <Card className="shadow-sm">
            <Tabs defaultActiveKey="1" items={items} />
        </Card>
    );
};

export default Settings;
