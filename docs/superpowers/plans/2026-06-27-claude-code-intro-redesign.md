# Claude Code Intro Website — 全面升级实施计划

> **面向 AI 代理的工作者：** 必需子技能：使用 superpowers:subagent-driven-development（推荐）或 superpowers:executing-plans 逐任务实现此计划。步骤使用复选框（`- [ ]`）语法来跟踪进度。
>
> **目标：** 将 Claude Code 产品介绍网站从普通营销站升级为具有沉浸式分屏体验、交互式终端模拟器和强科技感的全面产品展示站
>
> **架构：** 首页采用左侧粘性终端 + 右侧滚动章节的两栏布局。终端模拟器作为独立客户端组件，通过 Intersection Observer + framer-motion 实现滚动驱动的场景切换。保留 /getting-started、/download、/pricing 三个独立页面，删除 /features 和 /docs。
>
> **技术栈：** Next.js 16 App Router + Tailwind CSS v4 + shadcn/ui + framer-motion v12 + lucide-react
>
> **设计规范：** `docs/superpowers/specs/2026-06-27-claude-code-intro-design.md`

---

## 文件结构总览

```
src/
├── app/
│   ├── layout.tsx              ← 修改：更新 metadata 和字体配置
│   ├── globals.css             ← 修改：添加赛博视觉效果（扫描线、网格、发光）
│   ├── page.tsx                ← 重写：全新分屏首页 + 6 章节
│   ├── getting-started/page.tsx ← 保留现有内容，微调样式
│   ├── download/page.tsx        ← 保留现有内容，微调样式
│   ├── pricing/page.tsx         ← 保留现有内容，微调样式
│   ├── features/page.tsx        ← 删除（内容合并到首页）
│   ├── docs/page.tsx            ← 删除（内容合并到首页）
│   └── favicon.ico              ← 保持不变
├── components/
│   ├── navbar.tsx               ← 修改：简化导航项（删除 features、docs）
│   ├── footer.tsx               ← 修改：精简链接，添加 GitHub 仓库链接
│   ├── terminal/
│   │   ├── index.tsx            ← 创建：终端模拟器主组件
│   │   ├── TerminalOutput.tsx   ← 创建：终端输出区域（含打字机动效）
│   │   ├── TerminalInput.tsx    ← 创建：终端输入框（含斜杠命令建议）
│   │   └── CommandSuggestions.tsx ← 创建：斜杠命令建议下拉面板
│   └── ui/
│       ├── badge.tsx            ← 保持不变
│       ├── button.tsx           ← 保持不变
│       ├── card.tsx             ← 保持不变
│       ├── navigation-menu.tsx  ← 保持不变
│       └── separator.tsx        ← 保持不变
├── lib/
│   └── utils.ts                 ← 保持不变
vercel.json                      ← 创建：Vercel 部署配置
```

---

### 任务 1：创建终端演示数据文件

**文件：** - 创建：`src/components/terminal/demo-data.ts`
- [ ] **步骤 1：创建文件并定义命令数据**
Create a TypeScript file that exports the demo output for each terminal command. Each command maps to an array of output lines with a `type` field ('output' | 'success' | 'error' | 'info') and `text` content.

