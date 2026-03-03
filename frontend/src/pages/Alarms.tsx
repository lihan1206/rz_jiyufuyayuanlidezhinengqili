import { useState } from 'react';
import { Table, Tag, Button, Space, Card, Modal, Typography, message } from 'antd';
import { ExclamationCircleOutlined, DeleteOutlined, CheckOutlined } from '@ant-design/icons';
import { motion, AnimatePresence } from 'framer-motion';

const { Text } = Typography;

const Alarms = () => {
    const [data, setData] = useState([
        { id: 1, device: '1号负压传感器', type: '压差过高', severity: 'CRITICAL', status: '未处理', time: '2024-03-04 10:15:30' },
        { id: 2, device: '输送风机', type: '转速异常', severity: 'WARNING', status: '已处理', time: '2024-03-04 09:45:12' },
    ]);

    const handleDelete = (id: number) => {
        // Custom UI Design for Deletion (Per User Rule)
        Modal.confirm({
            title: <span className="text-red-600 font-bold">确认删除报警记录？</span>,
            icon: <ExclamationCircleOutlined className="text-red-500" />,
            content: (
                <div className="py-4">
                    <Text type="secondary">此操作将永久删除该条报警记录，删除后将无法在历史记录中找回。</Text>
                    <div className="mt-4 p-3 bg-red-50 rounded-lg border border-red-100">
                        <Text className="text-red-500">警告：记录删除可能影响日后的事故溯源分析。</Text>
                    </div>
                </div>
            ),
            okText: '确 认',
            cancelText: '取 消',
            okButtonProps: { danger: true, className: 'rounded-md px-6' },
            cancelButtonProps: { className: 'rounded-md px-6' },
            className: 'custom-modal',
            onOk: () => {
                setData(data.filter(item => item.id !== id));
                message.success('记录已成功清理');
            },
        });
    };

    const columns = [
        { title: '报警时间', dataIndex: 'time', key: 'time' },
        { title: '设备名称', dataIndex: 'device', key: 'device' },
        { title: '报警类型', dataIndex: 'type', key: 'type' },
        {
            title: '级别',
            dataIndex: 'severity',
            key: 'severity',
            render: (val: string) => (
                <Tag color={val === 'CRITICAL' ? 'red' : 'orange'}>{val === 'CRITICAL' ? '紧急' : '警告'}</Tag>
            )
        },
        {
            title: '状态',
            dataIndex: 'status',
            key: 'status',
            render: (val: string) => (
                <Tag color={val === '已处理' ? 'blue' : 'default'} icon={val === '已处理' ? <CheckOutlined /> : null}>
                    {val}
                </Tag>
            )
        },
        {
            title: '操作',
            key: 'action',
            render: (_: any, record: any) => (
                <Space size="middle">
                    {record.status === '未处理' && (
                        <Button type="link" onClick={() => message.info('处理报警中...')}>处理</Button>
                    )}
                    <Button
                        type="text"
                        danger
                        icon={<DeleteOutlined />}
                        onClick={() => handleDelete(record.id)}
                    >
                        删除
                    </Button>
                </Space>
            ),
        },
    ];

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
            >
                <Card title={<div className="flex justify-between items-center"><span>报警管理</span><Button type="primary">导出 CSV</Button></div>} className="shadow-sm">
                    <Table columns={columns} dataSource={data} rowKey="id" />
                </Card>
            </motion.div>
        </AnimatePresence>
    );
};

export default Alarms;
