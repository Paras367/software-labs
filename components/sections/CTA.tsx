"use client";

import { useEffect, useState } from "react";
import { Container, ButtonLink, Cursor } from "@/components/ui";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faRocket, 
  faCode, 
  faCheckCircle, 
  faArrowRight,
  faTerminal,
  faBolt,
  faShield,
  faClock
} from "@fortawesome/free-solid-svg-icons";

const TERMINAL_COMMANDS = [
  { prompt: "➜", path: "~/softwarelabs", command: "npm run ship --production", color: "text-emerald-400" },
  { prompt: "➜", path: "~/softwarelabs", command: "git push origin main", color: "text-cyan-400" },
  { prompt: "➜", path: "~/softwarelabs", command: "vercel deploy --prod", color: "text-purple-400" },
  { prompt: "➜", path: "~/softwarelabs", command: "docker compose up", color: "text-amber-400" },
];

const TRUST_STATS = [
  { icon: faRocket, value: "10+", label: "Projects Shipped" },
  { icon: faShield, value: "100%", label: "Client Satisfaction" },
  { icon: faBolt, value: "24/7", label: "Support Available" },
  { icon: faClock, value: "10x", label: "Faster Delivery" },
];

export function CTA() {
  const [currentCommand, setCurrentCommand] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Terminal typing effect
  useEffect(() => {
    const command = TERMINAL_COMMANDS[currentCommand].command;
    const typingSpeed = isDeleting ? 50 : 100;
    const pauseTime = isDeleting ? 500 : 2000;

    if (!isDeleting && typedText === command) {
      const timeout = setTimeout(() => setIsDeleting(true), pauseTime);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && typedText === "") {
      setIsDeleting(false);
      setCurrentCommand((prev) => (prev + 1) % TERMINAL_COMMANDS.length);
      return;
    }

    const timeout = setTimeout(() => {
      setTypedText(
        isDeleting
          ? command.substring(0, typedText.length - 1)
          : command.substring(0, typedText.length + 1)
      );
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, currentCommand]);

  return (
    <section id="contact" className="relative overflow-hidden bg-lab-navy py-24 sm:py-32">
      {/* Animated Gradient Mesh Background */}
      <div 
        aria-hidden 
        className="absolute inset-0 opacity-40"
        style={{
          background: `
            radial-gradient(circle at 20% 50%, rgba(129, 140, 248, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(34, 211, 238, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 20%, rgba(244, 63, 94, 0.08) 0%, transparent 50%)
          `,
          animation: "gradientShift 15s ease infinite"
        }}
      />

      {/* Floating Orbs */}
      <div aria-hidden className="absolute top-1/4 left-1/4 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl animate-float" />
      <div aria-hidden className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-float-delayed" />
      <div aria-hidden className="absolute top-1/2 right-1/3 w-48 h-48 bg-rose-500/5 rounded-full blur-3xl animate-float-slow" />

      {/* Technical Grid */}
      <div aria-hidden className="absolute inset-0 bg-grid-dark opacity-20" />
      
      {/* Vignette */}
      <div 
        aria-hidden 
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,var(--lab-navy)_90%)] pointer-events-none" 
      />

      {/* Scanline Effect */}
      <div 
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)"
        }}
      />

      <Container className="relative z-10 text-center">
        {/* Trust Stats Row */}
        <div 
          data-reveal
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 mb-12 max-w-3xl mx-auto"
        >
          {TRUST_STATS.map((stat, i) => (
            <div 
              key={stat.label}
              data-reveal
              style={{ ["--d" as string]: `${i * 100}ms` }}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-lab-blue/10 border border-lab-accent/10 backdrop-blur-sm hover:border-lab-accent/30 hover:bg-lab-blue/20 transition-all duration-300 group"
            >
              <FontAwesomeIcon 
                icon={stat.icon} 
                className="size-5 text-lab-accent group-hover:scale-110 transition-transform"
              />
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-lab-ice/60 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Premium Typography with Gradient Accent */}
        <h2
          data-reveal
          className="mx-auto max-w-4xl text-[clamp(2.2rem,6vw,4rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-lab-ice"
        >
          Ready to build something{" "}
          <span className="relative inline-block">
            <span className="text-gradient-accent">amazing</span>
            <span className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-500 rounded-full opacity-60 blur-sm" />
          </span>
          ?
        </h2>
        
        <p 
          data-reveal 
          style={{ ["--d" as string]: "100ms" }} 
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-lab-ice/60 sm:text-lg"
        >
          Explore our production-ready source code, start your next project, or partner with SoftwareLabs to engineer the future.
        </p>

        {/* Feature Pills */}
        <div 
          data-reveal
          style={{ ["--d" as string]: "150ms" }}
          className="flex flex-wrap justify-center gap-3 mt-8"
        >
          {["No Setup Required", "Production Ready", "Full Source Code", "Lifetime Updates"].map((feature, i) => (
            <span 
              key={feature}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-lab-blue/20 border border-lab-accent/20 text-xs font-medium text-lab-ice/80 backdrop-blur-sm"
            >
              <FontAwesomeIcon icon={faCheckCircle} className="size-3 text-emerald-400" />
              {feature}
            </span>
          ))}
        </div>

        {/* Elevated Button Group */}
        <div
          data-reveal
          style={{ ["--d" as string]: "200ms" }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <ButtonLink href="#products" className="min-w-[180px] relative overflow-hidden group">
            <span className="relative z-10 flex items-center gap-2">
              Explore Products
              <FontAwesomeIcon icon={faArrowRight} className="size-4 group-hover:translate-x-1 transition-transform" />
            </span>
            {/* Shine effect */}
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-700" />
          </ButtonLink>
          
          <div className="hidden sm:block h-8 w-px bg-gradient-to-b from-transparent via-lab-accent/50 to-transparent" />
          
          <ButtonLink 
            href="mailto:softwarelabschd@gmail.com" 
            variant="secondary" 
            className="min-w-[180px] relative overflow-hidden group"
          >
            <span className="relative z-10 flex items-center gap-2">
              Start a Project
              <FontAwesomeIcon icon={faRocket} className="size-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
            </span>
          </ButtonLink>
        </div>

        {/* Glowing Terminal Prompt with Typing Effect */}
        <div
          data-reveal
          style={{ ["--d" as string]: "300ms" }}
          className="mt-16 inline-flex items-center gap-3 rounded-lg border border-lab-accent/20 bg-lab-blue/10 px-5 py-3 font-mono text-sm text-lab-ice/70 backdrop-blur-sm shadow-[0_0_30px_-10px_rgba(91,155,213,0.15)] hover:border-lab-accent/40 hover:bg-lab-blue/20 transition-all duration-300 group relative overflow-hidden"
        >
          {/* Terminal glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-purple-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <span className={`font-bold ${TERMINAL_COMMANDS[currentCommand].color}`}>
            {TERMINAL_COMMANDS[currentCommand].prompt}
          </span>
          <span className="text-blue-400">{TERMINAL_COMMANDS[currentCommand].path}</span>
          <span className="text-lab-ice/90">{typedText}</span>
          <Cursor className="ml-1" />
          
          {/* Subtle hover glow effect on the terminal block */}
          <div className="absolute inset-0 rounded-lg opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none shadow-[inset_0_0_20px_-5px_rgba(91,155,213,0.2)]" />
        </div>

        {/* Bottom Trust Badge */}
        <div 
          data-reveal
          style={{ ["--d" as string]: "400ms" }}
          className="mt-12 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-lab-blue/10 border border-lab-accent/10 backdrop-blur-sm"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          <span className="text-xs font-medium text-lab-ice/60">
            Available for new projects
          </span>
        </div>
      </Container>

      {/* Custom Animations */}
      <style>{`
        @keyframes gradientShift {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -30px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-20px) translateX(10px); }
        }
        
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(20px) translateX(-10px); }
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-30px); }
        }
        
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 10s ease-in-out infinite;
        }
        
        .animate-float-slow {
          animation: float-slow 12s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}