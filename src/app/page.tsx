"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import TerminalSimulator from "@/components/terminal";
import type { SceneEntry } from "@/components/terminal/demo-data";
import { commands as allCommands } from "@/components/terminal/demo-data";
import Link from "next/link";
import {
  ArrowRight,
  Zap,
  Shield,
  Workflow,
  Terminal,
  CheckCircle2,
  Star,
} from "lucide-react";

const scenes: SceneEntry[] = [
  {
    id: "intro",
    title: "初识 Claude Code",
    description: "AI 原生的开发工具",
    subtitle: "Anthropic 出品的下一代命令行 AI 编程助手",
    commands: ["/help", "/cost", "/sessions"],
  },
  {
    id: "review",
    title: "智能代码审查",
    description: "主动发现问题",
    subtitle: "自动检测安全漏洞、性能瓶颈和代码异味",
    commands: ["/review", "/add-dir"],
  },
  {
    id: "workflow",
    title: "高效工作流",
    description: "自动化开发流水线",
    subtitle: "使用 /plan /batch /loop 大幅提升开发效率",
    commands: ["/plan", "/batch", "/loop"],
  },
  {
    id: "debug",
    title: "深度调试能力",
    description: "快速定位根因",
    subtitle: "系统化调试方法论，自动分析变量和调用栈",
    commands: ["/debug", "/explore", "/scout"],
  },
  {
    id: "cta",
    title: "开始使用",
    description: "免费体验 AI 辅助编程",
    subtitle: "安装 Claude Code，开启你的 AI 编程之旅",
    commands: ["/add-dir", "/config", "/permissions"],
  },
];

const chapters = [
  {
    id: "ch1",
    label: "Chapter 01",
    titleLines: ["AI 原生", "开发工具"],
    content: [
      "Claude Code 是 Anthropic 推出的命令行 AI 编程助手，直接在你的终端中运行。",
      "它理解你的代码库上下文，能够执行复杂的多步任务——从代码生成、重构到完整的项目迁移。",
    ],
    tags: ["上下文感知", "多步自主执行", "自然语言驱动"],
  },
  {
    id: "ch2",
    label: "Chapter 02",
    titleLines: ["智能代码", "审查"],
    content: [
      "使用 /review 命令，Claude Code 自动扫描代码库，识别安全漏洞、性能问题和架构缺陷。",
      "它不只是列出问题——还会给出修复建议，并提供一键应用重构的选项。",
    ],
    tags: ["XSS/注入检测", "TypeScript 类型检查", "自动生成修复补丁"],
  },
  {
    id: "ch3",
    label: "Chapter 03",
    titleLines: ["工作流", "自动化"],
    content: [
      "/plan 将你的想法转化为分步实施计划，/batch 一次性执行多个操作，/loop 创建持续运行的自主任务。",
      "从需求分析到部署上线，整个开发流程都可以由 Claude Code 协作完成。",
    ],
    tags: ["计划自动生成", "批量操作队列", "持续监控循环"],
  },
  {
    id: "ch4",
    label: "Chapter 04",
    titleLines: ["深度", "调试"],
    content: [
      "遇到 bug？/debug 启动系统化调试流程——检查变量状态、分析调用栈、追踪数据流。",
      "结合 /explore 和 /scout，快速定位问题根源，而不需要手动翻遍数百个文件。",
    ],
    tags: ["根因分析", "调用栈追踪", "代码搜索预览"],
  },
  {
    id: "ch5",
    label: "Chapter 05",
    titleLines: ["MCP 扩展", "生态"],
    content: [
      "通过 Model Context Protocol (MCP)，Claude Code 可以连接外部服务和数据库。",
      "已支持 Firecrawl (网页搜索)、GitHub、文件系统，社区正在持续贡献更多集成。",
    ],
    tags: ["Firecrawl 集成", "GitHub 协作", "自定义 MCP 服务"],
  },
  {
    id: "ch6",
    label: "Chapter 06",
    titleLines: ["开始", "使用"],
    content: [
      "安装 Claude Code，加入已经使用 AI 辅助编程的数万开发者行列。",
      "免费版提供基础功能，Pro 版解锁 Sonnet 级别的完整能力。",
    ],
    tags: ["免费开始", "Pro $20/月", "Max $100/月"],
  },
];

