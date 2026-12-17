"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Container, ButtonLink } from "@/components/ui";
import { SITE } from "@/lib/site";
import { PRINCIPLES, STEPS } from "@/lib/content";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRocket, faCode, faEnvelope, faCheckCircle, faQuoteLeft,
  faStar, faGlobe, faHandshake, faLightbulb, faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin, faXTwitter } from "@fortawesome/free-brands-svg-icons";
import {
  Rocket, Code2, Mail, CheckCircle2, Sparkles, Zap, Shield,
  Clock, Target, Users, Handshake, Lightbulb, Globe2, Star,
  Quote, Send, MapPin, Calendar, Award, TrendingUp, Layers,
  Cog, MessageSquare, ArrowUpRight,
} from "lucide-react";

// ============================================================================
// DATA CONSTANTS
// ============================================================================

const MILESTONES = [
  { year: "2024", title: "SoftwareLabs Founded", desc: "Paras Dhiman starts SoftwareLabs to help businesses ship reliable software without the friction of traditional hiring.", icon: Rocket, gradient: "from-emerald-400 to-cyan-400" },
  { year: "2024", title: "First Clients Onboarded", desc: "Early SaaS and e-commerce teams come on board, kicking off a track record of on-time, production-grade delivery.", icon: Handshake, gradient: "from-cyan-400 to-indigo-400" },
  { year: "2025", title: "AI & Automation Added", desc: "The platform expands to include AI-assisted workflows, helping clients cut manual operations and move faster.", icon: Lightbulb, gradient: "from-indigo-400 to-purple-400" },
  { year: "2026", title: "Scaling Nationwide & Beyond", desc: "SoftwareLabs crosses 10+ shipped platforms, serving businesses across India and international markets.", icon: Globe2, gradient: "from-purple-400 to-rose-400" },
];

const TESTIMONIALS = [
  { quote: "SoftwareLabs delivered beyond expectations. The architecture and code quality set a new bar for our engineering team.", author: "Sarah Chen", role: "CTO", company: "TechVentures Inc." },
  { quote: "They moved fast without cutting corners. Onboarding, migration, and support all felt like working with an in-house team.", author: "Marcus Johnson", role: "Lead Developer", company: "StartupXYZ" },
  { quote: "Working with Paras and the team was a turning point. Their AI integration got us to market three times faster.", author: "Emily Rodriguez", role: "Product Manager", company: "InnovateLabs" },
];

// Map principles to Lucide icons for visual variety
const PRINCIPLE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "Clean Architecture": Layers,
  "Developer Experience": Code2,
  "Ruthless Performance": Zap,
  "Zero-Trust Security": Shield,
  "Infinite Scalability": TrendingUp,
  "Privacy by Design": Shield,
};

// ============================================================================
// ANIMATION VARIANTS
// ============================================================================

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

// ============================================================================
// SECTION PATH INDICATOR (reusable)
// ============================================================================

function SectionPath({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <span className="h-px w-8 bg-gradient-to-r from-transparent to-lab-accent/60" />
      <p className="font-mono text-xs uppercase tracking-widest flex items-center gap-2 text-lab-accent">
        <span className="text-emerald-400 font-bold drop-shadow-[0_0_6px_rgba(16,185,129,0.6)]">➜</span>
        <span className="size-1.5 rounded-full bg-gradient-to-r from-emerald-400 to-rose-400 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
        <span className="opacity-60">~/</span>
        <span className="font-semibold">{label}</span>
      </p>
      <span className="h-px w-8 bg-gradient-to-l from-transparent to-lab-accent/60" />
    </div>
  );
}

