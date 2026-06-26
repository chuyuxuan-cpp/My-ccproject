"use client";

"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, BookOpen, Code2, ChevronRight, Search } from "lucide-react";

const docSections = [
  {
    title: "快速入门",
    icon: "🚀",
    desc: "从安装到第一个 AI 辅助编码任务的完整指南。",
    links: [
      { label: "安装指南", href: "https://docs.anthropic.com/en/docs/claude-code/quickstart" },
      { label: "认证配置", href: "https://docs.anthropic.com/en/docs/claude-code/auth" },
      { label: "第一个项目", href: "https://docs.anthropic.com/en/docs/claude-code/first-project" },
    ],
  },
  {
    title: "核心功能",
    icon: "⚡",
    desc: "深入了解 Claude Code 的所有功能和使用技巧。",
    links: [
      { label: "终端命令参考", href: "https://docs.anthropic.com/en/docs/claude-code/commands" },
      { label: "上下文管理", href: "https://docs.anthropic.com/en/docs/claude-code/context" },
      { label: "Git 集成", href: "https://docs.anthropic.com/en/docs/claude-code/git" },
      { label: "插件与扩展", href: "https://docs.anthropic.com/en/docs/claude-code/plugins" },
    ],
  },
  {
    title: "API 参考",
    icon: "🔧",
    desc: "开发者文档，用于将 Claude 集成到你的工作流中。",
    links: [
      { label: "Claude API 文档", href: "https://docs.anthropic.com/en/api" },
      { label: "API 参考", href: "https://docs.anthropic.com/en/api/reference" },
      { label: "SDK (Python/JS)", href: "https://docs.anthropic.com/en/api/sdks" },
    ],
  },
  {
    title: "进阶主题",
    icon: "🎯",
    desc: "高级用法：MCP 集成、自定义工具、性能调优。",
    links: [
      { label: "MCP 集成", href: "https://docs.anthropic.com/en/docs/claude-code/mcp" },
      { label: "自定义工具", href: "https://docs.anthropic.com/en/docs/claude-code/custom-tools" },
      { label: "最佳实践", href: "https://docs.anthropic.com/en/docs/claude-code/best-practices" },
      { label: "故障排查", href: "https://docs.anthropic.com/en/docs/claude-code/troubleshooting" },
    ],
  },
];

export default function Docs() {
  const [query, setQuery] = useState("");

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
              📚 文档资源
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
              文档与资源
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              从快速入门到高级技巧，这里汇集了所有你需要的 Claude Code 资料。
            </p>

            {/* Search */}
            <div className="mt-10 max-w-xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <input
                type="text"
                placeholder="搜索文档..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-border bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500/40 transition-all"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {docSections
              .filter(
                (section) =>
                  !query ||
                  section.title.toLowerCase().includes(query.toLowerCase()) ||
                  section.desc.toLowerCase().includes(query.toLowerCase()) ||
                  section.links.some((l) =>
                    l.label.toLowerCase().includes(query.toLowerCase())
                  )
              )
              .map((section, i) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="rounded-2xl border border-border bg-card p-7 hover:border-orange-500/20 transition-all"
                >
                  <div className="text-3xl mb-4">{section.icon}</div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{section.title}</h3>
                  <p className="text-sm text-muted-foreground mb-5">{section.desc}</p>
                  <ul className="space-y-2.5">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between group/link py-1.5 px-2 -mx-2 rounded-lg hover:bg-muted/50 transition-colors"
                        >
                          <span className="text-sm text-muted-foreground group-hover/link:text-foreground transition-colors flex items-center gap-2">
                            <BookOpen size={13} className="text-muted-foreground/60" />
                            {link.label}
                          </span>
                          <ExternalLink size={13} className="text-muted-foreground/40 group-hover/link:text-muted-foreground transition-colors" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-16 rounded-2xl border border-border bg-card p-8 text-center"
          >
            <Code2 size={32} className="mx-auto text-orange-500 mb-4" />
            <h3 className="text-lg font-bold text-foreground mb-2">还没找到你需要的？</h3>
            <p className="text-sm text-muted-foreground mb-5">
              查看 Anthropic 的完整 API 文档和更多资源。
            </p>
            <a
              href="https://docs.anthropic.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-2.5 text-sm font-medium text-foreground hover:bg-muted transition-colors"
            >
              浏览官方文档
              <ExternalLink size={14} />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
