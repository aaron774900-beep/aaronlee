"use client";

import { MacOSDock } from "@/components/MacOSDock";
import { useState, useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  type Variants,
} from "framer-motion";
import {
  Mail,
  Check,
  ArrowUpRight,
  Sparkles,
  Terminal,
  Cpu,
  Layers,
  Zap,
  Trophy,
  Rocket,
  Code2,
  Brain,
  ChevronDown,
  Milestone,
  Compass,
  Film,
  Volume2,
  VolumeX,
} from "lucide-react";
import { profileData } from "@/data/profile";
import { NumberTicker } from "@/components/NumberTicker";
import { MiniTerminal } from "@/components/MiniTerminal";

// 通用滾動進場動畫設定（每次滑入視野時觸發）
const scrollRevealVariants: Variants = {
  hidden: { opacity: 0, y: 60, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 16,
    },
  },
};

// 真實 3D 物理傾斜卡片元件
function TiltCard({
  children,
  href,
}: {
  children: React.ReactNode;
  href: string;
}) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 25 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / rect.width - 0.5);
    y.set(mouseY / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={cardRef}
      href={href}
      target="_blank"
      rel="noreferrer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] p-8 backdrop-blur-xl transition-colors hover:border-cyan-400/50"
    >
      {children}
    </motion.a>
  );
}

// 成長時間軸資料
const timelineData = [
  {
    period: "里程碑 01 ・ 啟程",
    title: "踏入全端網頁開發世界",
    description:
      "開始自學現代前端與後端技術，熟悉 Next.js、React 與 TypeScript，培養從零到一獨立解決問題的工程思維。",
    tag: "Self-Taught",
  },
  {
    period: "里程碑 02 ・ 自動化串接",
    title: "打造 LINE 官方帳號即時推播工具",
    description:
      "串接 LINE Messaging API，實現從網頁表單直接觸發官方帳號自動發送通知的功能，將程式能力應用於日常通訊自動化。",
    tag: "LINE API",
  },
  {
    period: "里程碑 03 ・ 產品上線",
    title: "獨立開發並部署 EatsPOS 點餐系統",
    description:
      "設計完整的線上點餐與 POS 結算介面，克服前後端資料流挑戰，成功部署至 Vercel 雲端平台（eatspos.vercel.app）。",
    tag: "Full-Stack",
  },
  {
    period: "里程碑 04 ・ 雙棲突破",
    title: "升上國一 ・ 第一次段考班排 1 / 校排 34",
    description:
      "在持續維護與精進程式專案的同時，兼顧國中課業表現，於國一第一次段考拿下全班第 1 名、全校第 34 名的佳績。",
    tag: "Academic & Code",
  },
];

// 核心優勢資料
const coreStrengths = [
  {
    icon: Brain,
    title: "高效時間管理與自律",
    desc: "在課業與程式開發之間取得平衡，證明寫程式與保持頂尖學業成績可以相輔相成。",
    color: "text-cyan-400",
    bg: "from-cyan-500/20 to-blue-500/10",
  },
  {
    icon: Rocket,
    title: "從想法到上線的執行力",
    desc: "不只停留在練習語法，而是真正做出能解決問題的點餐系統與 LINE 自動化工具並部署上線。",
    color: "text-fuchsia-400",
    bg: "from-fuchsia-500/20 to-purple-500/10",
  },
  {
    icon: Code2,
    title: "現代化全端技術視野",
    desc: "熟練運用 Next.js、Tailwind CSS、Framer Motion 與外部 API 串接，打造流暢互動體驗。",
    color: "text-emerald-400",
    bg: "from-emerald-500/20 to-teal-500/10",
  },
];

