"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import type { CommandEntry } from "./demo-data";

interface CommandSuggestionsProps {
  input: string;
  commands: CommandEntry[];
  onSelect: (cmd: CommandEntry | null) => void;
}

export default function CommandSuggestions({
  input,
  commands: allCommands,
  onSelect,
}: CommandSuggestionsProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const suggestions = useMemo(() => {
    if (!input.startsWith("/")) return [];
    const query = input.toLowerCase().slice(1);
    return allCommands.filter(
      (c) =>
        c.command.toLowerCase().includes(query) ||
        c.description.toLowerCase().includes(query)
    );
  }, [input, allCommands]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [input]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => Math.min(i + 1, suggestions.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Tab") {
        e.preventDefault();
        if (suggestions[selectedIndex]) {
          onSelect(suggestions[selectedIndex]);
        }
      } else if (e.key === "Escape") {
        onSelect(null);
      }
    },
    [suggestions, selectedIndex, onSelect]
  );

  if (suggestions.length === 0 || !input.startsWith("/")) return null;

  return (
    <div
      className="absolute bottom-full left-0 right-0 mb-1 rounded-lg border border-border/60 bg-[#1a1a2e] shadow-2xl overflow-hidden"
      onKeyDown={handleKeyDown}
    >
      <div className="px-3 py-1.5 text-[10px] font-medium text-muted-foreground border-b border-border/40 bg-muted/30">
        命令建议 ({suggestions.length})
      </div>
      <div className="max-h-56 overflow-y-auto py-1">
        {suggestions.map((cmd, i) => (
          <button
            key={cmd.command}
            onClick={() => onSelect(cmd)}
            className={`w-full flex items-start gap-3 px-3 py-2 text-left text-sm transition-colors ${
              i === selectedIndex
                ? "bg-orange-500/15 text-foreground"
                : "text-muted-foreground hover:bg-muted/50"
            }`}
          >
            <span
              className={`font-mono text-xs px-1.5 py-0.5 rounded ${
                i === selectedIndex
                  ? "bg-orange-500/20 text-orange-400"
                  : "bg-muted/50 text-cyan-400"
              }`}
            >
              {cmd.command}
            </span>
            <div className="flex-1 min-w-0">
              <div className="text-foreground/80 truncate">{cmd.description}</div>
              <div className="text-[10px] text-muted-foreground mt-0.5">
                {cmd.category}
              </div>
            </div>
          </button>
        ))}
      </div>
      <div className="px-3 py-1.5 border-t border-border/40 text-[10px] text-muted-foreground flex justify-between bg-muted/20">
        <span>Tab / Enter 选择</span>
        <span>↑↓ 导航 | Esc 关闭</span>
      </div>
    </div>
  );
}
