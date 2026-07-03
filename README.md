# FocusBoard - 个人效率工作台

一个前后端分离的个人效率管理工具，前端使用 Vue3 + TypeScript + Vite，后端使用 Express + TypeScript + SQLite。

## 技术栈

### 前端
| 技术 | 用途 |
|------|------|
| Vue 3 | 前端框架（Composition API） |
| TypeScript | 类型安全 |
| Vite | 构建工具 |
| Pinia | 状态管理 |
| Vue Router | 页面路由 |
| Axios | HTTP 请求 |
| Vitest | 单元测试 |

### 后端
| 技术 | 用途 |
|------|------|
| Node.js | 运行时 |
| Express | Web 框架 |
| TypeScript | 类型安全 |
| better-sqlite3 | SQLite 数据库驱动 |
| Vitest + supertest | 测试 |

## 项目结构

```
FocusBoard/
├── package.json              # 根目录（统一启动命令）
├── README.md
├── client/                   # 前端项目
│   ├── package.json
│   ├── index.html
│   ├── vite.config.ts        # 含 API 代理配置
│   ├── tsconfig.json
│   ├── public/
│   ├── src/
│   │   ├── main.ts
│   │   ├── App.vue
│   │   ├── api/              # API 请求层（axios）
│   │   │   ├── http.ts       # axios 实例 + 响应拦截
│   │   │   ├── tasks.ts
│   │   │   ├── notes.ts
│   │   │   └── settings.ts
│   │   ├── stores/           # Pinia 状态管理
│   │   ├── views/            # 页面组件
│   │   ├── components/       # 通用组件
│   │   ├── layouts/
│   │   ├── router/
│   │   ├── types/
│   │   └── utils/
│   └── tests/
└── server/                   # 后端项目
    ├── package.json
    ├── tsconfig.json
    ├── data/
    │   └── focusboard.db     # SQLite 数据库文件（自动生成）
    ├── src/
    │   ├── index.ts          # 入口
    │   ├── app.ts            # Express 应用
    │   ├── db/
    │   │   ├── connection.ts # 数据库连接
    │   │   └── init.ts       # 建表初始化
    │   ├── routes/           # 路由
    │   │   ├── tasks.ts
    │   │   ├── notes.ts
    │   │   ├── settings.ts
    │   │   └── importExport.ts
    │   ├── services/         # 业务逻辑
    │   │   ├── taskService.ts
    │   │   ├── noteService.ts
    │   │   └── settingService.ts
    │   ├── utils/
    │   ├── types/
    │   └── middleware/
    └── tests/
```

## 快速启动

### 一键安装 + 启动

```bash
# 安装所有依赖（根目录 + client + server）
npm run install:all

# 同时启动前端和后端
npm run dev
```

### 分别启动

```bash
# 启动后端（默认端口 3000）
npm run dev:server

# 启动前端（默认端口 5173，自动代理 /api 到后端）
npm run dev:client
```

### 单独进入目录操作

```bash
# 后端
cd server
npm install
npm run dev        # 开发模式（热重载）
npm run build      # 编译 TypeScript
npm run test       # 运行测试

# 前端
cd client
npm install
npm run dev        # 开发模式
npm run build      # 生产构建
npm run test       # 运行测试
```

## 构建命令

```bash
# 构建全部
npm run build

# 分别构建
npm run build:client    # 输出到 client/dist/
npm run build:server    # 输出到 server/dist/
```

## 数据库说明

- 使用 **SQLite** 本地数据库，无需安装额外数据库服务
- 数据库文件位置：`server/data/focusboard.db`
- 首次启动后端时自动创建数据库和表结构
- 支持 WAL 模式，提升并发读写性能

### 数据表

**tasks 表**
| 字段 | 类型 | 说明 |
|------|------|------|
| id | TEXT PK | 唯一标识 |
| title | TEXT | 标题 |
| description | TEXT | 描述 |
| category | TEXT | 分类 |
| priority | TEXT | low/medium/high |
| dueDate | TEXT | 截止日期 |
| completed | INTEGER | 0=未完成 1=已完成 |
| createdAt | TEXT | 创建时间 |
| updatedAt | TEXT | 更新时间 |

**notes 表**
| 字段 | 类型 | 说明 |
|------|------|------|
| id | TEXT PK | 唯一标识 |
| title | TEXT | 标题 |
| content | TEXT | 内容 |
| createdAt | TEXT | 创建时间 |
| updatedAt | TEXT | 更新时间 |