```typescript
// src/components/terminal/demo-data.ts
export interface TerminalLine {
  type: "output" | "success" | "error" | "info";
  text: string;
  delay?: number;
}

export interface CommandDemo {
  command: string;
  description: string;
  lines: TerminalLine[];
}

export const commandDemos: Record<string, CommandDemo> = {
  help: {
    command: "/help",
    description: "显示所有可用命令",
    lines: [
      { type: "info", text: "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" },
      { type: "info", text: "  Claude Code — 可用命令列表" },
      { type: "info", text: "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" },
      { type: "output", text: "" },
      { type: "output", text: "  /help       显示此帮助信息" },
      { type: "output", text: "  /review     代码审查 — 检查代码质量与安全问题" },
      { type: "output", text: "  /debug      智能调试 — 分析错误并提供修复方案" },
      { type: "output", text: "  /plan       计划模式 — 生成执行计划再动手" },
      { type: "output", text: "  /compact    压缩上下文 — 清理对话历史节省 token" },
      { type: "output", text: "  /cost       显示当前会话的 token 消耗" },
      { type: "output", text: "  /sessions   列出并管理所有会话" },
      { type: "output", text: "  /skill      管理已安装的 skills" },
      { type: "output", text: "  /mcp        管理 MCP 服务器连接" },
      { type: "output", text: "  /config     查看或修改配置" },
      { type: "output", text: "  /permissions 编辑权限规则" },
      { type: "output", text: "  /teleport   跨设备迁移当前会话" },
      { type: "output", text: "  /rename     重命名当前会话" },
      { type: "output", text: "  /scout      快速搜索代码库" },
      { type: "output", text: "  /batch      批量执行多个命令" },
      { type: "output", text: "  /loop       循环执行任务直到完成" },
      { type: "output", text: "  /explore    扫描并分析项目结构" },
      { type: "output", text: "  /refactor   智能重构代码" },
      { type: "output", text: "  /workflow   动态工作流编排" },
      { type: "output", text: "" },
      { type: "success", text: "✓ 输入 / 查看命令建议，尝试体验吧！" },
    ],
  },
  review: {
    command: "/review",
    description: "代码审查 — 检查代码质量与安全问题",
    lines: [
      { type: "info", text: "🔍 正在审查代码库..." },
      { type: "output", text: "" },
      { type: "output", text: "扫描范围：src/ (47 files)" },
      { type: "output", text: "模式：全面审查（安全 + 性能 + 可维护性）" },
      { type: "output", text: "" },
      { type: "success", text: "✓ 扫描完成，发现 3 个潜在问题：" },
      { type: "output", text: "" },
      { type: "output", text: "  ⚠ src/api/users.ts:42 — [安全] 未授权访问" },
      { type: "output", text: "     用户缓存更新缺少互斥锁保护，并发请求可能导致数据竞争" },
      { type: "output", text: "" },
      { type: "output", text: "  ⚠ src/utils/parser.ts:18 — [性能] 低效的数组操作" },
      { type: "output", text: "     O(n²) 嵌套循环可以优化为 O(n) Map 查找" },
      { type: "output", text: "" },
      { type: "output", text: "  ⚠ src/middleware/auth.ts:7 — [设计] 魔法数字" },
      { type: "output", text: "     硬编码的 3600 应提取为常量和文档说明" },
      { type: "output", text: "" },
      { type: "success", text: "✓ 已自动修复 2 个问题并生成 commit" },
    ],
  },
  debug: {
    command: "/debug",
    description: "智能调试 — 分析错误并提供修复方案",
    lines: [
      { type: "info", text: "🐛 分析错误..." },
      { type: "output", text: "" },
      { type: "output", text: "错误信息：TypeError: Cannot read property 'map' of undefined" },
      { type: "output", text: "触发位置：src/components/UserList.tsx:15" },
      { type: "output", text: "" },
      { type: "output", text: "追踪调用链：" },
      { type: "output", text: "  UserList → fetchUsers() → API /users → response.users" },
      { type: "output", text: "" },
      { type: "success", text: "✓ 根因：API 返回结构变更，`data` 字段改名为 `results`" },
      { type: "output", text: "" },
      { type: "output", text: "修复方案：将 `response.data` 改为 `response.results`，并添加空值守卫" },
      { type: "output", text: "" },
      { type: "output", text: "已应用补丁：src/components/UserList.tsx" },
      { type: "success", text: "✓ 修复完成，运行测试..." },
      { type: "output", text: "  ✓ 3/3 tests passed" },
      { type: "success", text: "✓ 问题已解决。" },
    ],
  },
  plan: {
    command: "/plan",
    description: "计划模式 — 生成执行计划再动手",
    lines: [
      { type: "info", text: "📋 计划模式已启用 — 仅生成方案，不修改文件" },
      { type: "output", text: "" },
      { type: "output", text: "任务：为项目添加用户认证系统" },
      { type: "output", text: "" },
      { type: "output", text: "生成的执行计划：" },
      { type: "output", text: "" },
      { type: "output", text: "  1. 创建 src/lib/auth.ts — JWT 生成与验证工具" },
      { type: "output", text: "  2. 创建 src/middleware/auth.ts — 路由守卫中间件" },
      { type: "output", text: "  3. 修改 src/app/api/auth/route.ts — 登录/注册接口" },
      { type: "output", text: "  4. 创建 src/hooks/useAuth.ts — React Auth Hook" },
      { type: "output", text: "  5. 修改 src/components/LoginForm.tsx — 登录表单组件" },
      { type: "output", text: "" },
      { type: "output", text: "预计影响文件：6 个 | 新增行数：～320 | 修改行数：～85" },
      { type: "output", text: "" },
      { type: "success", text: "✓ 计划已生成。对方案满意后说『执行』即可开始。" },
    ],
  },
  compact: {
    command: "/compact",
    description: "压缩上下文 — 清理对话历史节省 token",
    lines: [
      { type: "info", text: "🗜 正在压缩对话上下文..." },
      { type: "output", text: "" },
      { type: "output", text: "当前上下文大小：128,450 tokens" },
      { type: "output", text: "保留策略：最近的 10 轮对话 + 关键决策摘要" },
      { type: "output", text: "" },
      { type: "output", text: "摘要生成中..." },
      { type: "output", text: "  ✓ 项目结构已记录" },
      { type: "output", text: "  ✓ 关键 API 接口已记录" },
      { type: "output", text: "  ✓ 用户偏好（TypeScript strict, Tailwind v4）已记录" },
      { type: "output", text: "" },
      { type: "success", text: "✓ 压缩完成！上下文从 128K → 12K tokens (节省 90.7%)" },
    ],
  },
  cost: {
    command: "/cost",
    description: "显示当前会话的 token 消耗",
    lines: [
      { type: "info", text: "💰 当前会话成本" },
      { type: "output", text: "" },
      { type: "output", text: "  模型：claude-sonnet-4-20250514" },
      { type: "output", text: "  输入 tokens：45,230" },
      { type: "output", text: "  输出 tokens：12,840" },
      { type: "output", text: "  缓存读：89,500" },
      { type: "output", text: "  缓存写：3,200" },
      { type: "output", text: "" },
      { type: "output", text: "  总消耗：≈ $0.82" },
      { type: "output", text: "  缓存命中率：94.3% 🎉" },
    ],
  },
  sessions: {
    command: "/sessions",
    description: "列出并管理所有会话",
    lines: [
      { type: "info", text: "📂 当前活跃会话" },
      { type: "output", text: "" },
      { type: "output", text: "  ● #1  用户认证重构    — 进行中 (2h 13m)" },
      { type: "output", text: "  ● #3  性能优化审计    — 等待中 (45m ago)" },
      { type: "output", text: "  ○ #7  周末实验：Rust FFI — 已暂停 (2d ago)" },
      { type: "output", text: "" },
      { type: "output", text: "  输入 /sessions switch <id> 切换会话" },
      { type: "output", text: "  输入 /sessions resume <id> 恢复已暂停的会话" },
    ],
  },
  skill: {
    command: "/skill",
    description: "管理已安装的 skills",
    lines: [
      { type: "info", text: "🎯 已安装的 Skills" },
      { type: "output", text: "" },
      { type: "output", text: "  ✓ brainstorming       需求分析与设计头脑风暴" },
      { type: "output", text: "  ✓ code-review         多维度代码审查 (bugs/perf/security)" },
      { type: "output", text: "  ✓ systematic-debugging 系统化故障排查" },
      { type: "output", text: "  ✓ test-driven-dev     TDD 工作流" },
      { type: "output", text: "  ✓ writing-plans       编写实施计划" },
      { type: "output", text: "  ✓ subagent-driven-dev 子代理驱动开发" },
      { type: "output", text: "  ✓ verification-before-completion 完成前验证" },
      { type: "output", text: "  ✓ workflow-runner     YAML 工作流执行" },
      { type: "output", text: "" },
      { type: "output", text: "  共 8 个 skills | 输入 /skill <name> 使用" },
    ],
  },
  mcp: {
    command: "/mcp",
    description: "管理 MCP 服务器连接",
    lines: [
      { type: "info", text: "🔌 MCP 服务器状态" },
      { type: "output", text: "" },
      { type: "output", text: "  ● firecrawl     connected    网页抓取与研究" },
      { type: "output", text: "  ● filesystem    connected    本地文件系统访问" },
      { type: "output", text: "  ○ postgres      disconnected  数据库查询（需要配置连接串）" },
      { type: "output", text: "" },
      { type: "output", text: "  MCP 让 Claude 连接外部服务——数据库、API、浏览器控制等。" },
      { type: "output", text: "  输入 /mcp add <name> 添加新服务器。" },
    ],
  },
  config: {
    command: "/config",
    description: "查看或修改 Claude Code 配置",
    lines: [
      { type: "info", text: "⚙️  当前配置" },
      { type: "output", text: "" },
      { type: "output", text: "  模型：claude-sonnet-4-20250514 (默认)" },
      { type: "output", text: "  最大输出：8192 tokens" },
      { type: "output", text: "  权限模式：默认（敏感操作需确认）" },
      { type: "output", text: "  编辑器：vim" },
      { type: "output", text: "  主题：dark" },
      { type: "output", text: "" },
      { type: "output", text: "  输入 /config <key> <value> 修改配置" },
      { type: "output", text: "  可用 .claude/settings.json 进行高级配置" },
    ],
  },
  permissions: {
    command: "/permissions",
    description: "管理权限规则",
    lines: [
      { type: "info", text: "🔐 权限规则" },
      { type: "output", text: "" },
      { type: "output", text: "  ALLOWED" },
      { type: "output", text: "    ✓ Read 所有文件 (*)" },
      { type: "output", text: "    ✓ Bash：ls, cat, grep, find, git status, git diff, git log" },
      { type: "output", text: "" },
      { type: "output", text: "  REQUIRES_APPROVAL" },
      { type: "output", text: "    ⚠ Bash：rm, mv, npm install, git push" },
      { type: "output", text: "    ⚠ Edit/Write：src/ 目录外的文件" },
      { type: "output", text: "" },
      { type: "output", text: "  DENIED" },
      { type: "output", text: "    ✗ Bash：sudo, rm -rf /, chmod 777" },
      { type: "output", text: "" },
      { type: "output", text: "  Claude Code 的权限系统让你对每一步操作保持掌控。" },
    ],
  },
  teleport: {
    command: "/teleport",
    description: "跨设备迁移当前会话",
    lines: [
      { type: "info", text: "📡 跨设备迁移会话" },
      { type: "output", text: "" },
      { type: "output", text: "  当前会话：用户认证重构 (#1)" },
      { type: "output", text: "" },
      { type: "output", text: "  可用设备：" },
      { type: "output", text: "    ● MacBook Pro — 上次活动 2 分钟前" },
      { type: "output", text: "    ○ 工作台式机 — 上次活动 3 天前" },
      { type: "output", text: "" },
      { type: "success", text: "✓ 会话已迁移。在目标设备上输入 /sessions 查看。" },
    ],
  },
  rename: {
    command: "/rename",
    description: "重命名当前会话",
    lines: [
      { type: "info", text: "✏️  重命名会话" },
      { type: "output", text: "" },
      { type: "output", text: "  当前名称：untitled" },
      { type: "output", text: "  新名称：用户认证系统重构" },
      { type: "output", text: "" },
      { type: "success", text: "✓ 会话已重命名为「用户认证系统重构」" },
    ],
  },
  scout: {
    command: "/scout",
    description: "快速搜索代码库",
    lines: [
      { type: "info", text: "🔎 搜索代码库" },
      { type: "output", text: "" },
      { type: "output", text: "查询：'useAuth'（跨文件搜索）" },
      { type: "output", text: "" },
      { type: "output", text: "  找到 7 个匹配：" },
      { type: "output", text: "    src/hooks/useAuth.ts:3     — 定义" },
      { type: "output", text: "    src/components/Login.tsx:8 — 导入使用" },
      { type: "output", text: "    src/components/Profile.tsx:5 — 导入使用" },
      { type: "output", text: "    src/app/page.tsx:12      — 导入使用" },
      { type: "output", text: "    src/middleware/auth.ts:4 — 导入使用" },
      { type: "output", text: "    src/app/api/auth/route.ts:7 — 使用引用" },
      { type: "output", text: "    src/types/auth.d.ts:1    — 类型定义" },
      { type: "output", text: "" },
      { type: "success", text: "✓ 搜索完成（23ms）" },
    ],
  },
  batch: {
    command: "/batch",
    description: "批量执行多个命令",
    lines: [
      { type: "info", text: "📦 批量执行模式" },
      { type: "output", text: "" },
      { type: "output", text: "  输入命令（空行结束）：" },
      { type: "output", text: "  > git status" },
      { type: "output", text: "  > npm run lint" },
      { type: "output", text: "  > npm test" },
      { type: "output", text: "  > (空行)" },
      { type: "output", text: "" },
      { type: "output", text: "  执行 [1/4]: git status" },
      { type: "success", text: "  ✓ On branch main | 3 files changed" },
      { type: "output", text: "" },
      { type: "output", text: "  执行 [2/4]: npm run lint" },
      { type: "success", text: "  ✓ 0 errors, 1 warning" },
      { type: "output", text: "" },
      { type: "output", text: "  执行 [3/4]: npm test" },
      { type: "success", text: "  ✓ 24/24 tests passed (1.2s)" },
      { type: "output", text: "" },
      { type: "success", text: "✓ 批量执行完毕：3 成功 / 0 失败" },
    ],
  },
  loop: {
    command: "/loop",
    description: "循环执行任务直到完成",
    lines: [
      { type: "info", text: "🔄 循环模式" },
      { type: "output", text: "" },
      { type: "output", text: "循环条件：所有 E2E 测试通过" },
      { type: "output", text: "最大迭代：10 次" },
      { type: "output", text: "" },
      { type: "output", text: "  [1/10] 运行测试... 5 failures" },
      { type: "output", text: "         分析失败 → 修复 pagination 逻辑 → 提交" },
      { type: "output", text: "" },
      { type: "output", text: "  [2/10] 运行测试... 2 failures" },
      { type: "output", text: "         分析失败 → 修复 timeout 配置 → 提交" },
      { type: "output", text: "" },
      { type: "output", text: "  [3/10] 运行测试... 0 failures" },
      { type: "output", text: "" },
      { type: "success", text: "✓ 循环结束！3 次迭代，所有测试通过。" },
    ],
  },
  explore: {
    command: "/explore",
    description: "扫描并分析项目结构",
    lines: [
      { type: "info", text: "📂 正在探索项目结构..." },
      { type: "output", text: "" },
      { type: "output", text: "项目：my-saas-app" },
      { type: "output", text: "堆栈：Next.js 14 + TypeScript + Prisma + PostgreSQL" },
      { type: "output", text: "" },
      { type: "output", text: "📁 目录结构：" },
      { type: "output", text: "  src/" },
      { type: "output", text: "  ├── app/               (App Router 页面)" },
      { type: "output", text: "  │   ├── (auth)/        (登录/注册路由组)" },
      { type: "output", text: "  │   ├── dashboard/     (仪表板页面)" },
      { type: "output", text: "  │   └── api/            (API 路由)" },
      { type: "output", text: "  ├── components/        (共享组件)" },
      { type: "output", text: "  │   ├── ui/            (shadcn 基础组件)" },
      { type: "output", text: "  │   ├── forms/         (表单组件)" },
      { type: "output", text: "  │   └── layouts/       (布局组件)" },
      { type: "output", text: "  ├── lib/               (工具函数)" },
      { type: "output", text: "  │   ├── auth.ts        (NextAuth 配置)" },
      { type: "output", text: "  │   └── db.ts          (Prisma 客户端)" },
      { type: "output", text: "  └── prisma/            (数据库 Schema)" },
      { type: "output", text: "" },
      { type: "success", text: "✓ 探索完成！共发现 47 个文件，12 个核心模块。输入 /help 查看可操作命令。" },
    ],
  },
  refactor: {
    command: "/refactor",
    description: "智能重构代码",
    lines: [
      { type: "info", text: "🔧 分析代码质量..." },
      { type: "output", text: "" },
      { type: "output", text: "扫描完成。发现需要改进的地方：" },
      { type: "output", text: "" },
      { type: "output", text: "  1. src/utils/parser.ts — 超大函数（120行），建议拆分" },
      { type: "output", text: "  2. src/api/handler.ts — 重复的 try-catch 块（3处）" },
      { type: "output", text: "  3. src/components/Form.tsx — 硬编码的样式常量" },
      { type: "output", text: "" },
      { type: "output", text: "应用重构模式：extract function + DRY原则" },
      { type: "output", text: "" },
      { type: "output", text: "  ✓ parser.ts: 拆分为 parseHeader / parseBody / parseFooter" },
      { type: "output", text: "  ✓ handler.ts: 提取统一的 handleApiError 函数" },
      { type: "output", text: "  ✓ Form.tsx: 样式常量提取为 CSS modules" },
      { type: "output", text: "" },
      { type: "output", text: "运行 lint..." },
      { type: "success", text: "  ✓ 0 errors, 0 warnings" },
      { type: "output", text: "" },
      { type: "success", text: "✓ 重构完成！3 个文件已优化，代码行数减少 15%。" },
    ],
  },
  workflow: {
    command: "/workflow",
    description: "动态工作流编排",
    lines: [
      { type: "info", text: "⚡ 动态工作流编排" },
      { type: "output", text: "" },
      { type: "output", text: "任务：将项目从 REST API 迁移到 GraphQL" },
      { type: "output", text: "" },
      { type: "output", text: "📋 工作流分解：" },
      { type: "output", text: "" },
      { type: "output", text: "  团队 Alpha（schema 设计）" },
      { type: "output", text: "    ├─ 子代理 #1：分析现有 REST 接口 → 生成 GraphQL Schema" },
      { type: "output", text: "    └─ 子代理 #2：设计 Schema 审查与优化" },
      { type: "output", text: "" },
      { type: "output", text: "  团队 Bravo（resolver 实现）" },
      { type: "output", text: "    ├─ 子代理 #3-6：并行转换 4 个核心 resolver" },
      { type: "output", text: "    └─ 子代理 #7：统一错误处理中间件" },
      { type: "output", text: "" },
      { type: "output", text: "  团队 Charlie（迁移验证）" },
      { type: "output", text: "    ├─ 子代理 #8：集成测试套件" },
      { type: "output", text: "    ├─ 子代理 #9：性能基准对比" },
      { type: "output", text: "    └─ 子代理 #10：迁移文档" },
      { type: "output", text: "" },
      { type: "output", text: "启动 10 个子代理并行执行..." },
      { type: "success", text: "  ✓ 10/10 子代理完成" },
      { type: "output", text: "" },
      { type: "success", text: "✓ 工作流完成！迁移结果：28 个 API 端点 → 完整 GraphQL Schema，测试覆盖率 98.7%。" },
    ],
  },
};

export const allCommands = Object.entries(commandDemos).map(([key, value]) => ({
  key,
  command: value.command,
  description: value.description,
}));

export const defaultSceneCommands = ["explore", "refactor", "debug", "review", "workflow"];
```

