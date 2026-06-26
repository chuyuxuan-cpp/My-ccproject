"use client";

import { motion } from "framer-motion";
import { Check, Copy, Terminal } from "lucide-react";
import { useState } from "react";

const platforms = [
  {
    name: "macOS",
    icon: "🍎",
    install: "brew install --cask claude-code",
    note: "Homebrew",
  },
  {
    name: "npm",
    icon: "📦",
    install: "npm install -g @anthropic-ai/claude-code",
    note: "Node.js",
  },
  {
    name: "Linux",
    icon: "🐧",
    install: "curl -fsSL https://claude.ai/install.sh | sh",
    note: "curl",
  },
];

export default function DownloadPage() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (cmd: string, key: string) => {
    navigator.clipboard.writeText(cmd);
    setCopied(key);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div className="pt-20 pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-[10px] font-bold text-orange-500/80 tracking-[0.3em] uppercase">
            Download
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground">
            下载 Claude Code
          </h1>
          <p className="mt-4 text-muted-foreground text-sm max-w-lg mx-auto">
            选择你的平台，一条命令即可安装。
          </p>
        </motion.div>

        {/* Install commands */}
        <div className="space-y-3 mb-16">
          {platforms.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl border border-border/50 bg-card/40 overflow-hidden"
            >
              <div className="flex items-center justify-between px-5 py-3 bg-muted/20 border-b border-border/30">
                <div className="flex items-center gap-3">
                  <span className="text-lg">{p.icon}</span>
                  <span className="text-sm font-semibold text-foreground">{p.name}</span>
                  <span className="text-[10px] text-muted-foreground bg-muted/50 px-2 py-0.5 rounded-full">
                    {p.note}
                  </span>
                </div>
                <button
                  onClick={() => copy(p.install, p.name)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {copied === p.name ? (
                    <Check size={14} className="text-emerald-400" />
                  ) : (
                    <Copy size={14} />
                  )}
                </button>
              </div>
              <div className="px-5 py-3.5 font-mono text-sm text-cyan-400 bg-[#0d0d1a]/50">
                $ {p.install}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Requirements */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="rounded-xl border border-border/40 bg-card/30 p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Terminal size={16} className="text-orange-500" />
            <h3 className="text-sm font-semibold text-foreground">系统要求</h3>
          </div>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Check size={14} className="text-emerald-400" />
              Claude Code API 访问权限（Claude Pro 或 Max 订阅）
            </li>
            <li className="flex items-center gap-2">
              <Check size={14} className="text-emerald-400" />
              Node.js 18+（npm 安装方式）
            </li>
            <li className="flex items-center gap-2">
              <Check size={14} className="text-emerald-400" />
              macOS 12+ / Ubuntu 20.04+ / Windows 11（WSL2）
            </li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
