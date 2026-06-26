"use client";

import { motion, AnimatePresence } from "framer-motion";

export type OutputLineType = "input" | "output" | "error" | "success" | "system";

interface OutputLine {
  id: string;
  type: OutputLineType;
  content: string;
}

interface TerminalOutputProps {
  lines: OutputLine[];
  autoScroll?: boolean;
}

const lineColors: Record<OutputLineType, string> = {
  input: "text-cyan-400",
  output: "text-gray-300",
  error: "text-red-400",
  success: "text-emerald-400",
  system: "text-orange-400/70",
};

export default function TerminalOutput({
  lines,
  autoScroll = true,
}: TerminalOutputProps) {
  return (
    <div className="flex-1 overflow-y-auto px-4 py-2 font-mono text-sm leading-6">
      <AnimatePresence initial={false}>
        {lines.map((line) => (
          <motion.div
            key={line.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className={`${lineColors[line.type]} break-all`}
          >
            {line.type === "input" && <span className="text-cyan-600/50 mr-2">{">"}</span>}
            {line.content}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