- [ ] **步骤 2：运行类型检查**
运行：`npx tsc --noEmit --pretty 2>&1 | head -20`
预期：无类型错误
- [ ] **步骤 3：Commit**
```bash
git add src/components/terminal/demo-data.ts
git commit -m "feat: add terminal demo data with all command simulations"
```

---

### 任务 2：创建 CommandSuggestions 下拉组件

**文件：** - 创建：`src/components/terminal/CommandSuggestions.tsx`
- [ ] **步骤 1：创建文件**
```tsx
// src/components/terminal/CommandSuggestions.tsx
"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { allCommands } from "./demo-data";
import { cn } from "@/lib/utils";

interface CommandSuggestionsProps {
  isOpen: boolean;
  filter: string;
  onSelect: (key: string) => void;
  position: { top: number; left: number };
}

export default function CommandSuggestions({
  isOpen,
  filter,
  onSelect,
  position,
}: CommandSuggestionsProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  const filtered = filter === "/"
    ? allCommands
    : allCommands.filter(
        (c) =>
          c.command.toLowerCase().startsWith(filter.toLowerCase()) ||
          c.description.toLowerCase().includes(filter.toLowerCase()),
      );

  useEffect(() => {
    setSelectedIndex(0);
  }, [filter]);

  useEffect(() => {
    if (listRef.current && selectedIndex >= 0) {
      const items = listRef.current.querySelectorAll("[data-index]");
      items[selectedIndex]?.scrollIntoView({ block: "nearest" });
    }
  }, [selectedIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(i + 1, filtered.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        onSelect(filtered[selectedIndex].key);
      } else if (e.key === "Escape") {
        onSelect("");
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filtered, selectedIndex, onSelect]);

  return (
    <AnimatePresence>
      {isOpen && filtered.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 8, scaleY: 0.95 }}
          animate={{ opacity: 1, y: 0, scaleY: 1 }}
          exit={{ opacity: 0, y: 8, scaleY: 0.95 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          className="absolute bottom-full left-0 mb-2 w-[480px] max-h-64 overflow-y-auto rounded-xl border border-border bg-card shadow-2xl shadow-black/40 overflow-hidden z-50"
          style={{ left: Math.min(position.left, 480 - 400) }}
        >
          <div className="px-3 py-2 border-b border-border/60 bg-muted/30">
            <span className="text-xs text-muted-foreground font-mono">
              输入 / 查看可用命令
            </span>
          </div>
          <div ref={listRef} className="p-1.5">
            {filtered.map((cmd, i) => (
              <button
                key={cmd.key}
                data-index={i}
                onClick={() => onSelect(cmd.key)}
                onMouseEnter={() => setSelectedIndex(i)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors",
                  i === selectedIndex
                    ? "bg-orange-500/10 text-orange-400"
                    : "text-foreground hover:bg-muted/80",
                )}
              >
                <code className="text-sm font-mono font-semibold min-w-[100px]">
                  {cmd.command}
                </code>
                <span className="text-xs text-muted-foreground truncate">
                  {cmd.description}
                </span>
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

- [ ] **步骤 2：运行类型检查**
运行：`npx tsc --noEmit --pretty 2>&1 | head -20`
预期：无类型错误
- [ ] **步骤 3：Commit**
```bash
git add src/components/terminal/CommandSuggestions.tsx
git commit -m "feat: add command suggestions dropdown component"
```

---

### 任务 3：创建 TerminalOutput 组件（打字机动效）

**文件：** - 创建：`src/components/terminal/TerminalOutput.tsx`
- [ ] **步骤 1：创建文件**
```tsx
// src/components/terminal/TerminalOutput.tsx
"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TerminalLine } from "./demo-data";