const features = [
  {
    icon: <Terminal className="h-5 w-5 text-emerald-400" />,
    title: "终端原生",
    desc: "在你的终端中运行，无需离开工作流",
  },
  {
    icon: <Zap className="h-5 w-5 text-yellow-400" />,
    title: "自主执行",
    desc: "多步任务自动完成，无需逐个指导",
  },
  {
    icon: <Shield className="h-5 w-5 text-cyan-400" />,
    title: "安全可控",
    desc: "所有操作需确认，危险命令自动拦截",
  },
  {
    icon: <Workflow className="h-5 w-5 text-purple-400" />,
    title: "MCP 扩展",
    desc: "连接外部工具和服务，无限扩展能力",
  },
];

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/月",
    model: "Haiku",
    limits: "20 req/min",
    features: ["基础代码生成", "社区支持", "公开项目无限制"],
    cta: "开始使用",
    href: "/getting-started",
    popular: false,
  },
  {
    name: "Pro",
    price: "$20",
    period: "/月",
    model: "Sonnet",
    limits: "60 req/min",
    features: ["完整代码生成与调试", "优先邮件支持", "任意大小项目", "API 访问"],
    cta: "订阅 Pro",
    href: "https://claude.ai/code",
    external: true,
    popular: true,
  },
  {
    name: "Max",
    price: "$100",
    period: "/月",
    model: "Opus",
    limits: "300 req/min",
    features: ["最强推理能力", "专属客户经理", "自定义集成", "企业 SLA"],
    cta: "订阅 Max",
    href: "https://claude.ai/code",
    external: true,
    popular: false,
  },
];

function InView({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { amount: 0.35, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

function ChapterSection({
  chapter,
  index,
}: {
  chapter: (typeof chapters)[0];
  index: number;
}) {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-16" id={chapter.id}>
      <InView>
        <div className="max-w-2xl">
          <span className="font-mono text-[10px] font-bold text-orange-500/80 tracking-[0.3em] uppercase">
            {chapter.label}
          </span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-foreground leading-[1.15]">
            {chapter.titleLines[0]}
            <br />
            <span className="text-orange-500">{chapter.titleLines[1]}</span>
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed text-[15px]">
            {chapter.content[0]}
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {chapter.tags.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 rounded-full bg-muted/60 px-3 py-1.5 text-xs text-muted-foreground border border-border/40"
              >
                <span className="w-1 h-1 rounded-full bg-emerald-400" />
                {t}
              </span>
            ))}
          </div>
        </div>
      </InView>
    </section>
  );
}