**settings 表**
| 字段 | 类型 | 说明 |
|------|------|------|
| key | TEXT PK | 设置键 |
| value | TEXT | 设置值 |
| updatedAt | TEXT | 更新时间 |

## API 文档

所有接口前缀：`/api`

### 任务接口

| 方法 | 路径 | 说明 | 参数 |
|------|------|------|------|
| GET | /api/tasks | 获取任务列表 | ?keyword=&completed=&category=&priority= |
| GET | /api/tasks/:id | 获取单个任务 | — |
| POST | /api/tasks | 创建任务 | {title, description?, category?, priority?, dueDate?} |
| PUT | /api/tasks/:id | 更新任务 | {title?, description?, category?, priority?, dueDate?, completed?} |
| PATCH | /api/tasks/:id/toggle | 切换完成状态 | — |
| DELETE | /api/tasks/:id | 删除任务 | — |

### 笔记接口

| 方法 | 路径 | 说明 | 参数 |
|------|------|------|------|
| GET | /api/notes | 获取笔记列表 | ?keyword= |
| GET | /api/notes/:id | 获取单个笔记 | — |
| POST | /api/notes | 创建笔记 | {title, content?} |
| PUT | /api/notes/:id | 更新笔记 | {title?, content?} |
| DELETE | /api/notes/:id | 删除笔记 | — |

### 设置接口

| 方法 | 路径 | 说明 | 参数 |
|------|------|------|------|
| GET | /api/settings | 获取所有设置 | — |
| GET | /api/settings/:key | 获取单个设置 | — |
| PUT | /api/settings/:key | 更新设置 | {value} |

### 数据导入导出

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/export | 导出全部数据 |
| POST | /api/import | 导入数据（覆盖） |
| DELETE | /api/data | 清空所有数据 |

### 响应格式

```json
{
  "success": true,
  "data": { ... }
}
```

错误响应：
```json
{
  "success": false,
  "error": "错误信息"
}
```

## localStorage 到 SQLite 迁移

如果从第一版（localStorage 版）升级，系统会自动检测浏览器中的旧数据：

1. 打开 Settings 页面
2. 如果检测到 localStorage 中有旧数据，会显示"迁移本地数据"按钮
3. 点击后自动将旧数据导入到后端数据库
4. 迁移成功后可选择清除 localStorage 旧数据

也可以手动迁移：先导出旧版 JSON 文件，再通过新版导入功能上传。

## 测试

```bash
# 运行全部测试
npm run test

# 后端测试（21 个用例）
npm run test:server

# 前端测试（35 个用例）
npm run test:client
```

### 后端测试覆盖
- Health check
- 任务 CRUD + 切换完成状态
- 笔记 CRUD
- 设置读写
- 数据导入导出
- 数据清空
- 参数校验（空标题、无效数据）

### 前端测试覆盖
- 日期工具（延期判断、格式化）
- 统计计算（完成率、分类/优先级计数）
- localStorage 容错（损坏数据、异常捕获）
- 导入数据格式校验

## 常见问题

### 端口占用
- 后端默认端口 3000，可通过 `PORT` 环境变量修改
- 前端默认端口 5173，Vite 会自动尝试下一个可用端口

### 数据库文件不存在
- 后端启动时会自动创建 `server/data/` 目录和 `focusboard.db` 文件
- 如果目录权限不足，请手动创建 `server/data/` 目录

### 前端连接后端失败
- 确保后端已启动（`npm run dev:server`）
- 前端开发模式通过 Vite proxy 转发 `/api` 请求到 `localhost:3000`
- 生产部署时需要配置反向代理或让后端托管静态文件

### better-sqlite3 安装失败
- better-sqlite3 是原生模块，需要编译工具链
- Windows: `npm install -g windows-build-tools`
- macOS: 安装 Xcode Command Line Tools
- Linux: `apt install build-essential python3`

## 后续扩展建议

1. **登录认证** — 添加 JWT 认证，支持多用户
2. **暗色主题** — 利用 CSS 变量体系实现主题切换
3. **Docker 化** — Dockerfile + docker-compose 一键部署
4. **云端部署** — 部署到 VPS / Railway / Fly.io
5. **WebSocket** — 实时同步多端数据
6. **标签系统** — 任务支持多标签
7. **文件附件** — 笔记支持图片和文件上传
8. **PWA** — 添加 Service Worker，支持离线使用
9. **数据备份定时任务** — 后端定时自动备份数据库
10. **API 限流** — 添加 rate limiting 防止滥用