interface TerminalOutputProps {
  lines: TerminalLine[];
  cursorVisible: boolean;
}

const typeColors: Record<TerminalLine["type"], string> = {
  output: "text-foreground/85",
  success: "text-emerald-400",
  error: "text-red-400",
  info: "text-orange-400",
};

export default function TerminalOutput({
  lines,
  cursorVisible,
}: TerminalOutputProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  return (
    <div
      ref={scrollRef}
      className="flex-1 overflow-y-auto px-4 py-3 font-mono text-[13px] leading-relaxed scrollbar-thin"
    >
      <AnimatePresence initial={false}>
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.15, delay: 0.02 }}
            className={cn(typeColors[line.type], "whitespace-pre-wrap break-all")}
          >
            {line.text || " "}
          </motion.div>
        ))}
      </AnimatePresence>
      {cursorVisible && (
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="inline-block w-2 h-4 bg-orange-500 ml-0.5 align-middle"
        />
      )}
    </div>
  );
}
```

- [ ] **步骤 2：创建滚动条样式（在 globals.css 中添加）**

在 `src/app/globals.css` 的 `@layer base` 之后添加：
```css
/* Custom scrollbar for terminal */
.scrollbar-thin::-webkit-scrollbar {
  width: 4px;
}
.scrollbar-thin::-webkit-scrollbar-track {
  background: transparent;
}
.scrollbar-thin::-webkit-scrollbar-thumb {
  background: oklch(1 0 0 / 15%);
  border-radius: 2px;
}
.scrollbar-thin::-webkit-scrollbar-thumb:hover {
  background: oklch(1 0 0 / 25%);
}
```

- [ ] **步骤 3：运行类型检查**
运行：`npx tsc --noEmit --pretty 2>&1 | head -20`
预期：无类型错误
- [ ] **步骤 4：Commit**
```bash
git add src/components/terminal/TerminalOutput.tsx src/app/globals.css
git commit -m "feat: add TerminalOutput component with typewriter animation"
```

---

### 任务 4：创建 TerminalInput 组件

**文件：** - 创建：`src/components/terminal/TerminalInput.tsx`
- [ ] **步骤 1：创建文件**
```tsx
// src/components/terminal/TerminalInput.tsx
"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import CommandSuggestions from "./CommandSuggestions";

