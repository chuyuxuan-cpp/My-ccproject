"use client";

import { useState, useRef, useEffect, type KeyboardEvent } from "react";
import type { CommandEntry } from "./demo-data";

interface TerminalInputProps {
  onCommand: (raw: string) => void;
  onCommandSelect: (cmd: CommandEntry) => void;
  commands: CommandEntry[];
  disabled?: boolean;
}

export default function TerminalInput({
  onCommand,
  onCommandSelect,
  commands,
  disabled = false,
}: TerminalInputProps) {
  const [input, setInput] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!disabled) inputRef.current?.focus();
  }, [disabled]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInput(val);
    setShowSuggestions(val.startsWith("/"));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onCommand(input);
    setInput("");
    setShowSuggestions(false);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Tab" || e.key === "Enter") {
      e.preventDefault();
      if (showSuggestions && input.startsWith("/")) {
        const match = commands.find(
          (c) => c.command.toLowerCase() === input.toLowerCase()
        );
        if (match) {
          onCommandSelect(match);
          setInput("");
          setShowSuggestions(false);
        }
      } else {
        handleSubmit(e);
      }
    }
  };

  const handleSuggestionSelect = (cmd: CommandEntry) => {
    onCommandSelect(cmd);
    setInput("");
    setShowSuggestions(false);
  };

  return (
    <form onSubmit={handleSubmit} className="relative px-4 py-3 border-t border-[#2a2a4a]">
      <div className="flex items-center gap-2">
        <span className="text-emerald-400 font-mono text-sm">❯</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          placeholder="输入命令... (/help 查看)"
          className="flex-1 bg-transparent font-mono text-sm text-cyan-400 placeholder:text-muted-foreground/40 outline-none disabled:opacity-40"
          autoComplete="off"
          spellCheck={false}
        />
        <span className="animate-pulse w-2 h-4 bg-cyan-400/60 rounded-sm" />
      </div>

      {showSuggestions && input.startsWith("/") && (
        <div className="absolute bottom-full left-4 right-4 mb-1 rounded-lg border border-border/60 bg-[#1a1a2e] shadow-2xl overflow-hidden z-50">
          <div className="max-h-56 overflow-y-auto py-1">
            {commands
              .filter(
                (c) =>
                  c.command.toLowerCase().includes(input.toLowerCase()) ||
                  c.description.toLowerCase().includes(input.toLowerCase())
              )
              .slice(0, 8)
              .map((cmd) => (
                <button
                  key={cmd.command}
                  type="button"
                  onClick={() => handleSuggestionSelect(cmd)}
                  className="w-full flex items-start gap-3 px-3 py-2 text-left hover:bg-orange-500/10 transition-colors"
                >
                  <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 flex-shrink-0">
                    {cmd.command}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm text-gray-300 truncate">{cmd.description}</div>
                    <div className="text-[10px] text-muted-foreground">{cmd.category}</div>
                  </div>
                </button>
              ))}
          </div>
        </div>
      )}
    </form>
  );
}
