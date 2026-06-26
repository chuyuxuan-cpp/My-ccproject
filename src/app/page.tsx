"use client";

import Link from "next/link";
import { ArrowRight, Terminal, Bug, GitBranch, Zap, Shield, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Terminal,
    title: "终端原生",
    desc: "在你的终端里直接运行，与现有工作流无缝衔接，无需切换窗口。",
  },
  {
    icon: Bug,
    title: "智能调试",
    desc: "读取报错栈、扫描项目文件、提供精确修复建议，调试效率翻倍。",
  },
  {
    icon: GitBranch,
    title: "Git 集成",
    desc: "自动提交代码变更，生成规范的 commit message，让版本管理更轻松。",
  },
  {
    icon: Zap,
    title: "极速响应",
    desc: "基于 Claude 大模型， understands 你的项目上下文，给出精准建议。",
  },
  {
    icon: Shield,
    title: "安全可控",
    desc: "完整的权限模型——每一步操作确认，敏感文件保护，你始终掌控。",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-orange-500/5 to-transparent" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-20 pb-28 md:pt-32 md:pb-36 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-orange-500/10 px-4 py-1.5 text-sm font-medium text-orange-500 border border-orange-500/20 mb-8">
              🚀 Anthropic 官方出品
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
              用 Claude Code
              <br />
              <span className="bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                重新定义编程
              </span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              一款运行在终端中的 AI 编程助手。它理解你的项目上下文，
              能直接读写文件、执行命令、提交代码，让你的开发效率提升数倍。
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/getting-started"
                className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/25 hover:bg-orange-600 transition-all hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-0.5"
              >
                开始使用
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/features"
                className="inline-flex items-center gap-2 rounded-full border border-border px-8 py-3.5 text-base font-medium text-foreground hover:bg-muted transition-colors"
              >
                了解更多
              </Link>
            </div>
          </motion.div>

          {/* Hero visual - terminal mockup */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-16 max-w-3xl mx-auto"
          >
            <div className="rounded-2xl border border-border bg-card shadow-2xl overflow-hidden">
              {/* Terminal header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/50">
                <span className="h-3 w-3 rounded-full bg-red-400/80" />
                <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
                <span className="h-3 w-3 rounded-full bg-green-400/80" />
                <span className="ml-3 text-xs text-muted-foreground font-mono">~/my-project</span>
              </div>
              <div className="p-5 font-mono text-sm leading-relaxed">
                <p className="text-muted-foreground">$ cc</p>
                <p className="mt-2 text-foreground">
                  <span className="text-orange-500">claude</span>{" "}
                  <span className="text-muted-foreground">
                    I&apos;m seeing a race condition in src/api/users.ts. Can you help?
                  </span>
                </p>
                <p className="mt-3 text-green-500">✓ Analyzing src/api/users.ts...</p>
                <p className="mt-1 text-muted-foreground">
                  Found it! Line 42 — two concurrent requests can modify{" "}
                  <span className="text-orange-300">userCache</span> without locking.
                </p>
                <p className="mt-1 text-muted-foreground">
                  Here&apos;s the fix with mutex protection:
                </p>
                <p className="mt-2 px-3 py-2 rounded bg-muted text-foreground/90">
                  <span className="text-purple-400">const</span> mutex ={" "}
                  <span className="text-purple-400">new</span>{" "}
                  <span className="text-blue-400">Mutex</span>();{"\n"}
                  <span className="text-purple-400">await</span> mutex
                  .<span className="text-yellow-300">runExclusive</span>({"\n"}{" "}
                  async () =&gt; {"{"}{"\n"}
                  {"  "}<span className="text-purple-400">await</span> updateUser(cache);{"\n"}
                  {"}"}
                  );
                </p>
                <p className="mt-3 text-muted-foreground">
                  Shall I apply this patch?
                  <span className="text-orange-400"> [Y/n]</span>
                  <span className="animate-pulse text-foreground">_</span>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="flex justify-center mt-12"
          >
            <ChevronDown className="text-muted-foreground animate-bounce" size={24} />
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-muted/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              为什么选择 Claude Code？
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              它不是一个简单的代码补全工具，而是一个能真正理解你项目的 AI 编程伙伴。
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group rounded-2xl border border-border bg-card p-6 hover:border-orange-500/30 hover:shadow-lg hover:shadow-orange-500/5 transition-all duration-300"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500 mb-4 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <f.icon size={22} />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="rounded-3xl border border-orange-500/20 bg-gradient-to-br from-orange-500/5 to-orange-600/5 p-10 sm:p-16 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              准备好提升你的编码效率了吗？
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
              安装 Claude Code，体验 AI 与终端结合的全新编程方式。
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/download"
                className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/25 hover:bg-orange-600 transition-all hover:-translate-y-0.5"
              >
                免费下载
                <ArrowRight size={18} />
              </Link>
              <a
                href="https://claude.ai/code"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-base font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                访问官网 →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