interface TerminalInputProps {
  onCommand: (command: string) => void;
  disabled: boolean;
  placeholder?: string;
}

export default function TerminalInput({
  onCommand,
  disabled,
  placeholder = "输入命令或 / 查看帮助...",
}: TerminalInputProps) {
  const [value, setValue] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const executeCommand = useCallback(
    (cmd: string) => {
      const trimmed = cmd.trim();
      if (!trimmed) return;
      onCommand(trimmed);
      setValue("");
      setShowSuggestions(false);
    },
    [onCommand],
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setValue(newValue);
    setShowSuggestions(newValue.startsWith("/"));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      executeCommand(value);
    } else if (e.key === "Escape") {
      setShowSuggestions(false);
    }
  };

  const handleSuggestionSelect = (key: string) => {
    const cmd = key.startsWith("/") ? key : `/${key}`;
    executeCommand(cmd);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <CommandSuggestions
        isOpen={showSuggestions}
        filter={value}
        onSelect={(key) => {
          setShowSuggestions(false);
          handleSuggestionSelect(key);
        }}
        position={{ top: 0, left: 0 }}
      />
      <div className="flex items-center gap-2 px-4 py-3 border-t border-border/60 bg-muted/20">
        <span className="text-orange-500 font-mono text-sm font-bold select-none">
          $
        </span>
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          placeholder={placeholder}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          className="flex-1 bg-transparent border-none outline-none font-mono text-sm text-foreground placeholder:text-muted-foreground/60 caret-orange-500"
        />
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-2 h-4 bg-orange-500/80"
        />
      </div>
    </div>
  );
}
```

- [ ] **步骤 2：运行类型检查**
运行：`npx tsc --noEmit --pretty 2>&1 | head -20`
预期：无类型错误
- [ ] **步骤 3：Commit**
```bash
git add src/components/terminal/TerminalInput.tsx
git commit -m "feat: add TerminalInput component with slash command autocomplete"
```

---

### 任务 5：创建 Terminal 主组件（组装 + 场景管理）

**文件：** - 创建：`src/components/terminal/index.tsx`
- [ ] **步骤 1：创建文件**
```tsx
// src/components/terminal/index.tsx
"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import TerminalOutput from "./TerminalOutput";
import TerminalInput from "./TerminalInput";
import {
  commandDemos,
  defaultSceneCommands,
  type CommandDemo,
  type TerminalLine,
} from "./demo-data";

interface TerminalProps {
  className?: string;
  // 当滚动到某个章节时，自动触发对应命令的演示
  activeScene?: string;
}

export default function Terminal({ className = "", activeScene }: TerminalProps) {
  const [history, setHistory] = useState<TerminalLine[][]>([
    [
      { type: "info", text: "Claude Code v2.1.193" },
      { type: "output", text: "输入 / 查看可用命令，或直接输入体验。" },
      { type: "output", text: "" },
    ],
  ]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentPrompt, setCurrentPrompt] = useState("~");
  const lastExecutedRef = useRef<string>("");

  // 响应滚动驱动的场景切换
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { amount: 0.5 });

  useEffect(() => {
    if (activeScene && activeScene !== lastExecutedRef.current) {
      lastExecutedRef.current = activeScene;
      runDemo(activeScene);
    }
  }, [activeScene]);

  const runDemo = useCallback((sceneKey: string) => {
    setIsProcessing(true);
    const demo = commandDemos[sceneKey];
    if (!demo) return;

    const promptLine: TerminalLine = {
      type: "info",
      text: `${currentPrompt}$ ${demo.command}`,
    };

    // Small delay before showing output
    setTimeout(() => {
      setHistory((prev) => [...prev, [promptLine]]);
      setTimeout(() => {
        setHistory((prev) => [...prev, demo.lines]);
        setIsProcessing(false);
      }, 300);
    }, 200);
  }, [currentPrompt]);

  const handleCommand = useCallback(
    (command: string) => {
      const key = command.startsWith("/") ? command.slice(1) : command;
      lastExecutedRef.current = key;
      runDemo(key);
    },
    [runDemo],
  );

  return (
    <div
      ref={heroRef}
      className={cn(
        "flex flex-col h-[520px] rounded-2xl border border-border/80",
        "bg-[#0d1117] shadow-2xl shadow-black/30",
        "overflow-hidden",
        className,
      )}
    >
      {/* Terminal header */}
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border/60 bg-[#161b22] flex-shrink-0">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]/80" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]/80" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]/80" />
        <span className="ml-3 text-xs text-[#8b949e] font-mono">
          {currentPrompt}
        </span>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-[10px] text-[#8b949e]/60 font-mono">
            claude v2.1
          </span>
        </div>
      </div>

      {/* Terminal output */}
      <TerminalOutput
        lines={history.flat()}
        cursorVisible={!isProcessing}
      />

      {/* Terminal input */}
      <TerminalInput
        onCommand={handleCommand}
        disabled={isProcessing}
        placeholder="输入 / 查看可用命令..."
      />
    </div>
  );
}
```

- [ ] **步骤 2：在顶部添加 cn 导入**

在文件顶部添加 `import { cn } from "@/lib/utils";`

- [ ] **步骤 3：运行类型检查**
运行：`npx tsc --noEmit --pretty 2>&1 | head -20`
预期：无类型错误
- [ ] **步骤 4：Commit**
```bash
git add src/components/terminal/index.tsx
git commit -m "feat: add Terminal component with scene-driven demos"
```

---

### 任务 6：重写首页 — 分屏布局 + 6 个章节

**文件：** - 重写：`src/app/page.tsx`
- [ ] **步骤 1：备份旧文件并创建新首页**
```tsx
// src/app/page.tsx
"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Terminal,
  Zap,
  Globe,
  Puzzle,
  Users,
  ChevronDown,
  ExternalLink,
  Copy,
  Check,
} from "lucide-react";
import TerminalComponent from "@/components/terminal";
import { commandDemos, defaultSceneCommands } from "@/components/terminal/demo-data";
import { cn } from "@/lib/utils";

