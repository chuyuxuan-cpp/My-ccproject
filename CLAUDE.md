# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

介绍 Claude Code 的展示型网站，基于 Next.js 15 + Tailwind CSS v4 + shadcn/ui 构建，深色主题，橙色调 highlight。

## Commands

```bash
npm run dev        # 启动开发服务器 (http://localhost:3000)
npm run build      # 生产构建
npm run lint       # ESLint 检查
npm run start      # 启动生产服务器
```

## Tech Stack

- **框架**: Next.js 16 (App Router, Turbopack)
- **样式**: Tailwind CSS v4 + shadcn/ui (class-based 组件)
- **图标**: lucide-react
- **动效**: framer-motion
- **类型**: TypeScript

## 项目结构

```
src/
├── app/
│   ├── layout.tsx          # 全局布局（Navbar + Footer + 主题）
│   ├── page.tsx             # 首页（Hero + 特性网格 + CTA）
│   ├── features/page.tsx    # 功能特性（8 个特性卡片）
│   ├── getting-started/page.tsx  # 快速开始（4 步教程 + 代码块）
│   ├── pricing/page.tsx     # 定价方案（3 档：免费/Pro/Max）
│   ├── docs/page.tsx        # 文档导航（聚合外部链接）
│   └── download/page.tsx    # 下载页面（平台 + 安装命令）
├── components/
│   ├── navbar.tsx            # 顶部导航（响应式移动菜单）
│   └── footer.tsx            # 页脚（四栏链接）
└── lib/utils.ts              # shadcn clsx/cn 工具函数
```

## 设计规范

- 深色主题为默认，`bg-background` / `text-foreground`
- 强调色 `orange-500`，用于 CTA 按钮、标签、高亮边框
- 页面结构统一：label badge → h1 标题 → 描述 → 内容区块 → CTA
- 所有外部链接均 `target="_blank" rel="noopener noreferrer"`
- 使用 `framer-motion` 实现滚动渐入动画（`whileInView`）

## 注意事项

- 本网站仅为介绍用途，与 Anthropic 官方无关
- 所有外部链接指向 Anthropic 官方文档和 GitHub
- 页面均为静态生成（Static），无需后端 API
