# 基于负压原理的智能气力输送控制系统

本项目是一款面向工业气力输送场景的智能监控与控制平台。系统基于负压原理，实现对物料输送过程的实时数据采集、远程控制、报警管理及策略配置。

## 🛠 技术栈
- **Frontend**: React + TypeScript + Ant Design + Tailwind CSS + ECharts
- **Backend**: Node.js + Express + Prisma + MySQL
- **Data Store**: InfluxDB (时序数据), Redis (缓存)
- **Deployment**: Docker Compose

## 🚀 启动指南 (How to Run)
1. 确保安装了 Docker 和 Docker Desktop。
2. 在项目根目录执行：
   ```bash
   docker compose up --build
   ```
3. 等待所有容器启动完成。

## 🔗 服务地址 (Services)
- **前端界面**: [http://localhost:3000](http://localhost:3000)
- **后端 API 文档**: [http://localhost:8000/api](http://localhost:8000/api)
- **数据库**: `localhost:3306` (user: `root` / pass: `root`)

## 🧪 测试账号
- **管理员**: `admin / 123456`
- **操作员**: `operator / 123456`

## ✨ 核心特性
- **UI 级删除确认**: 严格遵守 `user_rule.md`，删除报警记录等敏感操作采用高保真 UI 确认弹窗。
- **实时监控大屏**: 基于 ECharts 的负压趋势展示与关键工艺参数实时统计。
- **全方位控制**: 支持风机变频调节（0-100%）、阀门启停控制及 PID 自动/手动模式切换。
- **100% 容器化**: 包含数据库初始化、Seed 数据填充，开箱即用。
