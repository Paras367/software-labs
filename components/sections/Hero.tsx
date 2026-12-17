import { ArrowRight, GitFork } from "lucide-react";
import { Container, ButtonLink } from "@/components/ui";
import { HeroBackground } from "@/components/HeroBackground";
import { TerminalPanel } from "@/components/TerminalPanel";
import { SITE } from "@/lib/site";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-24 pt-32 sm:pb-32 sm:pt-40">
      {/* Base Ambient Background (Grid/Noise from your component) */}
      <HeroBackground />
      
      {/* ── THE "PINCH OF RED" AMBIENT GLOWS ── */}
      {/* Subtle Rose/Red Glow (Top Right) - Adds warmth and contrast */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[500px] h-[500px] bg-rose-500/10 blur-[120px] rounded-full pointer-events-none" />
      {/* Deep Indigo/Purple Glow (Bottom Left) - Anchors the cool tones */}
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-indigo-600/15 blur-[150px] rounded-full pointer-events-none" />
      {/* Center Purple Bridge - Blends the two */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-purple-600/5 blur-[100px] rounded-full pointer-events-none" />

      {/* Bottom Fade for Seamless Section Transition */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-lab-navy via-lab-navy/80 to-transparent pointer-events-none z-20" />

      <Container className="relative grid items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-10 z-10">
        {/* Left Column: Content */}
        <div className="relative">
          {/* Premium HUD-Style Badge (Now with Rose/Red "Active" vibe) */}
          <span 
            className="inline-flex items-center gap-2.5 rounded-full border border-rose-500/20 bg-rose-500/5 px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-widest text-rose-300 shadow-[0_0_20px_-5px_rgba(244,63,94,0.2)] backdrop-blur-md animate-[fadeInDown_0.8s_ease-out_forwards]"
            style={{ opacity: 0, animationDelay: "0.1s" }}
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-500 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.8)]" />
            </span>
            SOFTWARELABS // ACTIVE SESSION
          </span>

          {/* Cinematic Staggered Heading */}
          <h1 className="mt-8 text-[clamp(2.6rem,6.4vw,4.75rem)] font-extrabold uppercase leading-[0.94] tracking-tight text-lab-ice">
            <span className="block animate-[fadeInUp_0.8s_ease-out_forwards]" style={{ opacity: 0, animationDelay: "0.2s" }}>
              We build
            </span>
            <span className="block animate-[fadeInUp_0.8s_ease-out_forwards]" style={{ opacity: 0, animationDelay: "0.35s" }}>
              software that
            </span>
            <span className="relative mt-1 inline-block animate-[fadeInUp_0.8s_ease-out_forwards]" style={{ opacity: 0, animationDelay: "0.5s" }}>
              {/* Holographic Multi-Color Glow (Indigo -> Purple -> Rose) */}
              <span className="absolute inset-0 blur-3xl bg-gradient-to-r from-indigo-500/40 via-purple-500/30 to-rose-500/40" aria-hidden />
              <span className="relative bg-gradient-to-r from-lab-accent via-purple-400 to-rose-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(244,63,94,0.3)]">
                does the work.
              </span>
            </span>
          </h1>

          {/* Subtext with Terminal Aesthetic */}
          <div className="mt-8 animate-[fadeInUp_0.8s_ease-out_forwards]" style={{ opacity: 0, animationDelay: "0.65s" }}>
            <p className="max-w-lg text-lg leading-relaxed text-lab-ice/80">
              Developer-built software, digital products and code engineered for the real world.
            </p>
            <p className="mt-3 font-mono text-sm text-lab-ice/40 flex items-center gap-2">
              <span className="text-rose-400">➜</span> 
              <span className="text-lab-ice/60">From source code to</span> 
              <span className="text-lab-accent">production.</span>
            </p>
          </div>

          {/* Action Buttons */}
          <div 
            className="mt-10 flex flex-wrap items-center gap-4 animate-[fadeInUp_0.8s_ease-out_forwards]" 
            style={{ opacity: 0, animationDelay: "0.8s" }}
          >
            <ButtonLink href="#products" className="shadow-[0_0_20px_-5px_rgba(129,140,248,0.5)] hover:shadow-[0_0_25px_-5px_rgba(244,63,94,0.4)] transition-shadow duration-300">
              Explore Products
            </ButtonLink>
            <ButtonLink href="#contact" variant="secondary" className="border-lab-accent/30 hover:border-rose-400/50 hover:text-rose-300 transition-colors duration-300">
              Build With Us
            </ButtonLink>
          </div>

          {/* Enhanced Interactive GitHub Link */}
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 inline-flex items-center gap-2 rounded-full border border-transparent px-3 py-2 font-mono text-sm text-lab-ice/50 transition-all duration-300 hover:border-rose-500/30 hover:bg-rose-500/5 hover:pl-4 hover:text-rose-300 animate-[fadeInUp_0.8s_ease-out_forwards]"
            style={{ opacity: 0, animationDelay: "0.95s" }}
          >
            <GitFork aria-hidden className="size-4 transition-transform duration-300 group-hover:-rotate-12 group-hover:text-rose-400" />
            <span>View GitHub</span>
            <ArrowRight 
              aria-hidden 
              className="size-3.5 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 opacity-70" 
            />
          </a>
        </div>

        {/* Right Column: Floating Terminal Display */}
        <div 
          className="relative mx-auto w-full max-w-md lg:max-w-none animate-[fadeIn_1.2s_ease-out_forwards]" 
          style={{ opacity: 0, animationDelay: "0.4s" }}
        >
          {/* NEW: Multi-Color Ambient Glow Backdrop (Indigo + Purple + Rose) */}
          <div className="absolute -inset-8 bg-gradient-to-br from-indigo-500/20 via-purple-500/10 to-rose-500/20 blur-[80px] rounded-full pointer-events-none" />
          <div className="absolute -inset-1 bg-gradient-to-b from-lab-accent/20 via-purple-500/10 to-rose-500/10 rounded-xl pointer-events-none opacity-60" />
          
          {/* Terminal Panel */}
          <div className="relative transform transition-transform duration-700 ease-out hover:scale-[1.02] hover:-translate-y-1">
            <TerminalPanel />
          </div>
        </div>
      </Container>

      {/* Inline Keyframes for Staggered Animations */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.98); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </section>
  );
}