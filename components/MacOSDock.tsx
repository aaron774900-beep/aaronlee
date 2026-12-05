"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  Home,
  Layers,
  Milestone,
  Compass,
  Terminal,
  Film,
  Zap,
  Instagram,
} from "lucide-react";

interface DockItemConfig {
  title: string;
  href: string;
  icon: React.ElementType;
  color: string;
  external?: boolean;
}

const dockItems: DockItemConfig[] = [
  { title: "回到頂部", href: "#", icon: Home, color: "text-white" },
  { title: "精選作品", href: "#projects", icon: Layers, color: "text-fuchsia-400" },
  { title: "成長時間軸", href: "#timeline", icon: Milestone, color: "text-cyan-400" },
  { title: "未來藍圖", href: "#roadmap", icon: Compass, color: "text-indigo-400" },
  { title: "互動終端機", href: "#terminal", icon: Terminal, color: "text-emerald-400" },
  { title: "官方宣傳片", href: "#promo", icon: Film, color: "text-amber-300" },
  {
    title: "EatsPOS 系統",
    href: "https://eatspos.vercel.app/",
    icon: Zap,
    color: "text-cyan-300",
    external: true,
  },
  {
    title: "Instagram Reels",
    href: "https://www.instagram.com/reel/Dgj983pMnID/",
    icon: Instagram,
    color: "text-pink-400",
    external: true,
  },
];

function DockIcon({
  mouseX,
  item,
}: {
  mouseX: MotionValue<number>;
  item: DockItemConfig;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  // 計算滑鼠與圖示中心的水平距離
  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  // 距離越近放越大（預設 44px，滑鼠正上方放大到 68px）
  const widthSync = useTransform(distance, [-140, 0, 140], [44, 68, 44]);
  const width = useSpring(widthSync, {
    mass: 0.1,
    stiffness: 180,
    damping: 14,
  });

  const Icon = item.icon;

  return (
    <motion.a
      ref={ref}
      href={item.href}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noreferrer" : undefined}
      style={{ width, height: width }}
      whileTap={{ scale: 0.9 }}
      className="group relative flex aspect-square items-center justify-center rounded-2xl border border-white/15 bg-white/[0.08] shadow-lg backdrop-blur-xl transition-colors hover:border-cyan-400/60 hover:bg-white/[0.15]"
    >
      {/* 懸浮在圖示上方的 macOS 提示標籤 (Tooltip) */}
      <span className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-white/15 bg-[#0A0A14]/90 px-2.5 py-1 font-mono text-[11px] font-medium text-white opacity-0 shadow-lg backdrop-blur-md transition-all duration-150 group-hover:-top-11 group-hover:opacity-100">
        {item.title}
      </span>

      <Icon className={`h-1/2 w-1/2 ${item.color} transition-transform`} />

      {/* 底部指示小亮點 */}
      <span className="absolute -bottom-1.5 h-1 w-1 rounded-full bg-cyan-400 opacity-0 transition-opacity group-hover:opacity-100" />
    </motion.a>
  );
}

export const MacOSDock: React.FC = () => {
  const mouseX = useMotionValue(Infinity);

  return (
    <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2">
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.3 }}
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="flex h-16 items-end gap-2.5 rounded-3xl border border-white/15 bg-[#080814]/75 px-3.5 pb-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.7),0_0_30px_rgba(34,211,238,0.15)] backdrop-blur-2xl"
      >
        {dockItems.map((item, idx) => (
          <React.Fragment key={item.title}>
            {/* 在內部跳轉與外部連結之間加上一條 macOS 經典分隔線 */}
            {idx === 6 && <div className="mx-0.5 h-9 w-[1px] self-center bg-white/15" />}
            <DockIcon mouseX={mouseX} item={item} />
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
};