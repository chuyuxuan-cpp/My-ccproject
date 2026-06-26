"use client";

import Link from "next/link";
import { ArrowRight, Terminal, Bug, GitBranch, Zap, Shield, Search, FileCode, Boxes } from "lucide-react";
import { motion } from "framer-motion";

const allFeatures = [
  { icon: Terminal, title: "终端原生体验", desc: "直接在命令行中使用，与 Git、Docker 等工具链无缝协作。", detail: "不需要离开你熟悉的开发环境，在终端里就能完成所有编码任务。" },
  { icon: Bug, title: "智能错误排查", desc: "读取完整错误栈，定位根因并给出修复方案。", detail: "自动扫描项目文件，识别破坏性变更，提供精确到行级的修复建议。" },
  { icon: GitBranch, title: "Git 自动化", desc: "自动生成规范的 commit message，智能管理分支。", detail: "基于 diff 内容生成语义化 commit 信息，支持 Conventional Commits 规范。" },
  { icon: Zap, title: "深度项目理解", desc: "读取整个代码库上下文，不只是当前文件。", detail: "Claude Code 能理解你的项目结构、依赖关系、编码风格，给出全局最优解。" },
  { icon: Shield, title: "安全权限模型", desc: "每步操作确认，敏感文件保护。", detail: "你可以精确控制 Claude 能访问哪些目录、能执行哪些命令，确保安全。" },
  { icon: Search, title: "代码搜索与分析", desc: "快速定位代码、理解复杂逻辑。", detail: "支持语义搜索，自然语言查询项目代码，大幅降低代码阅读成本。" },
  { icon: FileCode, title: "文件读写编辑", desc: "直接创建、修改、删除项目文件。", detail: "Claude 不只是提建议——它可以直接帮你改写代码、创建新文件。" },
  { icon: Boxes, title: "支持主流语言", desc: "JavaScript, Python, Rust, Go 等通吃。", detail: "无论你用哪种编程语言，Claude Code 都能给出高质量建议。" },
];

export default function Features() {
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
              ✨ 核心功能
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
              强大功能，简洁上手
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Claude Code 将强大的 AI 能力直接带到你的终端，让编程变得更高效、更轻松。
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {allFeatures.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group rounded-2xl border border-border bg-card p-7 hover:border-orange-500/30 hover:shadow-lg hover:shadow-orange-500/5 transition-all duration-300"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500 mb-4 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <f.icon size={20} />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm mb-3">{f.desc}</p>
                <p className="text-xs text-muted-foreground/80 leading-relaxed">{f.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            准备好体验了吗？
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            只需几条命令，即可在你的终端中启用 AI 编程助手。
          </p>
          <Link
            href="/getting-started"
            className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-orange-500/25 hover:bg-orange-600 transition-all"
          >
            查看快速开始指南
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
