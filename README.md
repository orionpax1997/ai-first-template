# AI-First Web 项目模板

基于 Next.js App Router 的全栈 Web 项目模板，集成现代前端技术栈。

## 技术栈

- **框架**: Next.js 16 (App Router)
- **UI**: shadcn/ui + Tailwind CSS
- **数据请求**: TanStack Query (通过 tRPC 集成)
- **API**: tRPC
- **数据库**: SQLite + Drizzle ORM
- **认证**: Better Auth (自托管)
- **数据校验**: Zod
- **环境变量**: T3 Env
- **代码规范**: TypeScript strict + Biome
- **包管理**: pnpm

## 快速开始

### 1. 安装依赖

```bash
pnpm install
```

### 2. 初始化数据库

```bash
pnpm db:push
```

### 3. 启动开发服务器

```bash
pnpm dev
```

打开 http://localhost:3000 查看项目。

## 项目结构

```
src/
├── app/                    # Next.js App Router 页面
│   ├── api/               # API 路由
│   │   ├── auth/          # 认证 API
│   │   └── trpc/          # tRPC API
│   ├── posts/             # 文章页面
│   ├── sign-in/           # 登录页面
│   └── sign-up/           # 注册页面
├── components/            # React 组件
│   ├── auth/              # 认证组件
│   └── ui/                # shadcn/ui 组件
├── lib/                   # 库和工具
│   ├── auth/              # 认证配置
│   ├── db/                # 数据库配置
│   └── trpc/              # tRPC 配置
└── server/                # 服务端代码
    └── routers/           # tRPC 路由
```

## 示例功能

项目包含一个完整的博客示例：

- 文章列表 (公开)
- 创建文章 (需要登录)
- 用户注册/登录

## 命令

| 命令 | 描述 |
|------|------|
| pnpm dev | 启动开发服务器 |
| pnpm build | 构建生产版本 |
| pnpm start | 启动生产服务器 |
| pnpm lint | 代码检查 |
| pnpm db:push | 推送数据库 schema |
| pnpm db:studio | 打开 Drizzle Studio |
