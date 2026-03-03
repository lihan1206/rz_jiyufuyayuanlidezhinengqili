import { useState } from 'react';
import { Form, Input, Button, Card, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useSetRecoilState } from 'recoil';
import { authState } from '../store/auth';
import axios from 'axios';

const Login = () => {
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const setAuth = useSetRecoilState(authState);

    const onFinish = async (values: any) => {
        setLoading(true);
        try {
            // In a real build, we'd use environment variables for the API URL
            const response = await axios.post('/api/auth/login', values);
            if (response.data.success) {
                setAuth({
                    isAuthenticated: true,
                    user: response.data.data.user,
                    token: response.data.data.token
                });
                localStorage.setItem('token', response.data.data.token);
                message.success('登录成功');
                navigate('/');
            }
        } catch (error) {
            message.error('用户名或密码错误');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="h-screen w-screen flex items-center justify-center bg-slate-100">
            <Card className="w-96 glass-morphism border-none" title={<h2 className="text-center text-primary font-bold">基于负压原理的智能气力输送控制系统</h2>}>
                <Form onFinish={onFinish}>
                    <Form.Item name="username" rules={[{ required: true, message: '请输入用户名' }]}>
                        <Input prefix={<UserOutlined />} placeholder="用户名" size="large" />
                    </Form.Item>
                    <Form.Item name="password" rules={[{ required: true, message: '请输入密码' }]}>
                        <Input.Password prefix={<LockOutlined />} placeholder="密码" size="large" />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" loading={loading} block size="large">
                            进入系统
                        </Button>
                    </Form.Item>
                </Form>
                <div className="text-center text-gray-400 text-xs">
                    测试账号: admin / 123456
                </div>
            </Card>
        </div>
    );
};

export default Login;
