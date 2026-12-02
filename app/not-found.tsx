"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Container, ButtonLink } from "@/components/ui";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHome,
  faCube,
  faTerminal,
  faArrowRight,
  faExclamationTriangle,
  faCodeBranch,
  faSearch,
  faBolt,
  faShield,
  faClock,
} from "@fortawesome/free-solid-svg-icons";
import {
  Home,
  Package,
  GitBranch,
  Terminal,
  ArrowRight,
  AlertTriangle,
  Search,
  Code2,
  Sparkles,
  FileWarning,
} from "lucide-react";

const SUGGESTED_LINKS = [
  {
    label: "Home",
    href: "/",
    icon: Home,
    gradient: "from-cyan-400 to-blue-500",
    glow: "shadow-cyan-500/20",
  },
  {
    label: "Products",
    href: "/#products",
    icon: Package,
    gradient: "from-emerald-400 to-teal-500",
    glow: "shadow-emerald-500/20",
  },
  {
    label: "About Us",
    href: "/about",
    icon: GitBranch,
    gradient: "from-indigo-400 to-purple-500",
    glow: "shadow-indigo-500/20",
  },
  {
    label: "Contact",
    href: "/#contact",
    icon: Terminal,
    gradient: "from-rose-400 to-pink-500",
    glow: "shadow-rose-500/20",
  },
];

const STATUS_METRICS = [
  { icon: faSearch, label: "Route", value: "Not Found" },
  { icon: faShield, label: "Status", value: "404" },
  { icon: faClock, label: "Uptime", value: "99.9%" },
];

