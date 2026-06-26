import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Claude Code — AI 驱动的开发范式",
    template: "%s | Claude Code Intro",
  },
  description:
    "Claude Code 是 Anthropic 推出的 AI 编程助手。在终端中与 AI 协同完成代码审查、重构、调试和部署。免费开始使用。",
  keywords: [
    "Claude Code",
    "AI 编程",
    "Anthropic",
    "终端 AI",
    "代码审查",
    "自动化开发",
    "MCP",
  ],
  authors: [{ name: "Claude Code Intro" }],
  openGraph: {
    title: "Claude Code — AI 驱动的开发范式",
    description:
      "在终端中与 AI 协同完成复杂的开发任务。代码审查、重构、调试、部署——一切尽在掌握。",
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
