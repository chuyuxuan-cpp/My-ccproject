"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Download, Apple, Monitor, Terminal, Check, ChevronRight, ExternalLink } from "lucide-react";

export default function DownloadPage() {
  return (
    <div>
      <section className="pt-20 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-orange-500/10 px-4 py-1.5 text-sm font-medium text-orange-500 border border-orange-500/20 mb-6">
              💾 下载 Claude Code
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
              开始使用 Claude Code
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              支持 macOS、Linux 和 WSL。选择你的系统，一键安装。
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          {/* Platform cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
            {[
              { name: "macOS", icon: Apple, color: "text-gray-300", href: "https://docs.anthropic.com" },
              { name: "Linux", icon: Terminal, color: "text-yellow-400", href: "https://docs.anthropic.com" },
              { name: "Windows (WSL)", icon: Monitor, color: "text-blue-400", href: "https://docs.anthropic.com" },
            ].map((platform, i) => (
              <motion.a
                key={platform.name}
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-card p-8 hover:border-orange-500/30 hover:shadow-lg hover:shadow-orange-500/5 transition-all group cursor-pointer"
              >
                <platform.icon size={36} className={`${platform.color} group-hover:text-orange-500 transition-colors`} />
                <span className="text-base font-semibold text-foreground">{platform.name}</span>
                <span className="text-xs text-muted-foreground">查看安装指南</span>
                <ExternalLink size={14} className="text-muted-foreground/50 group-hover:text-orange-500 transition-colors" />
              </motion.a>
            ))}
          </div>

          {/* Quick install */}
          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            <div className="flex items-center gap-2 px-5 py-3.5 border-b border-border bg-muted/30">
              <Terminal size={14} className="text-muted-foreground" />
              <span className="text-sm font-mono text-muted-foreground">Terminal</span>
            </div>
            <div className="p-5">
              <p className="text-sm text-muted-foreground mb-3">使用 npm 全局安装：</p>
              <div className="rounded-lg bg-[#0d1117] p-4 font-mono text-sm">
                <span className="text-green-400">$ </span>
                <span className="text-gray-300">npm install -g @anthropic-ai/claude-code</span>
              </div>
              <div className="mt-6 flex items-start gap-2.5 rounded-lg bg-orange-500/5 border border-orange-500/10 p-4">
                <ChevronRight size={16} className="text-orange-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-foreground font-medium">安装完成后，进入项目目录运行 <code className="bg-muted px-1.5 py-0.5 rounded text-orange-500 font-mono text-xs">cc</code></p>
                  <p className="text-xs text-muted-foreground mt-1">首次运行会要求你登录 Anthropic 账号或输入 API Key。</p>
                </div>
              </div>
            </div>
          </div>

          {/* Prerequisites */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-bold text-foreground mb-4">系统要求</h3>
              <ul className="space-y-3">
                {[
                  "Node.js >= 18.x",
                  "npm >= 9.x 或 pnpm/yarn",
                  "Git（用于版本管理）",
                  "终端：iTerm2, Terminal.app, 或现代终端",
                ].map((req) => (
                  <li key={req} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                    <Check size={15} className="text-orange-500" />
                    {req}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground mb-4">安装后检查</h3>
              <ul className="space-y-3">
                {[
                  "运行 cc --version 确认安装成功",
                  "执行 cc 进入交互模式",
                  "查看官方文档了解可用命令",
                  "加入社区交流使用技巧",
                ].map((req) => (
                  <li key={req} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                    <Check size={15} className="text-orange-500" />
                    {req}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-20 rounded-3xl border border-orange-500/20 bg-gradient-to-br from-orange-500/5 to-orange-600/5 p-10 sm:p-14 text-center"
          >
            <Download size={40} className="mx-auto text-orange-500 mb-5" />
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              已安装好 JetBrains？
            </h2>
            <p className="text-muted-foreground max-w-lg mx-auto mb-8">
              JetBrains 用户可以通过 AI Assistant 插件间接使用 Claude。
              使用传统终端？直接通过 npm 安装 Claude Code 即可。
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://claude.ai/code"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/25 hover:bg-orange-600 transition-all hover:-translate-y-0.5"
              >
                获取 Claude Code
                <ExternalLink size={16} />
              </a>
              <Link
                href="/getting-started"
                className="inline-flex items-center gap-2 text-base font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                查看快速开始
                <ChevronRight size={18} />
              </Link>
            </div>
            <p className="text-xs text-muted-foreground mt-6">
              本网站仅为介绍用途，与 Anthropic 官方无关。
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
