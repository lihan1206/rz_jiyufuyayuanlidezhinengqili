import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Control from './pages/Control';
import Alarms from './pages/Alarms';
import Settings from './pages/Settings';
import { useRecoilValue } from 'recoil';
import { authState } from './store/auth';

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
    const auth = useRecoilValue(authState);
    return auth.isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/" element={
                    <PrivateRoute>
                        <Layout />
                    </PrivateRoute>
                }>
                    <Route index element={<Dashboard />} />
                    <Route path="control" element={<Control />} />
                    <Route path="alarms" element={<Alarms />} />
                    <Route path="settings" element={<Settings />} />
                </Route>
            </Routes>
        </Router>
    );
}

export default App;