const chapters = [
  {
    id: "understand",
    icon: Terminal,
    title: "能读代码的 AI",
    subtitle: "深度理解你的项目",
    description:
      "Claude Code 不只是文本补全工具——它能读取整个代码库，理解架构设计、依赖关系和数据流。无论是 10 个文件的小项目还是 10 万行的大型代码库，它都能快速建立认知地图。",
    features: [
      {
        title: "项目级上下文感知",
        desc: "自动扫描目录结构，理解模块关系，无需手动提供上下文文件。",
      },
      {
        title: "智能代码搜索",
        desc: "用自然语言描述你要找的功能，Claude Code 跨文件定位实现细节。",
      },
      {
        title: "依赖关系图谱",
        desc: "可视化追踪 import 链和调用关系，一眼看透复杂模块。",
      },
    ],
    demo: "explore",
    gradient: "from-cyan-500/10 to-blue-500/5",
    borderColor: "border-cyan-500/20",
  },
  {
    id: "create",
    icon: Zap,
    title: "能写代码的终端",
    subtitle: "编辑、重构、重写",
    description:
      "直接在终端中进行多文件协同编辑。Claude Code 理解跨文件依赖关系，能在不破坏现有功能的前提下安全重构代码。",
    features: [
      {
        title: "多文件协同编辑",
        desc: "同时修改多个相关文件，自动处理 import 和类型引用更新。",
      },
      {
        title: "智能重构",
        desc: "识别遗留代码模式，按现代最佳实践自动重写，保持行为一致。",
      },
      {
        title: "测试驱动开发",
        desc: "发现未测试的代码路径，生成匹配项目规范的测试用例。",
      },
    ],
    demo: "refactor",
    gradient: "from-violet-500/10 to-purple-500/5",
    borderColor: "border-violet-500/20",
  },
  {
    id: "execute",
    icon: Globe,
    title: "能跑命令的手",
    subtitle: "Computer Use + 终端操作",
    description:
      "从简单的 shell 命令到复杂的浏览器操控，Claude Code 不只是看代码——它能实际操作你的开发环境，完成端到端的任务。",
    features: [
      {
        title: "终端命令执行",
        desc: "直接在项目中运行构建、测试、lint 等命令，实时反馈结果。",
      },
      {
        title: "Computer Use",
        desc: "打开浏览器、导航到 Stack Overflow、截取页面截图——像人类一样操作计算机。",
      },
      {
        title: "Git 自动化",
        desc: "自动管理分支、提交变更、生成规范的 commit message、创建 PR。",
      },
    ],
    demo: "debug",
    gradient: "from-emerald-500/10 to-teal-500/5",
    borderColor: "border-emerald-500/20",
  },
  {
    id: "scale",
    icon: Puzzle,
    title: "会自动批量的指挥官",
    subtitle: "Dynamic Workflows",
    description:
      "2026 年 5 月正式发布的 Dynamic Workflows 功能，让 Claude 在单个会话中动态编排 tens-to-hundreds 个并行子代理。从代码迁移到安全审计，大规模任务不再是瓶颈。",
    features: [
      {
        title: "并行子代理编排",
        desc: "Claude 自主决定任务分解策略，调度数十个子代理并行执行。",
      },
      {
        title: "自检验证",
        desc: "执行完成后自动跨代理交叉验证结果，确保一致性。",
      },
      {
        title: "真实案例：Bun 的 Zig→Rust 重写",
        desc: "75 万行代码，11 天，99.8% 测试通过率——全部由 Dynamic Workflows 完成。",
      },
    ],
    demo: "workflow",
    gradient: "from-amber-500/10 to-orange-500/5",
    borderColor: "border-amber-500/20",
  },
  {
    id: "extend",
    icon: Users,
    title: "能扩展的大脑",
    subtitle: "MCP + Skills + Hooks + Plugins",
    description:
      "通过 Model Context Protocol 连接外部服务，用 Skills 复用工作流，用 Hooks 自动化生命周期事件，用 Plugins 打包分发——Claude Code 是一个开放平台。",
    features: [
      {
        title: "MCP 生态",
        desc: "连接 Google Drive、Jira、Slack、数据库、浏览器控制等数百种服务。",
      },
      {
        title: "Skills & Hooks",
        desc: "预构建的 /review /debug /test 等Skills，配合 Hooks 实现自动化。",
      },
      {
        title: "CLAUDE.md 记忆",
        desc: "项目根目录的 CLAUDE.md 文件让 Claude 记住你的编码规范和架构约定。",
      },
    ],
    demo: "skill",
    gradient: "from-pink-500/10 to-rose-500/5",
    borderColor: "border-pink-500/20",
  },
  {
    id: "teams",
    icon: Users,
    title: "能合作的队友",
    subtitle: "Agent Teams",
    description:
      "多个独立的 Claude Code 会话通过 P2P 通信组成团队。每个成员有独立的上下文和工具权限，通过共享任务列表协作完成复杂任务。",
    features: [
      {
        title: "P2P 会话通信",
        desc: "独立会话之间消息传递，每个成员专注不同的子任务。",
      },
      {
        title: "共享任务列表",
        desc: "全局任务板协调多个代理的工作进度，自动分配和追踪。",
      },
      {
        title: "竞争假设研究",
        desc: "让不同的代理从不同角度分析同一个问题，交叉验证结论。",
      },
    ],
    demo: "sessions",
    gradient: "from-sky-500/10 to-indigo-500/5",
    borderColor: "border-sky-500/20",
  },
];

