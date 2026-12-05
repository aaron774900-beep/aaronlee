"use client";

import { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon, Sparkles } from "lucide-react";

interface HistoryLine {
  type: "input" | "output" | "system";
  content: string;
}

const COMMANDS: Record<string, string[]> = {
  help: [
    "可用指令列表：",
    "  whoami    - 查看李長弘的基本檔案",
    "  projects  - 列出獨立開發的全端專案",
    "  grades    - 查詢段考學業戰績",
    "  stack     - 查看主力技術棧",
    "  secret    - 觸發開發者隱藏彩蛋",
    "  clear     - 清空終端機畫面",
  ],
  whoami: [
    "👤 姓名：李長弘 (Chang-Hong Li)",
    "🏫 身分：國中一年級學生 / 全端網頁開發者",
    "⚡ 特色：白天在學校拿班排第一，晚上寫 Next.js 與自動化系統。",
  ],
  projects: [
    "🚀 [1] EatsPOS 智慧點餐系統 — 支援即時訂單同步與現代化點餐體驗",
    "💬 [2] LINE 官方帳號即時推播工具 — 自動化訊息推播與 API 串接",
    "🌐 [3] Cyber-Aurora 個人作品集 — Next.js 16 + Framer Motion 打造",
  ],
  grades: [
    "🏆 國一第一次段考戰績：",
    "   • 班級排名：第 1 名 (Top 1)",
    "   • 全校排名：第 34 名",
    "   • 狀態：課業與程式開發雙線並行中！",
  ],
  stack: [
    "🛠️ Frontend : Next.js 16 (App Router), React, TypeScript, Tailwind CSS, Framer Motion",
    "⚙️ Backend  : Node.js, LINE Messaging API, RESTful APIs",
    "☁️ DevOps   : Git, GitHub, Vercel CI/CD",
  ],
  secret: [
    "🎉 恭喜發現隱藏彩蛋！",
    "「寫程式就像解數學壓軸題，最爽的瞬間永遠是測試全綠燈通過的那一秒。」",
    "💡 提示：試著在頁面上滑動滑鼠，感受 3D 物理卡片與極光追蹤特效！",
  ],
};

export function MiniTerminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryLine[]>([
    { type: "system", content: "Welcome to Chang-Hong's Interactive Shell v1.0.0" },
    { type: "system", content: "輸入 'help' 查看指令，或直接點擊下方快捷指令標籤 👇" },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const newLines: HistoryLine[] = [{ type: "input", content: `$ ${rawCmd}` }];

    if (COMMANDS[cmd]) {
      COMMANDS[cmd].forEach((line) => {
        newLines.push({ type: "output", content: line });
      });
    } else {
      newLines.push({
        type: "output",
        content: `找不到指令 '${cmd}'。請輸入 'help' 查看可用指令。`,
      });
    }

    setHistory((prev) => [...prev, ...newLines]);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      executeCommand(input);
    }
  };

  return (
    <div className="w-full overflow-hidden rounded-3xl border border-white/15 bg-[#090912]/90 shadow-2xl backdrop-blur-xl">
      {/* macOS 視窗標題列 */}
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-rose-500/80" />
          <span className="h-3 w-3 rounded-full bg-amber-400/80" />
          <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
        </div>
        <div className="flex items-center gap-1.5 font-mono text-xs text-neutral-400">
          <TerminalIcon className="h-3.5 w-3.5 text-cyan-400" />
          <span>aaron@portfolio:~</span>
        </div>
        <div className="w-10" />
      </div>

      {/* 終端機輸出區 */}
      <div
        ref={scrollRef}
        className="h-64 overflow-y-auto p-5 font-mono text-xs sm:text-sm space-y-2 scrollbar-thin scrollbar-thumb-white/10"
      >
        {history.map((line, idx) => (
          <div
            key={idx}
            className={
              line.type === "input"
                ? "text-cyan-400 font-semibold"
                : line.type === "system"
                ? "text-fuchsia-300/90"
                : "text-neutral-300 whitespace-pre-wrap leading-relaxed"
            }
          >
            {line.content}
          </div>
        ))}

        {/* 輸入列 */}
        <div className="flex items-center gap-2 pt-1">
          <span className="text-emerald-400 font-bold">❯</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="輸入 help 或 whoami..."
            className="w-full bg-transparent text-white placeholder-neutral-600 focus:outline-none"
            aria-label="終端機指令輸入框"
          />
        </div>
      </div>

      {/* 快捷指令按鈕列 */}
      <div className="flex flex-wrap items-center gap-2 border-t border-white/10 bg-white/[0.02] px-4 py-3">
        <span className="flex items-center gap-1 text-xs text-neutral-400 mr-1">
          <Sparkles className="h-3 w-3 text-cyan-400" />
          快捷指令：
        </span>
        {["help", "whoami", "projects", "grades", "secret", "clear"].map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => executeCommand(cmd)}
            className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-cyan-300 transition hover:border-cyan-400/50 hover:bg-cyan-500/10"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}