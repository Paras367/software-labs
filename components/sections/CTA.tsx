"use client";

import { useEffect, useState } from "react";
import { Container, ButtonLink, Cursor } from "@/components/ui";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRocket,
  faCheckCircle,
  faArrowRight,
  faBolt,
  faShieldHalved,
  faClock,
  faTerminal,
} from "@fortawesome/free-solid-svg-icons";

const TERMINAL_COMMANDS = [
  { path: "~/softwarelabs", command: "npm run ship --production", color: "text-emerald-400" },
  { path: "~/softwarelabs", command: "git push origin main", color: "text-cyan-400" },
  { path: "~/softwarelabs", command: "vercel deploy --prod", color: "text-indigo-300" },
  { path: "~/softwarelabs", command: "docker compose up", color: "text-amber-400" },
];

const TRUST_STATS = [
  { icon: faRocket, value: "10+", label: "Projects Shipped" },
  { icon: faShieldHalved, value: "100%", label: "Client Satisfaction" },
  { icon: faBolt, value: "24/7", label: "Support Available" },
  { icon: faClock, value: "10x", label: "Faster Delivery" },
];

export function CTA() {
  const [currentCommand, setCurrentCommand] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // ── FIXED: Bulletproof typing loop (no more stalling) ──
  useEffect(() => {
    const command = TERMINAL_COMMANDS[currentCommand].command;
    let timeout: NodeJS.Timeout;

    if (isDeleting) {
      if (typedText === "") {
        // Finished deleting → advance to next command
        setCurrentCommand((prev) => (prev + 1) % TERMINAL_COMMANDS.length);
        setIsDeleting(false);
      } else {
        timeout = setTimeout(() => {
          setTypedText((prev) => prev.slice(0, -1));
        }, 35);
      }
    } else {
      if (typedText === command) {
        // Finished typing → pause, then start deleting
        timeout = setTimeout(() => setIsDeleting(true), 2200);
      } else {
        timeout = setTimeout(() => {
          setTypedText((prev) => command.slice(0, prev.length + 1));
        }, 75);
      }
    }

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, currentCommand]);

  const current = TERMINAL_COMMANDS[currentCommand];

  return (
    <section id="contact" className="relative overflow-hidden bg-lab-navy py-28 sm:py-36 scroll-mt-24">
      {/* ── Background layers ── */}
      <div aria-hidden className="absolute inset-0 bg-grid-dark opacity-15" />

      <div
        aria-hidden
        className="absolute -top-24 -left-24 w-72 h-72 bg-indigo-600/20 rounded-full blur-[110px] animate-float pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute -bottom-24 -right-24 w-80 h-80 bg-cyan-500/15 rounded-full blur-[120px] animate-float-delayed pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute top-1/3 -right-16 w-56 h-56 bg-rose-500/10 rounded-full blur-[100px] animate-float-slow pointer-events-none"
      />

      {/* Dark halo behind content for guaranteed contrast */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 50% 50%, rgba(11,37,69,0.95) 0%, rgba(11,37,69,0.6) 45%, transparent 75%)",
        }}
      />

      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,var(--lab-navy)_95%)] pointer-events-none"
      />

      <Container className="relative z-10 text-center">
        {/* ── TOP DECORATIVE ELEMENT (fills the empty space) ── */}
        <div
          data-reveal
          className="mx-auto mb-10 flex flex-col items-center gap-4"
        >
          {/* Terminal-style path indicator */}
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-lab-accent/60" />
            <p className="font-mono text-xs uppercase tracking-widest flex items-center gap-2 text-lab-accent">
              <span className="text-lab-accent/70 font-bold">➜</span>
              <span className="size-1.5 rounded-full bg-lab-accent animate-pulse shadow-[0_0_8px_rgba(129,140,248,0.8)]" />
              <span className="opacity-60">~/</span>
              <span className="font-semibold">contact</span>
            </p>
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-lab-accent/60" />
          </div>

          {/* Small terminal icon badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-lab-accent/20 bg-lab-accent/5 px-3 py-1 backdrop-blur-sm">
            <FontAwesomeIcon icon={faTerminal} className="size-3 text-lab-accent" />
            <span className="text-[10px] font-mono uppercase tracking-wider text-lab-accent/80">
              Let's collaborate
            </span>
          </div>
        </div>

        {/* ── Trust Stats ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-6 mb-14 max-w-3xl mx-auto">
          {TRUST_STATS.map((stat, i) => (
            <div
              key={stat.label}
              data-reveal
              style={{ ["--d" as string]: `${i * 90}ms` }}
              className="flex flex-col items-center gap-1.5 rounded-xl border border-white/8 bg-lab-blue/15 px-4 py-5 backdrop-blur-sm transition-all duration-300 hover:border-lab-accent/30 hover:bg-lab-blue/25 hover:-translate-y-0.5"
            >
              <FontAwesomeIcon icon={stat.icon} className="size-4 text-lab-accent/80" />
              <div className="text-2xl font-extrabold text-white leading-none">{stat.value}</div>
              <div className="text-[11px] text-lab-ice/55 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* ── Heading ── */}
        <h2
          data-reveal
          className="mx-auto max-w-4xl text-[clamp(2.2rem,6vw,4rem)] font-extrabold uppercase leading-[0.98] tracking-tight text-white"
        >
          Ready to build something{" "}
          <span className="relative inline-block">
            <span
              className="bg-gradient-to-r from-cyan-300 via-indigo-300 to-fuchsia-300 bg-clip-text text-transparent"
              style={{ filter: "drop-shadow(0 0 18px rgba(129,140,248,0.45))" }}
            >
              Amazing
            </span>
            <span
              aria-hidden
              className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-400 opacity-80"
              style={{ filter: "blur(0.5px)" }}
            />
          </span>
          ?
        </h2>

        <p
          data-reveal
          style={{ ["--d" as string]: "100ms" }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-lab-ice/75 sm:text-lg"
        >
          Explore our production-ready source code, start your next project, or partner
          with SoftwareLabs to engineer the future.
        </p>

        {/* ── Feature pills ── */}
        <div
          data-reveal
          style={{ ["--d" as string]: "150ms" }}
          className="flex flex-wrap justify-center gap-2.5 mt-8"
        >
          {["No Setup Required", "Production Ready", "Full Source Code", "Lifetime Updates"].map(
            (feature) => (
              <span
                key={feature}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-lab-ice/80 backdrop-blur-sm"
              >
                <FontAwesomeIcon icon={faCheckCircle} className="size-3 text-emerald-400" />
                {feature}
              </span>
            )
          )}
        </div>

        {/* ── Buttons ── */}
        <div
          data-reveal
          style={{ ["--d" as string]: "200ms" }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5"
        >
          <ButtonLink href="#products" className="min-w-[190px]">
            Explore Products
          </ButtonLink>

          <div className="hidden sm:block h-8 w-px bg-gradient-to-b from-transparent via-lab-accent/40 to-transparent" />

          <ButtonLink
            href="mailto:softwarelabschd@gmail.com"
            variant="secondary"
            className="min-w-[190px]"
          >
            Start a Project
          </ButtonLink>
        </div>

        {/* ── Terminal (fixed typing loop) ── */}
        <div
          data-reveal
          style={{ ["--d" as string]: "300ms" }}
          className="mt-14 inline-flex min-w-[300px] sm:min-w-[440px] items-center gap-2.5 rounded-lg border border-lab-accent/20 bg-lab-navy/70 px-5 py-3 font-mono text-sm text-lab-ice/70 backdrop-blur-sm shadow-[0_0_30px_-12px_rgba(91,155,213,0.2)] transition-all duration-300 hover:border-lab-accent/40 group"
        >
          <span className={`font-bold ${current.color}`}>➜</span>
          <span className="text-indigo-300">{current.path}</span>
          <span className="text-lab-ice/90 whitespace-nowrap">{typedText}</span>
          <Cursor className="ml-0.5" />
        </div>

        {/* ── Availability badge ── */}
        <div
          data-reveal
          style={{ ["--d" as string]: "400ms" }}
          className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-sm"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          <span className="text-xs font-medium text-lab-ice/60">Available for new projects</span>
        </div>
      </Container>

      <style>{`
        @keyframes float { 0%,100%{transform:translate(0,0)} 50%{transform:translate(20px,-20px)} }
        @keyframes float-delayed { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-20px,20px)} }
        @keyframes float-slow { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-24px)} }
        .animate-float{animation:float 9s ease-in-out infinite}
        .animate-float-delayed{animation:float-delayed 11s ease-in-out infinite}
        .animate-float-slow{animation:float-slow 13s ease-in-out infinite}
      `}</style>
    </section>
  );
}