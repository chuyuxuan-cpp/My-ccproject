"use client";

"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Copy, Terminal, ArrowRight } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "安装 Claude Code",
    desc: "在你的终端中运行安装命令，Claude Code 会自动检测你的开发环境。",
    code: "npm install -g @anthropic-ai/claude-code",
    note: "支持 macOS, Linux 和 WSL 环境",
  },
  {
    num: "02",
    title: "登录 Anthropic 账号",
    desc: "使用你的 Anthropic API Key 或 Claude Pro/Max 订阅账号登录。",
    code: "cc",
    note: "首次运行会引导你完成登录",
  },
  {
    num: "03",
    title: "进入你的项目目录",
    desc: "切换到你的代码仓库，Claude Code 会自动读取项目结构和依赖。",
    code: "cd /path/to/your/project",
    note: "支持 Git 仓库和无 Git 项目",
  },
  {
    num: "04",
    title: "开始对话",
    desc: "直接跟 Claude 用自然语言描述你想要实现的功能或需要解决的问题。",
    code: "cc \"帮我实现用户登录功能\"",
    note: "Claude 会读取相关文件并给出完整实现",
  },
];

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="relative group">
      <pre className="rounded-xl border border-border bg-[#1a1a2e] p-4 text-sm font-mono text-gray-300 overflow-x-auto">
        <span className="text-green-400 select-none">$ </span>
        {code}
      </pre>
      <button
        onClick={() => {
          navigator.clipboard.writeText(code);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }}
        className="absolute top-3 right-3 p-2 rounded-lg bg-white/5 text-muted-foreground hover:text-foreground hover:bg-white/10 transition-all opacity-0 group-hover:opacity-100"
        aria-label="Copy"
      >
        {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
      </button>
    </div>
  );
}

export default function GettingStarted() {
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
              🚀 快速上手指南
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
              5 分钟上手 Claude Code
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              从安装到第一次对话，只需简单四步。跟着指南走，你马上就能用 AI 帮你写代码。
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="space-y-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative rounded-2xl border border-border bg-card p-6 sm:p-8 hover:border-orange-500/20 transition-all"
              >
                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="flex-shrink-0">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 text-white font-bold text-lg shadow-lg">
                      {step.num}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-4">{step.desc}</p>
                    <CodeBlock code={step.code} />
                    <p className="mt-3 text-xs text-muted-foreground/80 flex items-center gap-1.5">
                      <Terminal size={12} />
                      {step.note}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Pro tip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 rounded-2xl border border-orange-500/20 bg-orange-500/5 p-8 text-center"
          >
            <p className="text-orange-500 font-semibold mb-2">💡 进阶提示</p>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-2xl mx-auto">
              在 Claude Pro 或 Max 订阅下，可以将 Claude Code 绑定到你的订阅账号，
              享有更高的速率限制和使用额度。详见{" "}
              <a href="https://docs.anthropic.com" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:underline">
                官方文档
              </a>
              。
            </p>
          </motion.div>

          <div className="mt-12 text-center">
            <Link
              href="/features"
              className="inline-flex items-center gap-2 text-base font-medium text-orange-500 hover:text-orange-600 transition-colors"
            >
              探索更多功能
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