export default function NotFound() {
  return (
    <>
      <Navbar />

      <main className="relative min-h-screen bg-lab-navy overflow-hidden flex items-center">
        {/* ── Layered background ── */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

        {/* Multi-color gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none animate-float-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-rose-500/5 rounded-full blur-[120px] pointer-events-none" />

        {/* Scanline overlay */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04] mix-blend-overlay"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.5) 2px, rgba(255,255,255,0.5) 4px)",
          }}
        />

        <Container className="relative z-10 py-24 sm:py-32">
          <div className="max-w-4xl mx-auto text-center">
            {/* ── Path indicator ── */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-center gap-3 mb-8"
            >
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-lab-accent/60" />
              <p className="font-mono text-xs uppercase tracking-widest flex items-center gap-2 text-lab-accent font-bold">
                <span className="text-emerald-400 font-bold drop-shadow-[0_0_6px_rgba(16,185,129,0.6)]">
                  ➜
                </span>
                <span className="size-1.5 rounded-full bg-gradient-to-r from-emerald-400 to-rose-400 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                <span className="opacity-60">~/</span>
                <span>error</span>
              </p>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-lab-accent/60" />
            </motion.div>

            {/* ── Glitchy 404 with RGB split ── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-10"
            >
              {/* Multi-color glow behind number */}
              <div className="absolute inset-0 blur-3xl bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-rose-500/20 rounded-full" />

              <h1 className="relative text-[clamp(7rem,22vw,14rem)] font-black leading-none tracking-tighter select-none">
                {/* Cyan layer (left offset) */}
                <span
                  aria-hidden
                  className="absolute inset-0 text-cyan-400/40 animate-glitch-cyan"
                  style={{ transform: "translate(-3px, 0)" }}
                >
                  404
                </span>
                {/* Rose layer (right offset) */}
                <span
                  aria-hidden
                  className="absolute inset-0 text-rose-400/40 animate-glitch-rose"
                  style={{ transform: "translate(3px, 0)" }}
                >
                  404
                </span>
                {/* Main gradient text */}
                <span
                  className="relative bg-gradient-to-b from-white via-white to-lab-ice/70 bg-clip-text text-transparent"
                  style={{ filter: "drop-shadow(0 0 40px rgba(129,140,248,0.3))" }}
                >
                  4
                  <span className="bg-gradient-to-r from-cyan-300 via-indigo-300 to-rose-300 bg-clip-text text-transparent">
                    0
                  </span>
                  4
                </span>
              </h1>

              {/* Scanline overlay on the number */}
              <div
                className="absolute inset-0 pointer-events-none opacity-20"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.4) 2px, rgba(0,0,0,0.4) 4px)",
                }}
              />
            </motion.div>

            {/* ── Status metrics row ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="flex flex-wrap justify-center gap-3 sm:gap-6 mb-10"
            >
              {STATUS_METRICS.map((m, i) => (
                <div
                  key={m.label}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm"
                >
                  <FontAwesomeIcon icon={m.icon} className="size-3 text-lab-accent" />
                  <span className="text-[10px] uppercase tracking-wider text-lab-ice/50 font-medium">
                    {m.label}:
                  </span>
                  <span className="text-xs font-bold text-white font-mono">{m.value}</span>
                </div>
              ))}
            </motion.div>

            {/* ── Terminal-Style Error Block ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="mb-10 inline-block w-full max-w-2xl"
            >
              <div className="relative rounded-xl border border-white/10 bg-lab-navy/80 backdrop-blur-md overflow-hidden shadow-2xl shadow-black/50">
                {/* Gradient top border */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-cyan-400 via-indigo-400 to-rose-400 opacity-80" />

                {/* Title bar */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-white/[0.02]">
                  <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full bg-rose-500/80 shadow-[0_0_6px_rgba(244,63,94,0.6)]" />
                    <span className="size-2.5 rounded-full bg-amber-400/80 shadow-[0_0_6px_rgba(251,191,36,0.6)]" />
                    <span className="size-2.5 rounded-full bg-emerald-400/80 shadow-[0_0_6px_rgba(16,185,129,0.6)]" />
                    <span className="ml-3 text-[10px] uppercase tracking-widest text-lab-ice/40 font-mono">
                      error.log
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-rose-400 animate-pulse" />
                    <span className="text-[9px] uppercase tracking-wider text-rose-400/80 font-mono">
                      LIVE
                    </span>
                  </div>
                </div>

                {/* Terminal content */}
                <div className="px-5 py-5 font-mono text-sm text-left space-y-2">
                  <p className="flex items-center gap-2 text-lab-ice/80">
                    <span className="text-emerald-400 font-bold">➜</span>
                    <span className="text-indigo-300">~/softwarelabs</span>
                    <span className="text-lab-ice/60">curl</span>
                    <span className="text-lab-ice/90">/requested-path</span>
                  </p>
                  <p className="flex items-center gap-2 text-rose-400 pt-1">
                    <FileWarning className="size-3.5" />
                    <span className="font-semibold">ERROR 404</span>
                    <span className="text-rose-400/70">· Resource not found</span>
                  </p>
                  <p className="text-lab-ice/60 pl-5">
                    <span className="text-cyan-400">→</span> The page you're looking for doesn't
                    exist or has been moved.
                  </p>
                  <p className="text-lab-ice/60 pl-5">
                    <span className="text-cyan-400">→</span> Check the URL or navigate back to
                    safety.
                  </p>
                  <p className="flex items-center gap-1.5 text-lab-ice/40 text-xs pt-2 pl-5">
                    <span className="text-lab-accent">$</span>
                    <span className="inline-block size-1.5 rounded-sm bg-lab-accent animate-pulse" />
                  </p>
                </div>
              </div>
            </motion.div>

            {/* ── Description ── */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-base sm:text-lg text-lab-ice/80 mb-10 font-medium max-w-xl mx-auto leading-relaxed"
            >
              Looks like this route hasn't been deployed yet. Let's get you back on track.
            </motion.p>

            {/* ── Primary CTA ── */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mb-12"
            >
              <ButtonLink href="/" className="min-w-[200px] !py-3.5 text-base group">
                <span className="relative z-10 flex items-center gap-2">
                  Back to Home
                  <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </ButtonLink>
            </motion.div>

            {/* ── Suggested Links ── */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <p className="font-mono text-xs uppercase tracking-widest text-lab-ice/50 mb-5 flex items-center justify-center gap-2">
                <Sparkles className="size-3 text-lab-accent" />
                Or explore these routes
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
                {SUGGESTED_LINKS.map((link, i) => {
                  const Icon = link.icon;
                  return (
                    <motion.a
                      key={link.label}
                      href={link.href}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.8 + i * 0.1 }}
                      className={`group relative flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-semibold text-white hover:border-white/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${link.glow} overflow-hidden`}
                    >
                      {/* Gradient accent line on hover */}
                      <div
                        className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${link.gradient} opacity-0 group-hover:opacity-100 transition-opacity`}
                      />
                      <Icon className="size-4 text-lab-ice/70 group-hover:text-white transition-colors" />
                      {link.label}
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>

            {/* ── Terminal Footer ── */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="mt-16 font-mono text-xs text-lab-ice/40 flex items-center justify-center gap-1"
            >
              <span className="text-lab-accent">softwarelabs@build</span>:
              <span className="text-indigo-300">~</span>${" "}
              <span className="text-lab-ice/60">git checkout main</span>
              <span className="inline-block size-1.5 animate-pulse bg-lab-accent rounded-sm ml-1 shadow-[0_0_6px_rgba(129,140,248,0.8)]" />
            </motion.p>
          </div>
        </Container>
      </main>

      <Footer />

      <style>{`
        @keyframes glitch-cyan {
          0%, 100% { opacity: 0.4; transform: translate(-3px, 0); }
          20% { opacity: 0; transform: translate(-4px, 1px); }
          40% { opacity: 0.5; transform: translate(-2px, -1px); }
          60% { opacity: 0.2; transform: translate(-3px, 0); }
          80% { opacity: 0.6; transform: translate(-4px, 1px); }
        }
        @keyframes glitch-rose {
          0%, 100% { opacity: 0.4; transform: translate(3px, 0); }
          20% { opacity: 0.5; transform: translate(4px, -1px); }
          40% { opacity: 0; transform: translate(2px, 1px); }
          60% { opacity: 0.6; transform: translate(3px, 0); }
          80% { opacity: 0.2; transform: translate(4px, -1px); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(30px, -30px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-20px, 20px); }
        }
        .animate-glitch-cyan { animation: glitch-cyan 3s infinite; }
        .animate-glitch-rose { animation: glitch-rose 3s infinite; }
        .animate-float-slow { animation: float-slow 12s ease-in-out infinite; }
        .animate-float-delayed { animation: float-delayed 14s ease-in-out infinite; }
      `}</style>
    </>
  );
}