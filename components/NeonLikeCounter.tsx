"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Sparkles } from "lucide-react";

interface NeonLikeCounterProps {
  badge: string;
  title: string;
  subtitle: string;
  buttonText: string;
  toastText: string;
}

export const NeonLikeCounter: React.FC<NeonLikeCounterProps> = ({
  badge,
  title,
  subtitle,
  buttonText,
  toastText,
}) => {
  // 基礎起始讚數 + 訪客本機點擊數
  const [likes, setLikes] = useState(128);
  const [userClaps, setUserClaps] = useState(0);
  const [bursts, setBursts] = useState<number[]>([]);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("changhong_portfolio_claps");
    if (saved) {
      const parsed = Number(saved);
      if (!Number.isNaN(parsed)) {
        setUserClaps(parsed);
        setLikes(128 + parsed);
      }
    }
  }, []);

  const handleLike = () => {
    if (userClaps >= 50) return; // 單一訪客上限 50 次連擊
    const nextClaps = userClaps + 1;
    setUserClaps(nextClaps);
    setLikes((prev) => prev + 1);
    localStorage.setItem("changhong_portfolio_claps", String(nextClaps));

    // 觸發噴射特效 ID
    const burstId = Date.now() + Math.random();
    setBursts((prev) => [...prev, burstId]);
    setTimeout(() => {
      setBursts((prev) => prev.filter((id) => id !== burstId));
    }, 800);

    setShowToast(true);
    setTimeout(() => setShowToast(false), 1800);
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-white/[0.01] p-8 backdrop-blur-2xl sm:p-10">
      {/* 背景微光 */}
      <div className="pointer-events-none absolute -top-20 left-1/2 h-44 w-72 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />

      <div className="relative z-10 flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" />
            {badge}
          </div>
          <h3 className="text-2xl font-bold text-white">{title}</h3>
          <p className="mt-1 text-sm text-neutral-400">{subtitle}</p>
        </div>

        {/* 互動按讚按鈕區 */}
        <div className="relative flex flex-col items-center">
          {/* 飄浮的 +1 霓虹數字 */}
          <AnimatePresence>
            {bursts.map((id) => (
              <motion.span
                key={id}
                initial={{ opacity: 1, y: 0, scale: 0.7 }}
                animate={{ opacity: 0, y: -55, scale: 1.25 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="pointer-events-none absolute -top-4 font-mono text-base font-extrabold text-cyan-300 drop-shadow-[0_0_8px_rgba(34,211,238,0.9)]"
              >
                +1 ⚡
              </motion.span>
            ))}
          </AnimatePresence>

          <motion.button
            type="button"
            onClick={handleLike}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            className="group relative inline-flex cursor-pointer items-center gap-3 rounded-2xl border border-cyan-400/40 bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-fuchsia-500/20 px-7 py-4 font-semibold text-white shadow-[0_0_35px_rgba(34,211,238,0.25)] transition hover:border-cyan-300 hover:shadow-[0_0_45px_rgba(217,70,239,0.4)]"
          >
            <Zap className="h-5 w-5 text-amber-300 transition-transform duration-200 group-hover:rotate-12 group-hover:scale-125" />
            <span>{buttonText}</span>
            <span className="rounded-xl border border-white/15 bg-black/50 px-3 py-1 font-mono text-sm font-extrabold text-cyan-300">
              {likes}
            </span>
          </motion.button>

          <span className="mt-2 h-4 font-mono text-xs text-emerald-400">
            {showToast ? toastText : userClaps > 0 ? `You sent +${userClaps} ⚡` : ""}
          </span>
        </div>
      </div>
    </div>
  );
};