function PricingCard({
  plan,
  index,
}: {
  plan: (typeof plans)[0];
  index: number;
}) {
  return (
    <InView delay={index * 0.1}>
      <div
        className={`relative flex flex-col rounded-2xl border ${
          plan.popular
            ? "border-orange-500/30 bg-orange-500/[0.03] ring-1 ring-orange-500/20"
            : "border-border/60 bg-card/50"
        } p-7`}
      >
        {plan.popular && (
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
            <span className="inline-flex items-center rounded-full bg-orange-500 px-4 py-1 text-[10px] font-bold text-white tracking-wider shadow-lg">
              <Star size={10} className="mr-1" />
              MOST POPULAR
            </span>
          </div>
        )}
        <div className="mb-5">
          <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
          <p className="text-xs text-muted-foreground mt-1 font-mono">
            Claude {plan.model}
          </p>
        </div>
        <div className="mb-5">
          <span className="text-4xl font-bold tracking-tight text-foreground">
            {plan.price}
          </span>
          <span className="text-muted-foreground text-sm ml-1">{plan.period}</span>
        </div>
        <p className="text-xs text-muted-foreground mb-5">
          速率限制: {plan.limits}
        </p>
        <ul className="space-y-2.5 mb-8 flex-1">
          {plan.features.map((f) => (
            <li
              key={f}
              className="flex items-start gap-2.5 text-sm text-muted-foreground"
            >
              <CheckCircle2
                size={14}
                className="mt-0.5 text-emerald-400 flex-shrink-0"
              />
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
            <ArrowRight size={14} />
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
      </div>
    </InView>
  );
}

export default function HomePage() {
  return (
    <div>
      {/* ═══════ HERO SPLIT SCREEN ═══════ */}
      <section className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
          {/* LEFT: Terminal */}
          <div className="hidden lg:flex flex-col sticky top-0 h-screen border-r border-border/30 bg-[#0d0d1a]">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border/30 bg-[#1a1a2e]/80">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/70" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/70" />
              </div>
              <span className="font-mono text-[11px] text-muted-foreground ml-2">
                claude — ~/project
              </span>
            </div>
            <TerminalSimulator scenes={scenes} commands={allCommands} className="flex-1" />
          </div>

          {/* RIGHT: Content */}
          <div className="lg:max-h-screen lg:overflow-y-auto">
            <div className="pt-20 pb-12 px-6 md:px-12 lg:px-16">
              <InView>
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-1.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/20 mb-8 font-mono tracking-widest">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  CLAUDE CODE
                </span>
                <h1 className="text-5xl font-bold leading-[1.1] tracking-tight text-foreground">
                  AI 驱动的下一个
                  <br />
                  <span className="text-orange-500">开发范式</span>
                </h1>
                <p className="mt-6 text-lg text-muted-foreground max-w-lg leading-relaxed">
                  在你的终端里，与 AI 协同完成复杂的开发任务。
                  代码审查、重构、调试、部署——一切尽在掌握。
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/getting-started"
                    className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-7 py-3 text-sm font-bold text-white shadow-xl shadow-orange-500/25 hover:bg-orange-600 transition-all"
                  >
                    免费开始
                    <ArrowRight size={16} />
                  </Link>
                  <a
                    href="https://claude.ai/code"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border/60 px-7 py-3 text-sm font-medium text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-all"
                  >
                    官网
                  </a>
                </div>
              </InView>
            </div>

            {/* Feature Grid */}
            <div className="px-6 md:px-12 lg:px-16 pb-16">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {features.map((f, i) => (
                  <InView key={f.title} delay={i * 0.08}>
                    <div className="flex items-start gap-4 rounded-xl border border-border/40 bg-card/30 p-5 hover:border-border/80 transition-colors">
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-muted/50 flex items-center justify-center">
                        {f.icon}
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-foreground">
                          {f.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                          {f.desc}
                        </p>
                      </div>
                    </div>
                  </InView>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className="px-6 md:px-12 lg:px-16">
              <div className="h-px bg-gradient-to-r from-transparent via-border/60 to-transparent" />
            </div>

            {/* Chapter 1-6 */}
            {chapters.map((ch, i) => (
              <ChapterSection key={ch.id} chapter={ch} index={i} />
            ))}

            {/* Divider */}
            <div className="px-6 md:px-12 lg:px-16">
              <div className="h-px bg-gradient-to-r from-transparent via-border/60 to-transparent" />
            </div>

            {/* Pricing */}
            <section className="py-20 px-6 md:px-12 lg:px-16" id="pricing">
              <InView>
                <div className="text-center mb-14">
                  <span className="font-mono text-[10px] font-bold text-orange-500/80 tracking-[0.3em] uppercase">
                    Pricing
                  </span>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground">
                    选择适合你的方案
                  </h2>
                  <p className="mt-3 text-muted-foreground text-sm max-w-md mx-auto">
                    Claude Code 提供多种订阅方案，从免费体验到专业版全覆盖。
                  </p>
                </div>
              </InView>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {plans.map((plan, i) => (
                  <PricingCard key={plan.name} plan={plan} index={i} />
                ))}
              </div>
              <p className="text-center text-xs text-muted-foreground mt-10">
                定价以 Anthropic 官方为准，{" "}
                <a
                  href="https://claude.ai/code"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-500 hover:underline"
                >
                  查看详情 →
                </a>
              </p>
            </section>

            {/* Final CTA */}
            <section className="py-20 px-6 md:px-12 lg:px-16 text-center">
              <InView>
                <div className="max-w-2xl mx-auto">
                  <span className="font-mono text-[10px] font-bold text-orange-500/80 tracking-[0.3em] uppercase">
                    Get Started
                  </span>
                  <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground">
                    准备好开始了吗?
                  </h2>
                  <p className="mt-4 text-muted-foreground text-sm leading-relaxed">
                    安装 Claude Code，体验 AI 驱动的开发方式。
                    免费版无需信用卡，随时升级。
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-4">
                    <Link
                      href="/getting-started"
                      className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-8 py-3.5 text-sm font-bold text-white shadow-xl shadow-orange-500/25 hover:bg-orange-600 transition-all"
                    >
                      免费使用
                      <ArrowRight size={16} />
                    </Link>
                    <Link
                      href="/download"
                      className="inline-flex items-center gap-2 rounded-full border border-border/60 px-8 py-3.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-all"
                    >
                      下载
                    </Link>
                  </div>
                </div>
              </InView>
            </section>

            {/* Mobile hint */}
            <div className="lg:hidden px-6 pb-16">
              <div className="rounded-xl border border-border/40 bg-[#1a1a2e]/80 p-6 font-mono text-sm text-muted-foreground text-center">
                <span className="text-emerald-400">终端模拟器</span>
                <br />
                在桌面端查看完整交互演示
                <br />
                <span className="text-orange-500">↓</span> 滚动浏览内容
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
