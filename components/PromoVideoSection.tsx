"use client";

import React, { useRef, useState } from "react";

export const PromoVideoSection: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  return (
    <section className="mx-auto my-20 max-w-5xl px-4">
      {/* 區塊標題 */}
      <div className="mb-8 flex flex-col items-center text-center">
        <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1 font-mono text-xs tracking-widest text-cyan-300">
          PRODUCT SHOWCASE
        </span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          互動體驗與架構亮點一覽
        </h2>
        <p className="mt-2 max-w-xl text-sm text-neutral-400 sm:text-base">
          3D 空間運鏡實錄，完整呈現賽博極光視覺、物理傾斜卡片與開發者終端機
        </p>
      </div>

      {/* 賽博極光毛玻璃影片外框 */}
      <div className="group relative overflow-hidden rounded-[28px] border border-white/15 bg-[#0A0A12]/80 p-2.5 shadow-[0_0_80px_rgba(34,211,238,0.18)] backdrop-blur-xl sm:p-3.5">
        {/* 頂部模擬視窗裝飾條 */}
        <div className="mb-2.5 flex items-center justify-between px-3 py-1">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          </div>
          <span className="font-mono text-xs text-neutral-500">
            portfolio-promo.mp4
          </span>
          <div className="w-10" />
        </div>

        {/* 原生高畫質影片播放器 */}
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
          <video
            ref={videoRef}
            src="/promo.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="h-full w-full object-cover"
          />

          {/* 右下角聲音控制按鈕（若之後有配背景音樂可直接點開） */}
          <button
            type="button"
            onClick={toggleMute}
            className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-3.5 py-1.5 font-mono text-xs text-white backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-black/80"
          >
            {isMuted ? "🔇 點擊開啟音效" : "🔊 音效已開啟"}
          </button>
        </div>
      </div>

      {/* 底部 Instagram Reels 導流按鈕 */}
      <div className="mt-6 flex justify-center">
        <a
          href="https://www.instagram.com/reel/Dgj983pMnID/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/40 bg-gradient-to-r from-fuchsia-600/20 via-purple-600/20 to-cyan-500/20 px-6 py-2.5 text-sm font-medium text-white shadow-[0_0_30px_rgba(217,70,239,0.25)] backdrop-blur-md transition hover:scale-105 hover:border-fuchsia-400"
        >
          <span>前往 Instagram 觀看 Reels 並互動</span>
          <span className="text-cyan-300">↗</span>
        </a>
      </div>
    </section>
  );
};