import React from 'react'
import ReactDOM from 'react-dom/client'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import { RecoilRoot } from 'recoil'
import App from './App.tsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <RecoilRoot>
            <ConfigProvider locale={zhCN} theme={{
                token: {
                    colorPrimary: '#1677ff',
                    borderRadius: 8,
                },
            }}>
                <App />
            </ConfigProvider>
        </RecoilRoot>
    </React.StrictMode>,
)