function ChapterSection({
  chapter,
  index,
}: {
  chapter: typeof chapters[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.3, once: false });

  return (
    <section
      ref={ref}
      id={chapter.id}
      className="py-20 md:py-28 min-h-screen flex items-center"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-xl",
                  "bg-gradient-to-br",
                  chapter.gradient,
                  "border",
                  chapter.borderColor,
                )}
              >
                <chapter.icon
                  size={20}
                  className={cn(
                    "text-foreground/80",
                    chapter.id === "scale" && "text-orange-400",
                  )}
                />
              </div>
              <span className="text-xs font-mono text-muted-foreground tracking-wider uppercase">
                Chapter {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-2">
              {chapter.title}
            </h2>
            <p className="text-lg text-orange-400/80 font-mono mb-6">
              {chapter.subtitle}
            </p>
            <p className="text-base text-muted-foreground leading-relaxed mb-10 max-w-lg">
              {chapter.description}
            </p>

            <div className="space-y-4">
              {chapter.features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={
                    isInView
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 10 }
                  }
                  transition={{
                    duration: 0.4,
                    delay: 0.15 + i * 0.1,
                    ease: "easeOut",
                  }}
                  className="group rounded-xl border border-border/60 bg-card/50 p-4 hover:border-orange-500/20 hover:shadow-lg hover:shadow-orange-500/5 transition-all duration-300"
                >
                  <h3 className="text-sm font-semibold text-foreground mb-1.5">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={
              isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }
            }
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="hidden lg:block"
          >
            <div
              className={cn(
                "absolute right-0 top-1/2 -translate-y-1/2 w-[45%]",
                index === 0 && "relative top-0 translate-y-0",
              )}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const [activeScene, setActiveScene] = useState<string>("explore");
  const [copied, setCopied] = useState(false);

  return (
    <div>
      {/* ── Navbar (import from component) ── */}

      {/* ── Hero Section ── */}
      <section ref={heroRef} className="relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-orange-500/5 via-transparent to-transparent" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, oklch(1 0 0 / 80%) 1px, transparent 0)",
              backgroundSize: "32px 32px",
            }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-16 md:pt-24 pb-12 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/5 px-4 py-1.5 text-sm font-medium text-orange-400 mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500" />
              </span>
              Anthropic 官方出品
            </motion.span>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
              <span className="bg-gradient-to-r from-foreground via-foreground to-muted-foreground bg-clip-text text-transparent">
                用 Claude Code
              </span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-orange-400 to-orange-500 bg-clip-text text-transparent">
                重新定义编程
              </span>
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              你的 AI 编程伙伴，运行在终端中。理解你的项目，读写文件，执行命令，
              提交代码——让开发效率提升数倍。
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/getting-started"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-0.5 transition-all duration-300"
              >
                开始使用
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-3.5 text-base font-medium text-foreground hover:bg-muted/50 transition-colors"
              >
                查看定价
              </Link>
            </div>

            {/* Install command */}
            <div className="mt-8 inline-flex items-center gap-3 rounded-xl border border-border/60 bg-muted/30 px-5 py-2.5">
              <span className="text-muted-foreground text-sm font-mono">
                npm install -g @anthropic-ai/claude-code
              </span>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(
                    "npm install -g @anthropic-ai/claude-code",
                  );
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Copy install command"
              >
                {copied ? (
                  <Check size={14} className="text-emerald-400" />
                ) : (
                  <Copy size={14} />
                )}
              </button>
            </div>
          </motion.div>

          {/* Hero visual — Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-16 max-w-3xl mx-auto"
          >
            <TerminalComponent
              className="mx-auto"
              activeScene={activeScene}
            />
          </motion.div>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="flex justify-center mt-10"
          >
            <ChevronDown className="text-muted-foreground/40 animate-bounce" size={20} />
          </motion.div>
        </div>
      </section>

      {/* ── Chapter Sections ── */}
      {chapters.map((chapter, i) => (
        <ChapterSection key={chapter.id} chapter={chapter} index={i} />
      ))}

      {/* ── Pricing Section (full-width) ── */}
      <section className="py-24 border-t border-border/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/5 px-4 py-1.5 text-sm font-medium text-orange-400 mb-6">
              💰 定价方案
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              选择适合你的方案
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              从免费体验开始，按需升级
            </p>
          </motion.div>

          {/* Pricing cards — same as pricing page */}
          <PricingCards />
        </div>
      </section>

      {/* ── CTA Section (full-width) ── */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-500/[0.03] to-transparent" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-orange-500/20 bg-gradient-to-br from-orange-500/[0.03] to-orange-600/[0.02] p-10 sm:p-16 text-center"
          >
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4">
              准备好重新定义你的编程方式了吗？
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
              一行命令，将 AI 编程能力带到你的终端。
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/getting-started"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-0.5 transition-all duration-300"
              >
                立即开始
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </Link>
              <a
                href="https://claude.ai/code"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-base font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                访问 claude.ai/code
                <ExternalLink size={16} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-border/30 bg-muted/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-orange-400 to-orange-600 text-white font-bold text-sm">
                CC
              </div>
              <span className="text-lg font-bold tracking-tight text-foreground">
                Claude Code
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              本网站仅为介绍用途，与 Anthropic 官方无关。
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/anthropics/claude-code"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="GitHub"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href="https://docs.anthropic.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                文档
              </a>
              <a
                href="https://github.com/chuyuxuan-cpp/My-ccproject"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                源码
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ── Pricing Cards (inline, used on home page) ── */
function PricingCards() {
  const plans = [
    {
      name: "免费",
      price: "$0",
      period: "/月",
      desc: "适合个人体验和轻量使用",
      features: [
        "基于 Claude Haiku 模型",
        "基础代码生成能力",
        "速率限制：20 req/min",
        "社区支持",
        "公共项目无限量使用",
      ],
      cta: "开始使用",
      href: "/getting-started",
      external: false,
      popular: false,
    },
    {
      name: "Pro",
      price: "$20",
      period: "/月",
      desc: "专业开发者的理想选择",
      features: [
        "基于 Claude Sonnet 模型",
        "完整代码生成与调试能力",
        "速率限制：60 req/min",
        "优先邮箱支持",
        "可处理任意大小的项目",
        "支持 API 调用",
      ],
      cta: "订阅 Pro",
      href: "https://claude.ai/code",
      external: true,
      popular: true,
    },
    {
      name: "Max",
      price: "$100",
      period: "/月",
      desc: "重度使用者和团队首选",
      features: [
        "基于 Claude Opus 模型",
        "最强推理与代码能力",
        "速率限制：300 req/min",
        "专属客户经理",
        "支持自定义集成",
        "企业级 SLA 保证",
      ],
      cta: "订阅 Max",
      href: "https://claude.ai/code",
      external: true,
      popular: false,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {plans.map((plan, i) => (
        <motion.div
          key={plan.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className={`relative flex flex-col rounded-2xl border bg-card p-7 ${
            plan.popular
              ? "border-orange-500/30 ring-1 ring-orange-500/20 scale-[1.02] shadow-xl shadow-orange-500/5"
              : "border-border"
          }`}
        >
          {plan.popular && (
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
              <span className="inline-flex items-center rounded-full bg-orange-500 px-4 py-1 text-xs font-semibold text-white shadow-lg">
                最受欢迎
              </span>
            </div>
          )}
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500">
              <Zap size={20} />
            </div>
            <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-4">{plan.desc}</p>
          <div className="mb-6">
            <span className="text-4xl font-bold text-foreground">{plan.price}</span>
            <span className="text-muted-foreground">{plan.period}</span>
          </div>
          <ul className="space-y-3 mb-8 flex-1">
            {plan.features.map((f) => (
              <li
                key={f}
                className="flex items-start gap-2.5 text-sm text-muted-foreground"
              >
                <span className="text-orange-500 mt-0.5">
                  <Check size={16} />
                </span>
                {f}
              </li>
            ))}
          </ul>
          {plan.external ? (
            <a
              href={plan.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all ${
                plan.popular
                  ? "bg-orange-500 text-white hover:bg-orange-600 shadow-lg shadow-orange-500/20"
                  : "border border-border text-foreground hover:bg-muted"
              }`}
            >
              {plan.cta}
              <ExternalLink size={14} />
            </a>
          ) : (
            <Link
              href={plan.href}
              className={`flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all ${
                plan.popular
                  ? "bg-orange-500 text-white hover:bg-orange-600 shadow-lg shadow-orange-500/20"
                  : "border border-border text-foreground hover:bg-muted"
              }`}
            >
              {plan.cta}
            </Link>
          )}
        </motion.div>
      ))}
    </div>
  );
}
```

> **注意**：上面 page.tsx 中的 `PricingCards` 组件会与 `src/app/pricing/page.tsx` 的内容重复。为避免 DRY 违规，将在后续任务中提取共享的定价组件。现阶段 page.tsx 内联定义确保首页可独立工作。

- [ ] **步骤 2：运行构建检查**
运行：`npx next build 2>&1 | tail -20`
预期：构建成功，无错误
- [ ] **步骤 3：Commit**
```bash
git add src/app/page.tsx
git commit -m "feat: rewrite homepage with split-screen layout and 6 chapters"
```

---

### 任务 7：优化全局 CSS（赛博视觉效果）

**文件：** - 修改：`src/app/globals.css`
- [ ] **步骤 1：在 globals.css 中添加视觉效果**

在现有的 `.dark` 主题块之后、`@layer base` 之前，添加以下 CSS：

```css
/* ── Cyber/terminal visual effects ── */

/* Subtle grid background */
.bg-grid {
  background-image:
    linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
  background-size: 48px 48px;
}

/* Scanline overlay (CRT effect) */
@keyframes scanline {
  0% { transform: translateY(-100%); }
  100% { transform: translateY(100vh); }
}

.scanline-overlay::after {
  content: "";
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0, 0, 0, 0.03) 2px,
    rgba(0, 0, 0, 0.03) 4px
  );
  pointer-events: none;
  z-index: 1;
}

/* Glow effect for cards on hover */
.glow-cyan:hover {
  box-shadow:
    0 0 20px rgba(34, 211, 238, 0.08),
    0 0 60px rgba(34, 211, 238, 0.03);
}

.glow-orange:hover {
  box-shadow:
    0 0 20px rgba(249, 115, 22, 0.1),
    0 0 60px rgba(249, 115, 22, 0.04);
}

/* Text gradient utility */
.text-gradient-cyan-orange {
  background: linear-gradient(135deg, #22d3ee, #fb923c);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Terminal scrollbar */
.scrollbar-thin::-webkit-scrollbar {
  width: 4px;
}
.scrollbar-thin::-webkit-scrollbar-track {
  background: transparent;
}
.scrollbar-thin::-webkit-scrollbar-thumb {
  background: oklch(1 0 0 / 12%);
  border-radius: 2px;
}
.scrollbar-thin::-webkit-scrollbar-thumb:hover {
  background: oklch(1 0 0 / 22%);
}

/* Animated gradient border */
@keyframes border-rotate {
  0% { --angle: 0deg; }
  100% { --angle: 360deg; }
}

@supports (background: paint(something)) {
  .animated-border {
    border-image: conic-gradient(from var(--angle), #22d3ee, #fb923c, #22d3ee) 1;
    animation: border-rotate 4s linear infinite;
  }
}

/* Ensure dark background for terminal sections */
.terminal-section {
  background: oklch(0.08 0 0);
}

/* Pulse dot */
@keyframes pulse-dot {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}
.animate-pulse-dot {
  animation: pulse-dot 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
```

- [ ] **步骤 2：运行类型检查**
运行：`npx tsc --noEmit --pretty 2>&1 | head -20`
预期：CSS 变更不经过 TypeScript，直接跳过
- [ ] **步骤 3：运行构建**
运行：`npx next build 2>&1 | tail -10`
预期：构建成功
- [ ] **步骤 4：Commit**
```bash
git add src/app/globals.css
git commit -m "feat: add cyber visual effects to global styles"
```

---

### 任务 8：更新 Navbar

**文件：** - 修改：`src/components/navbar.tsx`
- [ ] **步骤 1：更新导航项，删除 features 和 docs**

将 `navItems` 数组从 6 项改为 4 项：

```tsx
const navItems = [
  { href: "/", label: "首页" },
  { href: "/getting-started", label: "快速开始", icon: Rocket },
  { href: "/pricing", label: "定价", icon: CreditCard },
  { href: "/download", label: "下载", icon: Download },
];
```

同时将 `import { BookOpen, Frame, ... }` 改为 `import { Rocket, CreditCard, Download } from "lucide-react";`

- [ ] **步骤 2：构建验证**
运行：`npx next build 2>&1 | tail -10`
预期：构建成功
- [ ] **步骤 3：Commit**
```bash
git add src/components/navbar.tsx
git commit -m "refactor: simplify navbar, remove features and docs nav items"
```

---

### 任务 9：更新 Footer

**文件：** - 修改：`src/components/footer.tsx`
- [ ] **步骤 1：精简 footer，添加 Git 仓链链接**

将 Product 链接改为更少的 2 项（快速开始 + 下载），Resources 部分添加源码链接，Community 部分添加更多社交链接。

具体改动：
- Product：只保留"快速开始"和"下载"
- Resources：添加"源代码"链接到 `https://github.com/chuyuxuan-cpp/My-ccproject`
- Community：添加 Discord 和 Reddit 链接
- 底部版权信息保持不变

- [ ] **步骤 2：构建验证**
运行：`npx next build 2>&1 | tail -10`
- [ ] **步骤 3：Commit**
```bash
git add src/components/footer.tsx
git commit -m "refactor: update footer with repo link and community links"
```

---

### 任务 10：删除废弃页面

**文件：** - 删除：`src/app/features/page.tsx`
- 删除：`src/app/docs/page.tsx`
- [ ] **步骤 1：删除文件**
```bash
git rm src/app/features/page.tsx src/app/docs/page.tsx
```
- [ ] **步骤 2：构建验证**
运行：`npx next build 2>&1 | tail -10`
预期：构建成功，不出现 404 链接（因为 navbar 也不引用这些页了）
- [ ] **步骤 3：Commit**
```bash
git commit -m "chore: remove features and docs pages (content merged into homepage)"
```

---

### 任务 11：更新 Root Layout metadata

**文件：** - 修改：`src/app/layout.tsx`
- [ ] **步骤 1：更新 metadata 和描述**

```tsx
export const metadata: Metadata = {
  title: {
    default: "Claude Code — 用 AI 重新定义编程",
    template: "%s | Claude Code Intro",
  },
  description:
    "Claude Code 是 Anthropic 出品的 AI 编程助手。运行在终端中，能深度理解项目、读写文件、执行命令、编排并行工作流。",
  keywords: [
    "Claude Code",
    "AI 编程",
    "编程助手",
    "终端工具",
    "Anthropic",
    "代码重构",
    "代码审查",
  ],
  openGraph: {
    title: "Claude Code — 用 AI 重新定义编程",
    description:
      "在你的终端中运行 AI 编程助手。理解项目、编辑文件、执行命令、编排工作流。",
    type: "website",
    locale: "zh_CN",
  },
};
```

- [ ] **步骤 2：构建验证**
```bash
npx next build 2>&1 | tail -10
```
- [ ] **步骤 3：Commit**
```bash
git add src/app/layout.tsx
git commit -m "feat: update layout metadata for SEO"
```

---

### 任务 12：创建 vercel.json 部署配置

**文件：** - 创建：`vercel.json`
- [ ] **步骤 1：创建文件**
```json
{
  "framework": "nextjs",
  "buildCommand": "next build",
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "Referrer-Policy",
          "value": "strict-origin-when-cross-origin"
        }
      ]
    }
  ]
}
```

- [ ] **步骤 2：Commit**
```bash
git add vercel.json
git commit -m "feat: add vercel.json deploy config with security headers"
```

---

### 任务 13：全量构建与测试

- [ ] **步骤 1：全量构建**
```bash
npx next build 2>&1
```
预期：无错误，所有页面构建成功

- [ ] **步骤 2：本地预览**
```bash
npx next start -p 3001 &
sleep 3
curl -s -o /dev/null -w "%{http_code}" http://localhost:3001/
```
预期：返回 `200`

```bash
kill %1 2>/dev/null
```

- [ ] **步骤 3：Commit（如有未提交文件）**
```bash
git add -A && git commit -m "chore: final build verification"
```

---

### 任务 14：推送到 GitHub

- [ ] **步骤 1：推送全部分支**
```bash
git push origin redesign
```
- [ ] **步骤 2：通过 Vercel CLI 部署**
```bash
npx vercel --prod --yes 2>&1
```
预期：Vercel 输出部署 URL

---

## 执行交接

计划已完成并保存到 `docs/superpowers/plans/2026-06-27-claude-code-intro-redesign.md`。

**两种执行方式：**

**1. 子代理驱动（推荐）** — 每个任务调度一个新的子代理，任务间进行审查，快速迭代
**2. 内联执行** — 在当前会话中使用 executing-plans 执行任务，批量执行并设有检查点

选哪种方式？
