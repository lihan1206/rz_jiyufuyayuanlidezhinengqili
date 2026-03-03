import { Layout as AntLayout, Menu, Button, Space, Typography } from 'antd';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
    DashboardOutlined,
    ControlOutlined,
    AlertOutlined,
    SettingOutlined,
    LogoutOutlined,
    ToolOutlined
} from '@ant-design/icons';
import { useRecoilState } from 'recoil';
import { authState } from '../store/auth';

const { Header, Content, Sider } = AntLayout;
const { Title } = Typography;

const Layout = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [auth, setAuth] = useRecoilState(authState);

    const handleLogout = () => {
        setAuth({ isAuthenticated: false, user: null, token: null });
        localStorage.removeItem('token');
        navigate('/login');
    };

    const menuItems = [
        { key: '/', icon: <DashboardOutlined />, label: '实时监控' },
        { key: '/control', icon: <ControlOutlined />, label: '控制操作' },
        { key: '/alarms', icon: <AlertOutlined />, label: '报警管理' },
        { key: '/settings', icon: <SettingOutlined />, label: '系统设置' },
    ];

    return (
        <AntLayout className="min-h-screen">
            <Sider collapsible theme="dark" className="shadow-lg">
                <div className="h-16 flex items-center justify-center gap-2 px-4 overflow-hidden">
                    <ToolOutlined className="text-blue-400 text-2xl" />
                    <span className="text-white font-bold text-lg truncate">基于负压原理的智能气力输送控制系统</span>
                </div>
                <Menu
                    theme="dark"
                    mode="inline"
                    selectedKeys={[location.pathname]}
                    items={menuItems}
                    onClick={({ key }) => navigate(key)}
                />
            </Sider>
            <AntLayout className="bg-slate-50">
                <Header className="bg-white px-6 flex items-center justify-between shadow-sm">
                    <Title level={4} className="m-0">智能气力输送监控平台</Title>
                    <Space>
                        <span className="text-gray-500">欢迎, {auth.user?.username}</span>
                        <Button type="text" icon={<LogoutOutlined />} onClick={handleLogout}>退出</Button>
                    </Space>
                </Header>
                <Content className="m-4 p-6 bg-white rounded-lg shadow-sm overflow-auto">
                    <Outlet />
                </Content>
            </AntLayout>
        </AntLayout>
    );
};

export default Layout;
