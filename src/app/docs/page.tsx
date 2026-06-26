"use client";

import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

const resources = [
  {
    title: "官方文档",
    desc: "Anthropic 官方 Claude Code 完整文档",
    href: "https://docs.anthropic.com",
    external: true,
  },
  {
    title: "GitHub 仓库",
    desc: "Claude Code 源码、issue 和 release",
    href: "https://github.com/anthropics/claude-code",
    external: true,
  },
  {
    title: "更新日志",
    desc: "版本更新记录和新功能",
    href: "https://docs.anthropic.com/en/docs/claude-code/changelog",
    external: true,
  },
  {
    title: "快速入门",
    desc: "本站在站快速开始指南",
    href: "/getting-started",
    external: false,
  },
];

export default function DocsPage() {
  return (
    <div className="pt-20 pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-[10px] font-bold text-orange-500/80 tracking-[0.3em] uppercase">
            Documentation
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground">
            文档与资源
          </h1>
          <p className="mt-4 text-muted-foreground text-sm max-w-lg mx-auto">
            以下是 Claude Code 的官方文档和资源链接。
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {resources.map((r, i) => (
            <motion.a
              key={r.href}
              href={r.href}
              target={r.external ? "_blank" : undefined}
              rel={r.external ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex items-start gap-4 rounded-xl border border-border/50 bg-card/40 p-5 hover:border-orange-500/30 transition-colors group"
            >
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-foreground group-hover:text-orange-400 transition-colors">
                  {r.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">{r.desc}</p>
              </div>
              {r.external ? (
                <ExternalLink size={14} className="text-muted-foreground mt-1 flex-shrink-0" />
              ) : (
                <ArrowRight size={14} className="text-muted-foreground mt-1 flex-shrink-0" />
              )}
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
}
