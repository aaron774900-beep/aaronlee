"use client";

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
  Globe,
} from "lucide-react";
import { profileData } from "@/data/profile";
import { translations, type Lang } from "@/data/translations";
import { NumberTicker } from "@/components/NumberTicker";
import { MiniTerminal } from "@/components/MiniTerminal";
import { MacOSDock } from "@/components/MacOSDock";
import { NeonLikeCounter } from "@/components/NeonLikeCounter";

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

const strengthIcons = [
  { icon: Brain, color: "text-cyan-400", bg: "from-cyan-500/20 to-blue-500/10" },
  { icon: Rocket, color: "text-fuchsia-400", bg: "from-fuchsia-500/20 to-purple-500/10" },
  { icon: Code2, color: "text-emerald-400", bg: "from-emerald-500/20 to-teal-500/10" },
];

export default function PortfolioPage() {
  const [lang, setLang] = useState<Lang>("zh");
  const t = translations[lang];

  const [copied, setCopied] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleVideoSound = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 20,
  });

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(heroScroll, [0, 0.85], [1, 0.2]);
  const heroScale = useTransform(heroScroll, [0, 0.85], [1, 0.93]);
  const heroY = useTransform(heroScroll, [0, 1], [0, 80]);

  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: timelineScroll } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 60%"],
  });
  const timelineLineHeight = useSpring(timelineScroll, {
    stiffness: 100,
    damping: 20,
  });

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
      {/* 頂部霓虹滾動進度條 */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 left-0 right-0 z-50 h-1 origin-left bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500 shadow-[0_0_12px_rgba(99,102,241,0.8)]"
      />

      {/* 動態極光與網格背景 */}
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

      {/* 主內容區（底部留白 pb-28 避開 Dock） */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 pt-10 pb-28 space-y-32">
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
              {t.nav.projects}
            </a>
            <a href="#timeline" className="hover:text-fuchsia-300 transition">
              {t.nav.timeline}
            </a>
            <a href="#roadmap" className="hover:text-indigo-300 transition">
              {t.nav.roadmap}
            </a>
            <a href="#terminal" className="hover:text-emerald-300 transition">
              {t.nav.terminal}
            </a>
            <a href="#promo" className="hover:text-cyan-300 transition">
              {t.nav.promo}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            {/* 雙語一鍵切換按鈕 */}
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === "zh" ? "en" : "zh"))}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs font-semibold text-cyan-300 transition hover:border-cyan-400/60 hover:bg-cyan-500/15"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>{lang === "zh" ? "EN" : "繁中"}</span>
            </button>

            <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-emerald-400">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              {t.nav.badge}
            </div>
          </div>
        </motion.header>

        {/* 1. 首屏 Hero */}
        <motion.div
          ref={heroRef}
          style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
          className="space-y-8 pt-4"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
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
                {t.hero.pill}
              </div>

              <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
                {t.hero.greeting}
                <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-400 bg-clip-text text-transparent">
                  {lang === "zh" ? profileData.name : "Chang-Hong Li"}
                </span>
              </h1>

              <div className="mt-4 flex h-8 items-center font-mono text-base font-semibold text-cyan-300 sm:text-xl">
                <span>{displayText}</span>
                <span className="ml-1 inline-block h-5 w-0.5 animate-pulse bg-fuchsia-400" />
              </div>

              <p className="mt-4 max-w-xl leading-relaxed text-neutral-300">
                {lang === "zh"
                  ? profileData.bio
                  : "A 7th-grade full-stack developer passionate about Next.js, TypeScript, and building real-world web systems while maintaining top academic performance."}
              </p>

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
                  {t.hero.ctaPrimary}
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
                  {copied ? t.hero.ctaCopied : t.hero.ctaCopy}
                </motion.button>
              </div>
            </motion.section>

            {/* 右側技術武器庫 */}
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
                <h2 className="text-xl font-bold text-white">
                  {t.hero.skillsTitle}
                </h2>
                <p className="text-sm text-neutral-400">{t.hero.skillsDesc}</p>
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

          {/* 榮譽與段考亮點 */}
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

          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center justify-center pt-4 text-neutral-500"
          >
            <span className="text-[11px] font-mono tracking-widest uppercase">
              {t.hero.scrollHint}
            </span>
            <ChevronDown className="mt-1 h-4 w-4 text-cyan-400" />
          </motion.div>
        </motion.div>

        {/* 2. 精選作品集 */}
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
                  {t.projects.title}
                </h2>
                <p className="text-xs text-neutral-400 mt-0.5">
                  {t.projects.subtitle}
                </p>
              </div>
            </div>
            <span className="hidden sm:inline-block text-xs font-mono text-cyan-400">
              {t.projects.tag}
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

        {/* 3. 成長與開發時間軸 */}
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
                {t.timeline.title}
              </h2>
              <p className="text-xs text-neutral-400 mt-0.5">
                {t.timeline.subtitle}
              </p>
            </div>
          </motion.div>

          <div className="relative pl-8 sm:pl-0">
            <div className="absolute top-0 bottom-0 left-3.5 w-0.5 bg-white/10 sm:left-1/2 sm:-translate-x-1/2" />
            <motion.div
              style={{ scaleY: timelineLineHeight }}
              className="absolute top-0 bottom-0 left-3.5 w-0.5 origin-top bg-gradient-to-b from-cyan-400 via-indigo-500 to-fuchsia-500 shadow-[0_0_12px_rgba(34,211,238,0.8)] sm:left-1/2 sm:-translate-x-1/2"
            />

            <div className="space-y-12">
              {t.timeline.items.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div
                    key={idx}
                    className={`relative flex flex-col sm:flex-row ${
                      isEven ? "sm:justify-start" : "sm:justify-end"
                    }`}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ type: "spring", stiffness: 250, delay: 0.1 }}
                      className="absolute top-6 -left-6 h-3.5 w-3.5 rounded-full border-2 border-cyan-400 bg-[#05050A] shadow-[0_0_10px_rgba(34,211,238,0.9)] sm:left-1/2 sm:-translate-x-1/2"
                    />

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

        {/* 4. 目標與未來藍圖 */}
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
                  {t.roadmap.title}
                </h2>
                <p className="text-xs text-neutral-400 mt-0.5">
                  {t.roadmap.subtitle}
                </p>
              </div>
            </div>
            <span className="hidden sm:inline-block text-xs font-mono text-fuchsia-400">
              {t.roadmap.tag}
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
                      {item.status === "in-progress"
                        ? t.roadmap.inProgress
                        : t.roadmap.planned}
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

        {/* 5. 核心優勢三欄卡片 */}
        <section id="strengths" className="space-y-8 scroll-mt-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            variants={scrollRevealVariants}
            className="text-center space-y-2"
          >
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {t.strengths.title}
            </h2>
            <p className="text-sm text-neutral-400">{t.strengths.subtitle}</p>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.strengths.items.map((strength, idx) => {
              const styleInfo = strengthIcons[idx];
              const Icon = styleInfo.icon;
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
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${styleInfo.bg} border border-white/10`}
                  >
                    <Icon className={`h-6 w-6 ${styleInfo.color}`} />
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

        {/* 6. 迷你互動終端機 */}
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
                  {t.terminal.title}
                </h2>
                <p className="text-xs text-neutral-400 mt-0.5">
                  {t.terminal.subtitle}
                </p>
              </div>
            </div>
            <span className="hidden sm:inline-block text-xs font-mono text-emerald-400">
              {t.terminal.tag}
            </span>
          </div>

          <MiniTerminal />
        </motion.section>

        {/* 7. 官方宣傳片 */}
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
                  {t.promo.title}
                </h2>
                <p className="mt-0.5 text-xs text-neutral-400">
                  {t.promo.subtitle}
                </p>
              </div>
            </div>
            <span className="hidden font-mono text-xs text-fuchsia-400 sm:inline-block">
              {t.promo.tag}
            </span>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A12]/80 p-3 shadow-[0_0_60px_rgba(34,211,238,0.15)] backdrop-blur-2xl sm:p-4">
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

              <button
                type="button"
                onClick={toggleVideoSound}
                className="absolute right-4 bottom-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-black/65 px-3.5 py-1.5 font-mono text-xs text-neutral-200 backdrop-blur-md transition hover:border-cyan-400/50 hover:text-cyan-300"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="h-3.5 w-3.5 text-neutral-400" />
                    <span>{t.promo.mute}</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-cyan-400" />
                    <span>{t.promo.unmute}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.section>

        {/* 8. 賽博極光即時按讚計數器 */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={scrollRevealVariants}
        >
          <NeonLikeCounter
            badge={t.likeBox.badge}
            title={t.likeBox.title}
            subtitle={t.likeBox.subtitle}
            buttonText={t.likeBox.button}
            toastText={t.likeBox.likedToast}
          />
        </motion.section>

        {/* 9. 底部行動呼籲區塊 */}
        <motion.footer
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={scrollRevealVariants}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-cyan-500/10 via-indigo-500/10 to-fuchsia-500/10 p-10 text-center backdrop-blur-xl"
        >
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            {t.footer.title}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-neutral-300">
            {t.footer.subtitle}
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
              {t.footer.ctaPrimary}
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
              {copied ? t.footer.ctaCopied : t.footer.ctaCopy}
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