// ============================================================================
// MAIN PAGE COMPONENT
// ============================================================================

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="relative bg-lab-navy overflow-hidden">
        {/* ── Layered background ── */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

        {/* Gradient orbs — pushed to corners */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/3 right-0 w-72 h-72 bg-rose-500/8 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-lab-accent/5 blur-[120px] pointer-events-none" />

        <Container className="relative z-10 pt-32 pb-24 sm:pt-40 sm:pb-32">

          {/* ── 1. Hero Section ── */}
          <motion.div
            initial="hidden" animate="visible" variants={container}
            className="text-center max-w-3xl mx-auto mb-24"
          >
            <motion.p variants={fadeInUp} custom={0} className="font-mono text-xs uppercase tracking-widest text-lab-accent mb-4 font-bold">
              ~/about
            </motion.p>
            <motion.h1 variants={fadeInUp} custom={1} className="text-4xl sm:text-6xl font-extrabold text-white mb-6 uppercase leading-[0.95] tracking-tight">
              The Engineering Partner Behind{" "}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-cyan-300 via-indigo-300 to-rose-300 bg-clip-text text-transparent"
                  style={{ filter: "drop-shadow(0 0 18px rgba(129,140,248,0.45))" }}>
                  Growing Businesses
                </span>
                <span aria-hidden className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-rose-400 opacity-80" />
              </span>
            </motion.h1>
            <motion.p variants={fadeInUp} custom={2} className="text-lg sm:text-xl text-lab-ice/80 mb-8 leading-relaxed font-medium">
              SoftwareLabs builds, ships, and supports the systems companies run on. We give founders production-grade software without the overhead of building an in-house engineering org from scratch.
            </motion.p>
            <motion.div variants={fadeInUp} custom={3} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-lab-blue/40 via-lab-blue/30 to-lab-blue/40 border border-lab-accent/40 text-white text-sm font-mono font-semibold backdrop-blur-sm">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              </span>
              <MapPin className="size-3 text-emerald-400" />
              Headquartered in Chandigarh, India — Serving businesses worldwide
            </motion.div>
          </motion.div>

          {/* ── 2. Mission & Metrics ── */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={container}
            className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-32"
          >
            <div>
              <SectionPath label="mission" />
              <h2 className="text-[clamp(2rem,5.2vw,3.75rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-white mb-6">
                <span className="block">Why We</span>
                <span className="block bg-gradient-to-r from-cyan-300 via-indigo-300 to-rose-300 bg-clip-text text-transparent"
                  style={{ filter: "drop-shadow(0 0 18px rgba(129,140,248,0.4))" }}>
                  Exist
                </span>
              </h2>

              <p className="text-lab-ice/85 mb-6 text-lg leading-relaxed font-medium">
                Great software shouldn't require a massive team or endless delays. We exist to bridge the gap between a great idea and a shipped product.
              </p>
              <ul className="space-y-4">
                {[
                  "Launch platforms 10x faster than traditional builds",
                  "Get a dedicated engineering team, not a ticket queue",
                  "Scale on architecture built for growth from day one",
                ].map((item, i) => (
                  <motion.li key={i} variants={fadeInUp} custom={i} className="flex items-start gap-3 text-lab-ice/90 font-medium">
                    <CheckCircle2 className="text-emerald-400 mt-1 size-5 shrink-0 drop-shadow-[0_0_6px_rgba(16,185,129,0.6)]" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <motion.div variants={fadeInUp} custom={4} className="relative p-8 rounded-2xl border border-lab-accent/30 bg-gradient-to-br from-lab-blue/30 via-lab-blue/20 to-lab-navy/40 backdrop-blur-sm overflow-hidden">
              {/* Gradient corner glow */}
              <div className="absolute -top-20 -right-20 w-48 h-48 bg-gradient-to-br from-indigo-500/20 to-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative grid grid-cols-2 gap-8">
                {[
                  { val: "10+", label: "Platforms Shipped", icon: Rocket, color: "text-cyan-400" },
                  { val: "100%", label: "Client Retention", icon: Users, color: "text-emerald-400" },
                  { val: "5+", label: "Years of Rigor", icon: Calendar, color: "text-indigo-400" },
                  { val: "24/7", label: "System Reliability", icon: Shield, color: "text-rose-400" },
                ].map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <div key={i} className="group">
                      <Icon className={`size-5 ${stat.color} mb-2 group-hover:scale-110 transition-transform`} />
                      <div className="text-4xl font-extrabold text-white mb-1">{stat.val}</div>
                      <div className="text-sm text-lab-ice/70 font-semibold">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* ── 3. Leadership ── */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={container}
            className="mb-32"
          >
            <SectionPath label="leadership" />
            <h2 className="text-[clamp(2rem,5.2vw,3.75rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-white mb-12">
              <span className="block">Meet the</span>
              <span className="block bg-gradient-to-r from-cyan-300 via-indigo-300 to-rose-300 bg-clip-text text-transparent"
                style={{ filter: "drop-shadow(0 0 18px rgba(129,140,248,0.4))" }}>
                Founder
              </span>
            </h2>

            <motion.div variants={fadeInUp} custom={0} className="max-w-4xl mx-auto grid md:grid-cols-[1fr_1.5fr] gap-8 items-center p-8 rounded-2xl border border-lab-accent/30 bg-gradient-to-br from-lab-blue/25 via-lab-blue/15 to-lab-navy/40 backdrop-blur-sm overflow-hidden relative">
              {/* Subtle gradient glow */}
              <div className="absolute -top-20 -left-20 w-48 h-48 bg-gradient-to-br from-indigo-500/15 to-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative aspect-square rounded-xl overflow-hidden border border-lab-accent/30 bg-gradient-to-br from-lab-navy via-lab-blue/40 to-lab-navy flex items-center justify-center group">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-rose-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <Code2 className="size-16 text-lab-accent/60 group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-lab-navy via-lab-navy/80 to-transparent">
                  <span className="font-mono text-xs text-lab-accent font-bold">Founder & CEO</span>
                </div>
              </div>

              <div className="relative">
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-1">{SITE.authorName}</h3>
                <p className="text-lab-accent font-bold mb-4 flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {SITE.authorHandle}
                </p>
                <p className="text-lab-ice/80 leading-relaxed mb-6 font-medium">
                  Paras founded SoftwareLabs to give growing businesses the same engineering rigor, speed, and reliability that large tech companies take for granted. He leads product strategy, system architecture, and customer partnerships end-to-end.
                </p>
                <div className="flex gap-3">
                  {[
                    { icon: faGithub, href: SITE.socials.github, label: "GitHub", hover: "hover:text-white hover:border-white/40 hover:shadow-[0_0_15px_-3px_rgba(255,255,255,0.3)]" },
                    { icon: faLinkedin, href: SITE.socials.linkedin, label: "LinkedIn", hover: "hover:text-[#0A66C2] hover:border-[#0A66C2]/40 hover:shadow-[0_0_15px_-3px_rgba(10,102,194,0.4)]" },
                    { icon: faXTwitter, href: SITE.socials.twitter, label: "Twitter", hover: "hover:text-white hover:border-white/40 hover:shadow-[0_0_15px_-3px_rgba(255,255,255,0.3)]" },
                  ].map((social, i) => (
                    <a key={i} href={social.href} target="_blank" rel="noopener noreferrer"
                      aria-label={social.label}
                      className={`flex size-10 items-center justify-center rounded-lg border border-lab-accent/30 bg-lab-navy text-white hover:border-lab-accent hover:bg-lab-accent/10 hover:scale-110 transition-all ${social.hover}`}>
                      <FontAwesomeIcon icon={social.icon} className="size-4" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* ── 4. Core Values ── */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={container}
            className="mb-32"
          >
            <SectionPath label="values" />
            <h2 className="text-[clamp(2rem,5.2vw,3.75rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-white mb-12">
              <span className="block">Our Engineering</span>
              <span className="block bg-gradient-to-r from-cyan-300 via-indigo-300 to-rose-300 bg-clip-text text-transparent"
                style={{ filter: "drop-shadow(0 0 18px rgba(129,140,248,0.4))" }}>
                Manifesto
              </span>
            </h2>

            <motion.div variants={container} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {PRINCIPLES.slice(0, 6).map((principle, i) => {
                const LucideIcon = PRINCIPLE_ICONS[principle.name];
                const FaIcon = principle.icon;
                const gradients = [
                  "from-cyan-400 to-blue-500",
                  "from-emerald-400 to-teal-500",
                  "from-indigo-400 to-purple-500",
                  "from-rose-400 to-pink-500",
                  "from-amber-400 to-orange-500",
                  "from-fuchsia-400 to-purple-500",
                ];
                const gradient = gradients[i % gradients.length];

                return (
                  <motion.div
                    key={principle.name} variants={fadeInUp} custom={i}
                    className="group relative p-6 rounded-xl border border-lab-accent/20 bg-gradient-to-br from-lab-blue/20 via-lab-blue/10 to-lab-navy/40 hover:border-lab-accent/40 transition-all duration-300 overflow-hidden"
                  >
                    {/* Gradient top accent line */}
                    <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${gradient} opacity-60`} />
                    {/* Corner glow */}
                    <div className={`absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br ${gradient} opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity`} />

                    <div className="relative">
                      {LucideIcon ? (
                        <LucideIcon className={`w-8 h-8 mb-4 bg-gradient-to-br ${gradient} bg-clip-text`} />
                      ) : (
                        <FaIcon className="w-8 h-8 text-lab-accent mb-4 group-hover:scale-110 transition-transform duration-300" />
                      )}
                      {/* Fallback icon render */}
                      <div className={`absolute top-0 left-0 w-8 h-8 flex items-center justify-center`}>
                        {LucideIcon && <LucideIcon className="w-8 h-8 text-lab-accent group-hover:scale-110 transition-transform duration-300" />}
                      </div>

                      <h4 className="font-bold text-white mb-2 group-hover:text-lab-accent transition-colors">{principle.name}</h4>
                      <p className="text-sm text-lab-ice/70 leading-relaxed">{principle.text}</p>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* ── 5. Our Journey (Timeline) ── */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={container}
            className="mb-32"
          >
            <SectionPath label="journey" />
            <h2 className="text-[clamp(2rem,5.2vw,3.75rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-white mb-12">
              <span className="block">Our</span>
              <span className="block bg-gradient-to-r from-cyan-300 via-indigo-300 to-rose-300 bg-clip-text text-transparent"
                style={{ filter: "drop-shadow(0 0 18px rgba(129,140,248,0.4))" }}>
                Journey
              </span>
            </h2>

            <div className="relative">
              {/* Gradient connecting line */}
              <div className="hidden lg:block absolute top-8 left-0 right-0 h-px bg-gradient-to-r from-emerald-400/60 via-indigo-400/60 to-rose-400/60" />

              <motion.div variants={container} className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 relative">
                {MILESTONES.map((m, i) => {
                  const Icon = m.icon;
                  return (
                    <motion.div key={m.year} variants={fadeInUp} custom={i} className="group relative flex flex-col items-center text-center lg:items-start lg:text-left">
                      {/* Node with gradient border */}
                      <div className={`relative z-10 flex size-16 items-center justify-center rounded-full bg-gradient-to-br ${m.gradient} p-[2px] mb-4 lg:mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <div className="size-full rounded-full bg-lab-navy flex items-center justify-center">
                          <Icon className="size-6 text-white" />
                        </div>
                      </div>

                      <span className={`mb-2 inline-block rounded-full bg-gradient-to-r ${m.gradient} px-3 py-1 font-mono text-[10px] font-bold text-lab-navy shadow-lg`}>
                        {m.year}
                      </span>
                      <h4 className="text-base font-bold uppercase tracking-wide text-white mb-1.5 group-hover:text-lab-accent transition-colors">
                        {m.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-lab-ice/70 font-medium max-w-[280px]">
                        {m.desc}
                      </p>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </motion.div>

          {/* ── 6. How We Deliver (Process) ── */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={container}
            className="mb-32"
          >
            <SectionPath label="process" />
            <h2 className="text-[clamp(2rem,5.2vw,3.75rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-white mb-12">
              <span className="block">How We</span>
              <span className="block bg-gradient-to-r from-cyan-300 via-indigo-300 to-rose-300 bg-clip-text text-transparent"
                style={{ filter: "drop-shadow(0 0 18px rgba(129,140,248,0.4))" }}>
                Deliver
              </span>
            </h2>

            <motion.div variants={container} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {STEPS.map((step, i) => {
                const IconComponent = step.icon;
                const gradients = [
                  "from-cyan-400 to-blue-500",
                  "from-emerald-400 to-teal-500",
                  "from-indigo-400 to-purple-500",
                  "from-rose-400 to-pink-500",
                ];
                const gradient = gradients[i % gradients.length];

                return (
                  <motion.div key={step.n} variants={fadeInUp} custom={i} className="relative p-6 rounded-xl border border-lab-accent/20 bg-gradient-to-br from-lab-blue/20 via-lab-blue/10 to-lab-navy/40 hover:border-lab-accent/40 transition-all duration-300 group overflow-hidden">
                    {/* Gradient number */}
                    <div className={`absolute top-4 right-4 text-4xl font-bold bg-gradient-to-br ${gradient} bg-clip-text text-transparent opacity-40 group-hover:opacity-70 transition-opacity`}>
                      {step.n}
                    </div>
                    {/* Corner glow */}
                    <div className={`absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br ${gradient} opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity`} />

                    <div className="relative">
                      <IconComponent className="w-8 h-8 text-lab-accent mb-4 group-hover:scale-110 transition-transform" />
                      <h4 className="font-bold text-white mb-2 group-hover:text-lab-accent transition-colors">{step.title}</h4>
                      <p className="text-sm text-lab-ice/70 leading-relaxed mb-4">{step.text}</p>
                      <div className="pt-4 border-t border-lab-accent/20">
                        <span className="text-xs font-mono bg-gradient-to-r from-lab-accent to-cyan-400 bg-clip-text text-transparent font-bold">Output: {step.output}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* ── 7. Testimonials ── */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={container}
            className="mb-32"
          >
            <SectionPath label="testimonials" />
            <h2 className="text-[clamp(2rem,5.2vw,3.75rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-white mb-12">
              <span className="block">Trusted</span>
              <span className="block bg-gradient-to-r from-cyan-300 via-indigo-300 to-rose-300 bg-clip-text text-transparent"
                style={{ filter: "drop-shadow(0 0 18px rgba(129,140,248,0.4))" }}>
                By Teams
              </span>
            </h2>

            <motion.div variants={container} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t, i) => (
                <motion.div key={i} variants={fadeInUp} custom={i} className="relative p-8 rounded-2xl border border-lab-accent/20 bg-gradient-to-br from-lab-blue/20 via-lab-blue/10 to-lab-navy/40 backdrop-blur-sm hover:border-lab-accent/40 transition-all duration-300 group overflow-hidden">
                  {/* Gradient quote mark */}
                  <Quote className="absolute top-6 right-6 size-10 text-lab-accent/10 group-hover:text-lab-accent/20 transition-colors" />
                  <Quote className="size-8 bg-gradient-to-r from-cyan-400 to-rose-400 bg-clip-text mb-4" style={{ color: 'transparent' }} />

                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="size-3 text-amber-400 fill-amber-400 drop-shadow-[0_0_4px_rgba(251,191,36,0.5)]" />
                    ))}
                  </div>
                  <p className="text-lab-ice/85 leading-relaxed mb-6 italic text-sm font-medium relative z-10">"{t.quote}"</p>
                  <div className="relative z-10">
                    <div className="font-bold text-white text-sm">{t.author}</div>
                    <div className="text-xs text-lab-ice/60">{t.role}, {t.company}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* ── 8. CTA ── */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp} custom={0}
            className="relative p-10 sm:p-16 rounded-2xl border border-lab-accent/30 overflow-hidden text-center bg-gradient-to-br from-lab-blue/30 via-lab-navy to-lab-blue/30"
          >
            {/* Gradient orbs inside CTA */}
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
                Ready to Build Your{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-indigo-300 to-rose-300 bg-clip-text text-transparent"
                  style={{ filter: "drop-shadow(0 0 18px rgba(129,140,248,0.4))" }}>
                  Business Platform
                </span>
                ?
              </h2>
              <p className="text-lab-ice/80 mb-8 leading-relaxed font-medium">
                Talk to our team about your product, timeline, and budget. Let's ship it together.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <ButtonLink href="#contact" className="min-w-[180px]">
                  Talk to Our Team
                </ButtonLink>
                <ButtonLink href="#products" variant="secondary" className="min-w-[180px]">
                  Explore Products
                </ButtonLink>
              </div>
            </div>
          </motion.div>

        </Container>
      </main>

      <Footer />
    </>
  );
}