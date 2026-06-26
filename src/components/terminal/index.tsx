"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { motion } from "framer-motion";
import TerminalOutput from "./TerminalOutput";
import TerminalInput from "./TerminalInput";
import type { CommandEntry, SceneEntry } from "./demo-data";

type OutputLine = {
  id: string;
  type: "input" | "output";
  content: string;
};

interface TerminalSimulatorProps {
  scenes: SceneEntry[];
  commands: CommandEntry[];
  className?: string;
}

export default function TerminalSimulator({
  scenes,
  commands,
  className = "",
}: TerminalSimulatorProps) {
  const [lines, setLines] = useState<OutputLine[]>([]);
  const [currentScene, setCurrentScene] = useState(0);
  const [phase, setPhase] = useState<"idle" | "display" | "scroll-hint">("idle");
  const [isPaused, setIsPaused] = useState(false);

  const displayRef = useRef<ReturnType<typeof setInterval>>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const runCommand = useCallback(
    (cmdStr: string) => {
      const match = commands.find(
        (c) => c.command.toLowerCase() === cmdStr.toLowerCase()
      );
      const outputLines = match?.output || ["OK"];

      const inputLine: OutputLine = {
        id: `in-${Date.now()}`,
        type: "input",
        content: `▸ ${cmdStr}`,
      };

      const outLines: OutputLine[] = outputLines.map((text, i) => ({
        id: `out-${Date.now()}-${i}`,
        type: "output",
        content: text,
      }));

      setLines((prev) => [...prev, inputLine]);
      setPhase("display");

      let oi = 0;
      displayRef.current = setInterval(() => {
        if (isPaused) return;
        if (oi < outLines.length) {
          setLines((prev) => [...prev, outLines[oi]]);
          oi++;
        } else {
          if (displayRef.current) clearInterval(displayRef.current);
          displayRef.current = null;
        }
      }, 40);
    },
    [commands, isPaused]
  );

  const startScene = useCallback(
    (idx: number) => {
      if (displayRef.current) clearInterval(displayRef.current);
      displayRef.current = null;

      if (idx >= scenes.length) {
        setLines((prev) => [
          ...prev,
          { id: "end", type: "output", content: "Demo complete. Claude Code is ready." },
        ]);
        setPhase("scroll-hint");
        return;
      }

      setCurrentScene(idx);
      setLines([]);
      setPhase("idle");

      const cmds = scenes[idx]?.commands || [];
      let ci = 0;
      setPhase("display");

      function next() {
        if (ci >= cmds.length) {
          setTimeout(() => startScene(idx + 1), 3000);
          return;
        }
        runCommand(cmds[ci]);
        ci++;
        setTimeout(next, cmds[ci - 1].length * 30 + 2000);
      }

      setTimeout(next, 400);
    },
    [scenes, runCommand]
  );

  useEffect(() => {
    const timer = setTimeout(() => startScene(0), 400);
    return () => {
      clearTimeout(timer);
      if (displayRef.current) clearInterval(displayRef.current);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleCommandSelect = useCallback(
    (cmd: CommandEntry | null) => {
      if (!cmd) return;
      runCommand(cmd.command);
    },
    [runCommand]
  );

  const resetDemo = useCallback(() => {
    if (displayRef.current) clearInterval(displayRef.current);
    displayRef.current = null;
    setLines([]);
    startScene(0);
  }, [startScene]);

  const sceneInfo = scenes[currentScene];

  return (
    <div
      ref={containerRef}
      className={`flex flex-col h-full font-mono text-sm ${className}`}
    >
      {/* Scene label */}
      {sceneInfo && phase !== "idle" && (
        <div className="px-4 py-2 border-b border-[#2a2a4a] flex items-center justify-between bg-[#1a1a2e]/50">
          <div>
            <span className="text-[10px] font-bold text-orange-500/80 uppercase tracking-widest">
              {sceneInfo.title}
            </span>
            <span className="text-[10px] text-muted-foreground ml-2">
              {sceneInfo.description}
            </span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setIsPaused(!isPaused)}
              className="text-[10px] px-2 py-0.5 rounded border border-border/40 text-muted-foreground hover:text-foreground"
            >
              {isPaused ? "▶" : "⏸"}
            </button>
            <button
              onClick={resetDemo}
              className="text-[10px] px-2 py-0.5 rounded border border-border/40 text-muted-foreground hover:text-foreground"
            >
              ↻
            </button>
          </div>
        </div>
      )}

      {/* Terminal screen */}
      <div className="flex-1 overflow-hidden relative">
        <TerminalOutput lines={lines} />

        {phase === "idle" && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-2">
              <div className="text-emerald-400 font-mono text-xs">
                ▸ Claude Code ready
              </div>
              <div className="text-[10px] text-muted-foreground animate-pulse">
                Scroll down to start
              </div>
            </div>
          </div>
        )}

        {phase === "scroll-hint" && (
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="text-[10px] text-muted-foreground"
            >
              ↓ Scroll to continue
            </motion.div>
          </div>
        )}
      </div>

      {/* Input */}
      {phase === "idle" && (
        <TerminalInput
          onCommand={(raw) => {
            const cmd = raw.trim();
            if (cmd) runCommand(cmd);
          }}
          onCommandSelect={handleCommandSelect}
          commands={commands}
          disabled={false}
        />
      )}
    </div>
  );
}
