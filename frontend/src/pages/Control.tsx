import { Row, Col, Card, Switch, Slider, InputNumber, Button, Space, List, Tag, message } from 'antd';
import { PlayCircleOutlined, StopOutlined, HistoryOutlined } from '@ant-design/icons';
import { useState } from 'react';

const Control = () => {
    const [fanSpeed, setFanSpeed] = useState(65);
    const [fanRunning, setFanRunning] = useState(false);
    const [autoMode, setAutoMode] = useState(true);

    const logs = [
        { time: '11:05:22', user: 'admin', action: '启动风机', status: '成功' },
        { time: '11:00:15', user: 'admin', action: '调节转速 -> 65%', status: '成功' },
        { time: '10:45:00', user: 'operator', action: '打开出料阀', status: '成功' },
    ];

    return (
        <div className="space-y-6">
            <Row gutter={[16, 16]}>
                <Col span={16}>
                    <div className="space-y-6">
                        <Card title="风机控制" className="shadow-sm">
                            <Row align="middle" gutter={24}>
                                <Col span={8}>
                                    <div className="flex flex-col items-center p-4 bg-slate-50 rounded-lg">
                                        <span className="text-gray-500 mb-2">运行状态</span>
                                        <Switch
                                            checked={fanRunning}
                                            onChange={(checked) => {
                                                setFanRunning(checked);
                                                message.success(checked ? '风机启动指令已下发' : '风机停止指令已下发');
                                            }}
                                            checkedChildren={<PlayCircleOutlined />}
                                            unCheckedChildren={<StopOutlined />}
                                        />
                                    </div>
                                </Col>
                                <Col span={16}>
                                    <div className="p-4">
                                        <span className="text-gray-500 mb-4 block">频率调节 (Hz)</span>
                                        <div className="flex items-center gap-4">
                                            <Slider
                                                className="flex-1"
                                                min={0}
                                                max={100}
                                                value={fanSpeed}
                                                onChange={(val) => setFanSpeed(val)}
                                                disabled={!fanRunning}
                                            />
                                            <InputNumber
                                                min={0}
                                                max={100}
                                                value={fanSpeed}
                                                onChange={(val) => setFanSpeed(val as number)}
                                                disabled={!fanRunning}
                                                addonAfter="%"
                                            />
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                        </Card>

                        <Card title="阀门控制" className="shadow-sm">
                            <Space size="large" className="w-full justify-around p-4">
                                <div className="flex flex-col items-center gap-2">
                                    <span className="text-gray-500">1号进气阀</span>
                                    <Button type="primary" shape="round" icon={<PlayCircleOutlined />}>开启</Button>
                                </div>
                                <div className="flex flex-col items-center gap-2">
                                    <span className="text-gray-500">2号进气阀</span>
                                    <Button type="primary" danger shape="round" icon={<StopOutlined />}>关闭</Button>
                                </div>
                                <div className="flex flex-col items-center gap-2">
                                    <span className="text-gray-500">出料隔离阀</span>
                                    <Button shape="round">手动点动</Button>
                                </div>
                            </Space>
                        </Card>
                    </div>
                </Col>

                <Col span={8}>
                    <div className="space-y-6">
                        <Card title="控制模式" className="shadow-sm">
                            <div className="flex justify-between items-center px-2">
                                <span>手动 / 自动切换</span>
                                <Switch
                                    checked={autoMode}
                                    onChange={(checked) => setAutoMode(checked)}
                                    checkedChildren="自动"
                                    unCheckedChildren="手动"
                                />
                            </div>
                            {autoMode && (
                                <div className="mt-4 p-3 bg-blue-50 text-blue-600 rounded text-sm">
                                    当前处于 PID 模糊控制自动模式
                                </div>
                            )}
                        </Card>

                        <Card title={<span><HistoryOutlined className="mr-2" />操作日志</span>} className="shadow-sm">
                            <List
                                size="small"
                                dataSource={logs}
                                renderItem={(item) => (
                                    <List.Item className="text-xs">
                                        <span className="text-gray-400">[{item.time}]</span>
                                        <span className="font-medium mx-2">{item.user}</span>
                                        <span className="flex-1">{item.action}</span>
                                        <Tag color="green" className="m-0 scale-75 origin-right">成功</Tag>
                                    </List.Item>
                                )}
                            />
                        </Card>
                    </div>
                </Col>
            </Row>
        </div>
    );
};

export default Control;