export default function PortfolioPage() {
  const [copied, setCopied] = useState(false);

  // 官方宣傳片音效控制
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleVideoSound = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  // 打字機狀態
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // 全域滾動進度追蹤（用於頂部進度條與背景視差）
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 20,
  });

  // 首屏滾動視差效果（往下滑時首屏微幅縮小淡出）
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(heroScroll, [0, 0.85], [1, 0.2]);
  const heroScale = useTransform(heroScroll, [0, 0.85], [1, 0.93]);
  const heroY = useTransform(heroScroll, [0, 1], [0, 80]);

  // 時間軸滾動追蹤（讓時間軸線條隨著往下滑逐漸填滿發光）
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: timelineScroll } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });
  const timelineLineHeight = useSpring(timelineScroll, {
    stiffness: 100,
    damping: 20,
  });

  // 滑鼠座標追蹤
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 150, damping: 25 });
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 25 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // 打字機邏輯
  useEffect(() => {
    const currentFullText = profileData.typedRoles[roleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting && displayText.length < currentFullText.length) {
        setDisplayText(currentFullText.slice(0, displayText.length + 1));
      } else if (isDeleting && displayText.length > 0) {
        setDisplayText(currentFullText.slice(0, displayText.length - 1));
      } else if (!isDeleting && displayText.length === currentFullText.length) {
        setTimeout(() => setIsDeleting(true), 1800);
      } else if (isDeleting && displayText.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % profileData.typedRoles.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#05050A] text-white selection:bg-fuchsia-500 selection:text-white">
      {/* ================= 頂部霓虹滾動進度條 ================= */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 z-50 h-1 origin-left bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500 shadow-[0_0_12px_rgba(99,102,241,0.8)]"
      />

      {/* ================= 動態極光與網格背景 ================= */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage: `linear-gradient(to right, #4f46e5 1px, transparent 1px), linear-gradient(to bottom, #4f46e5 1px, transparent 1px)`,
            backgroundSize: "4rem 4rem",
            maskImage:
              "radial-gradient(ellipse 80% 70% at 50% 30%, #000 40%, transparent 100%)",
          }}
        />
        <motion.div
          animate={{
            x: [0, 80, -40, 0],
            y: [0, -60, 40, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 left-1/4 h-[500px] w-[500px] rounded-full bg-fuchsia-600/20 blur-[130px]"
        />
        <motion.div
          animate={{
            x: [0, -90, 50, 0],
            y: [0, 70, -50, 0],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 right-1/4 h-[450px] w-[450px] rounded-full bg-cyan-500/20 blur-[130px]"
        />
        <motion.div
          className="fixed top-0 left-0 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/15 blur-[100px]"
          style={{ x: smoothX, y: smoothY }}
        />
      </div>

      {/* ================= 主內容區 ================= */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 pt-10 pb-28  space-y-32">
        {/* Top Bar 懸浮導覽膠囊 */}
        <motion.header
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 120 }}
          className="sticky top-4 z-40 flex items-center justify-between rounded-2xl border border-white/10 bg-[#080812]/80 px-5 py-3 backdrop-blur-xl shadow-lg shadow-black/40"
        >
          <div className="flex items-center gap-2 font-mono text-sm text-cyan-400">
            <Terminal className="h-4 w-4 animate-pulse" />
            <span>~/chang-hong-li</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-neutral-400">
            <a href="#projects" className="hover:text-cyan-300 transition">
              開發作品
            </a>
            <a href="#timeline" className="hover:text-fuchsia-300 transition">
              成長時間軸
            </a>
            <a href="#roadmap" className="hover:text-indigo-300 transition">
              未來藍圖
            </a>
            <a href="#terminal" className="hover:text-emerald-300 transition">
              互動終端機
            </a>
            <a href="#promo" className="hover:text-cyan-300 transition">
              官方宣傳片
            </a>
          </nav>
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-400">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            7TH GRADE DEV
          </div>
        </motion.header>

        {/* ================= 1. 首屏 Hero（帶滾動視差縮放） ================= */}
        <motion.div
          ref={heroRef}
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
          className="space-y-8 pt-4"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* 左側主視覺卡片 */}
            <motion.section
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 16 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-8 sm:p-10 backdrop-blur-2xl md:col-span-2"
            >
              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gradient-to-br from-indigo-500/30 to-fuchsia-500/30 blur-2xl transition-transform duration-700 group-hover:scale-150" />

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-fuchsia-300">
                <Sparkles
                  className="h-3.5 w-3.5 animate-spin"
                  style={{ animationDuration: "6s" }}
                />
                國一全端開發者 ・ 學業與程式雙棲
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
                你好，我是{" "}
                <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">
                  {profileData.name}
                </span>
              </h1>

              {/* 動態打字機副標題 */}
              <div className="mt-4 flex h-8 items-center font-mono text-base font-semibold text-cyan-300 sm:text-xl">
                <span>{displayText}</span>
                <span className="ml-1 inline-block h-5 w-0.5 animate-pulse bg-fuchsia-400" />
              </div>

              <p className="mt-4 max-w-xl leading-relaxed text-neutral-300">
                {profileData.bio}
              </p>

              {/* 互動按鈕列 */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href="https://eatspos.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-fuchsia-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:shadow-cyan-500/40"
                >
                  <Zap className="h-4 w-4" />
                  體驗 EatsPOS 點餐系統
                </motion.a>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-neutral-200 backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-300 cursor-pointer"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Mail className="h-4 w-4" />
                  )}
                  {copied ? "已複製 Email！" : "複製聯絡信箱"}
                </motion.button>
              </div>
            </motion.section>

            {/* 右側技術武器庫卡片 */}
            <motion.section
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: "spring", stiffness: 100, damping: 16, delay: 0.1 }}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-2xl"
            >
              <div className="space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 border border-cyan-400/30">
                  <Cpu className="h-6 w-6 text-cyan-400" />
                </div>
                <h2 className="text-xl font-bold text-white">技術武器庫</h2>
                <p className="text-sm text-neutral-400">
                  從前端介面動畫到後端 API 串接與雲端部署，獨立打造完整應用。
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {profileData.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{
                      scale: 1.12,
                      y: -3,
                      backgroundColor: "rgba(99, 102, 241, 0.25)",
                      borderColor: "rgba(129, 140, 248, 0.6)",
                    }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="cursor-default rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-neutral-200 transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.section>
          </div>

          {/* 榮譽與段考亮點卡片列（搭配數字滾動計數器） */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {profileData.achievements.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + idx * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500/20 to-fuchsia-500/20 border border-amber-400/30 text-amber-300">
                  <Trophy className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs text-neutral-400">{item.label}</p>
                  <p className="text-xl font-extrabold text-white">
                    {item.prefix}
                    <NumberTicker
                      value={item.numValue}
                      direction={item.direction}
                      delay={0.2 + idx * 0.15}
                      className="bg-gradient-to-r from-cyan-300 to-fuchsia-300 bg-clip-text text-transparent"
                    />
                    {item.suffix}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* 往下滑動提示動畫 */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center justify-center pt-4 text-neutral-500"
          >
            <span className="text-[11px] font-mono tracking-widest uppercase">
              Scroll Down to Explore
            </span>
            <ChevronDown className="mt-1 h-4 w-4 text-cyan-400" />
          </motion.div>
        </motion.div>

        {/* ================= 2. 精選作品集（滑入視野觸發 + 3D 物理傾斜） ================= */}
        <motion.section
          id="projects"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={scrollRevealVariants}
          className="space-y-8 scroll-mt-24"
          style={{ perspective: 1000 }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-fuchsia-500/20 border border-fuchsia-500/30">
                <Layers className="h-5 w-5 text-fuchsia-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  精選開發作品
                </h2>
                <p className="text-xs text-neutral-400 mt-0.5">
                  從實際需求出發，獨立設計與上線的全端應用
                </p>
              </div>
            </div>
            <span className="hidden sm:inline-block text-xs font-mono text-cyan-400">
              3D INTERACTIVE CARDS
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {profileData.projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  delay: index * 0.15,
                }}
              >
                <TiltCard href={project.link}>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-indigo-500/10 to-fuchsia-500/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="relative z-10 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-indigo-400 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 group-hover:border-indigo-400/40 group-hover:text-cyan-300">
                        <Zap className="h-5 w-5" />
                      </div>
                      <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-neutral-400 transition-all duration-300 group-hover:border-fuchsia-400/50 group-hover:bg-fuchsia-500/20 group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold text-white transition-colors group-hover:text-cyan-300">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-neutral-400 group-hover:text-neutral-300">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="relative z-10 mt-6 flex flex-wrap gap-2 pt-4 border-t border-white/5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-indigo-500/20 bg-indigo-500/10 px-2.5 py-1 text-xs font-medium text-indigo-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ================= 3. 成長與開發時間軸（滾動生長發光線 + 左右飛入） ================= */}
        <section
          id="timeline"
          ref={timelineRef}
          className="space-y-12 scroll-mt-24"
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={scrollRevealVariants}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/20 border border-cyan-500/30">
              <Milestone className="h-5 w-5 text-cyan-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                開發與學習里程碑
              </h2>
              <p className="text-xs text-neutral-400 mt-0.5">
                一步步累積技術實力與學業成就的成長軌跡
              </p>
            </div>
          </motion.div>

          <div className="relative pl-8 sm:pl-0">
            {/* 背景暗色基準線 */}
            <div className="absolute top-0 bottom-0 left-3.5 w-0.5 bg-white/10 sm:left-1/2 sm:-translate-x-1/2" />

            {/* 隨滾動往下生長的發光時間軸線 */}
            <motion.div
              style={{ scaleY: timelineLineHeight }}
              className="absolute top-0 bottom-0 left-3.5 w-0.5 origin-top bg-gradient-to-b from-cyan-400 via-indigo-500 to-fuchsia-500 shadow-[0_0_12px_rgba(34,211,238,0.8)] sm:left-1/2 sm:-translate-x-1/2"
            />

            <div className="space-y-12">
              {timelineData.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div
                    key={idx}
                    className={`relative flex flex-col sm:flex-row ${
                      isEven ? "sm:justify-start" : "sm:justify-end"
                    }`}
                  >
                    {/* 中央發光節點圓點 */}
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ type: "spring", stiffness: 250, delay: 0.1 }}
                      className="absolute top-6 -left-6 h-3.5 w-3.5 rounded-full border-2 border-cyan-400 bg-[#05050A] shadow-[0_0_10px_rgba(34,211,238,0.9)] sm:left-1/2 sm:-translate-x-1/2"
                    />

                    {/* 左右交錯滑入的里程碑卡片 */}
                    <motion.div
                      initial={{
                        opacity: 0,
                        x: isEven ? -50 : 50,
                        y: 20,
                      }}
                      whileInView={{
                        opacity: 1,
                        x: 0,
                        y: 0,
                      }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{
                        type: "spring",
                        stiffness: 90,
                        damping: 16,
                      }}
                      whileHover={{ y: -4 }}
                      className="w-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-colors hover:border-indigo-400/40 sm:w-[45%]"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-xs font-semibold text-cyan-400">
                          {item.period}
                        </span>
                        <span className="rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-2.5 py-0.5 text-[11px] font-medium text-fuchsia-300">
                          {item.tag}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                        {item.description}
                      </p>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= 4. 目標與未來藍圖（Roadmap） ================= */}
        <motion.section
          id="roadmap"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={scrollRevealVariants}
          className="space-y-8 scroll-mt-24"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 border border-indigo-500/30">
                <Compass className="h-5 w-5 text-indigo-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  目標與未來藍圖
                </h2>
                <p className="text-xs text-neutral-400 mt-0.5">
                  從國一到國三的技術進化與競賽規劃
                </p>
              </div>
            </div>
            <span className="hidden sm:inline-block text-xs font-mono text-fuchsia-400">
              FUTURE ROADMAP
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {profileData.roadmap.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  delay: idx * 0.15,
                }}
                whileHover={{ y: -6 }}
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-colors hover:border-cyan-400/40"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-cyan-400">
                      {item.period}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                        item.status === "in-progress"
                          ? "border border-emerald-500/30 bg-emerald-500/20 text-emerald-300"
                          : "bg-white/10 text-neutral-300"
                      }`}
                    >
                      {item.status === "in-progress" ? "進行中" : "規劃中"}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-neutral-400">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 pt-4 border-t border-white/10">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-white/5 px-2 py-1 font-mono text-xs text-neutral-300"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ================= 5. 核心優勢三欄卡片（波浪式依序彈入） ================= */}
        <section id="strengths" className="space-y-8 scroll-mt-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={scrollRevealVariants}
            className="text-center space-y-2"
          >
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              我的開發與學習哲學
            </h2>
            <p className="text-sm text-neutral-400">
              保持好奇心、動手做出真正有用的作品
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {coreStrengths.map((strength, idx) => {
              const Icon = strength.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 50, scale: 0.92 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    type: "spring",
                    stiffness: 110,
                    damping: 15,
                    delay: idx * 0.15,
                  }}
                  whileHover={{ y: -8 }}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl transition-colors hover:border-white/25"
                >
                  <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${strength.bg} border border-white/10`}
                  >
                    <Icon className={`h-6 w-6 ${strength.color}`} />
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    {strength.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-400">
                    {strength.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ================= 6. 迷你互動終端機（Mini Terminal） ================= */}
        <motion.section
          id="terminal"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={scrollRevealVariants}
          className="space-y-6 scroll-mt-24"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/20 border border-emerald-500/30">
                <Terminal className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  互動式開發者終端機
                </h2>
                <p className="text-xs text-neutral-400 mt-0.5">
                  輸入指令或點擊快捷標籤，解鎖更多技術細節與隱藏彩蛋
                </p>
              </div>
            </div>
            <span className="hidden sm:inline-block text-xs font-mono text-emerald-400">
              INTERACTIVE SHELL
            </span>
          </div>

          <MiniTerminal />
        </motion.section>

        {/* ================= 7. 官方宣傳片（Official Promo Video） ================= */}
        <motion.section
          id="promo"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={scrollRevealVariants}
          className="space-y-6 scroll-mt-24"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/20">
                <Film className="h-5 w-5 text-cyan-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  官方宣傳片
                </h2>
                <p className="mt-0.5 text-xs text-neutral-400">
                  3D 空間運鏡實錄，一覽賽博極光視覺與核心功能亮點
                </p>
              </div>
            </div>
            <span className="hidden font-mono text-xs text-fuchsia-400 sm:inline-block">
              OFFICIAL PROMO
            </span>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A12]/80 p-3 shadow-[0_0_60px_rgba(34,211,238,0.15)] backdrop-blur-2xl sm:p-4">
            {/* 視窗頂部狀態列 */}
            <div className="mb-3 flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
              </div>
              <span className="font-mono text-xs text-neutral-500">
                chang-hong-li-promo.mp4
              </span>
              <a
                href="https://www.instagram.com/reel/Dgj983pMnID/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-fuchsia-300 transition hover:text-cyan-300"
              >
                <span>IG Reels</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* 影片本體 */}
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
              <video
                ref={videoRef}
                src="/promo.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover"
              />

              {/* 右下角音效開關膠囊 */}
              <button
                type="button"
                onClick={toggleVideoSound}
                className="absolute right-4 bottom-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-black/65 px-3.5 py-1.5 font-mono text-xs text-neutral-200 backdrop-blur-md transition hover:border-cyan-400/50 hover:text-cyan-300"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="h-3.5 w-3.5 text-neutral-400" />
                    <span>點擊開啟音效</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-cyan-400" />
                    <span>音效已開啟</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.section>

        {/* ================= 8. 底部行動呼籲區塊（CTA Footer） ================= */}
        <motion.footer
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={scrollRevealVariants}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-cyan-500/10 via-indigo-500/10 to-fuchsia-500/10 p-10 text-center backdrop-blur-xl"
        >
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            想進一步交流程式開發或體驗作品嗎？
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-neutral-300">
            歡迎直接點選上方專案連結體驗我的「EatsPOS 點餐系統」，或複製我的聯絡信箱與我聯繫！
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://eatspos.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#05050A] shadow-lg transition hover:bg-cyan-300"
            >
              <Zap className="h-4 w-4" />
              前往 EatsPOS 點餐系統
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-fuchsia-400 hover:bg-fuchsia-500/20 cursor-pointer"
            >
              {copied ? (
                <Check className="h-4 w-4 text-emerald-400" />
              ) : (
                <Mail className="h-4 w-4" />
              )}
              {copied ? "已複製聯絡信箱！" : "複製聯絡信箱"}
            </motion.button>
</div>
          <p className="mt-8 font-mono text-xs text-neutral-500">
            © 2026 {profileData.name} (Chang-Hong Li). Built with Next.js, Tailwind CSS & Framer Motion.
          </p>
        </motion.footer>
      </div>

      {/* 懸浮在螢幕底部的 macOS 互動 Dock */}
      <MacOSDock />
    </main>
  );
}