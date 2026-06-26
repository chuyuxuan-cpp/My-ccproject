"use client";

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Sparkles, Building2, ArrowRight, ExternalLink } from "lucide-react";

const plans = [
  {
    name: "免费",
    price: "$0",
    period: "/月",
    desc: "适合个人体验和轻量使用",
    icon: Sparkles,
    color: "border-border",
    features: [
      "基于 Claude Haiku 模型",
      "基础代码生成能力",
      "速率限制：20 req/min",
      "社区支持",
      "公共项目无限量使用",
    ],
    cta: "开始使用",
    href: "/getting-started",
    popular: false,
  },
  {
    name: "Pro",
    price: "$20",
    period: "/月",
    desc: "专业开发者的理想选择",
    icon: Sparkles,
    color: "border-orange-500/30 ring-1 ring-orange-500/20",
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
    icon: Building2,
    color: "border-border",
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

export default function Pricing() {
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
              💰 定价方案
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
              选择适合你的方案
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Claude Code 提供多种订阅方案，从免费体验到专业版全覆盖。
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative flex flex-col rounded-2xl border ${plan.color} bg-card p-7 ${plan.popular ? "scale-[1.02] shadow-xl shadow-orange-500/5" : ""}`}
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
                    <plan.icon size={20} />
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
                    <li key={f} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <Check size={16} className="mt-0.5 flex-shrink-0 text-orange-500" />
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

          <p className="text-center text-sm text-muted-foreground mt-12">
            所有方案均支持 Claude Code 免费试用。定价以 Anthropic 官方为准，{" "}
            <a href="https://claude.ai/code" target="_blank" rel="noopener noreferrer" className="text-orange-500 hover:underline">
              查看详情 →
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
