"use client";

import { useState } from "react";
import { Container, SectionHeading } from "@/components/ui";
import { STACK } from "@/lib/content";
import {
  ArrowUpRight,
  Code2,
  Zap,
  Shield,
  Globe,
  Layers,
  Database,
  Cpu,
  Cloud,
  Sparkles,
} from "lucide-react";
import {
  siNextdotjs,
  siReact,
  siTypescript,
  siTailwindcss,
  siNodedotjs,
  siPython,
  siDocker,
  siGithub,
  siVercel,
  siSupabase,
  siPostgresql,
  siStripe,
  siRedis,
  siPrisma,
  siFramer,
  siCloudflare,
} from "simple-icons";

/* ───────────────────────── OpenAI Custom Icon ───────────────────────── */

const OpenAIIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.2819 9.8211a5.5267 5.5267 0 0 0-.4736-4.5548 5.5934 5.5934 0 0 0-6.012-2.6837A5.5377 5.5377 0 0 0 11.6168.5a5.5934 5.5934 0 0 0-5.3364 3.8764 5.5377 5.5377 0 0 0-3.6987 2.6837 5.5934 5.5934 0 0 0 .687 6.3445 5.5377 5.5377 0 0 0 .4736 4.5548 5.5934 5.5934 0 0 0 6.012 2.6837A5.5377 5.5377 0 0 0 13.3832 23.5a5.5934 5.5934 0 0 0 5.3364-3.8764 5.5377 5.5377 0 0 0 3.6987-2.6837 5.5934 5.5934 0 0 0-.6877-7.1188ZM13.3832 21.7a3.7044 3.7044 0 0 1-2.3728-.8558l.1176-.0671 3.9401-2.2755a.9544.9544 0 0 0 .4736-.8212v-5.5577l1.6647.9622a.0864.0864 0 0 1 .0472.0671v4.6019a3.7097 3.7097 0 0 1-3.8704 3.9461ZM5.4186 18.3a3.701 3.701 0 0 1-3.7073-3.2457 3.656 3.656 0 0 1 .3726-2.2624l.1176.0707 3.9401 2.2755a.9544.9544 0 0 0 .9472 0l4.8137-2.7791v1.9244a.0864.0864 0 0 1-.0353.0707L7.8277 16.65A3.7044 3.7044 0 0 1 5.4186 18.3ZM4.3842 6.5a3.7044 3.7044 0 0 1 3.8704-3.9461 3.656 3.656 0 0 1 2.1305.687l-.1176.0671-3.9401 2.2755a.9544.9544 0 0 0-.4736.8212v5.5577l-1.6647-.9622a.0864.0864 0 0 1-.0472-.0671V6.5Zm13.5449 3.15-4.8137-2.7791V4.9465a.0864.0864 0 0 1 .0353-.0707l3.7401-2.1598a3.7044 3.7044 0 0 1 5.5524 3.1962 3.656 3.656 0 0 1-.3726 2.2624l-.1176-.0707-4.0231-2.3227Zm-7.1817 4.0677-2.0265-1.1702V10.207l2.0265-1.1702 2.0265 1.1702v2.3405l-2.0265 1.1702Zm9.8917 2.0362a3.7044 3.7044 0 0 1-1.8552 3.1998v-.1342l-.0001-4.5519a.9544.9544 0 0 0-.4736-.8212l-4.8137-2.7791 1.6647-.9622a.0864.0864 0 0 1 .0825 0l3.9401 2.2755a3.7044 3.7044 0 0 1 1.4547 3.7733ZM6.401 9.375l-1.6647.9622V8.4128a.0864.0864 0 0 1 .0353-.0707l3.9401-2.2755a3.7044 3.7044 0 0 1 3.7073 0l1.6647.9622-3.9401 2.2755a.9544.9544 0 0 0-.4736.8212v5.5577l-1.6647-.9622a.0864.0864 0 0 1-.0472-.0671V9.375Z" />
  </svg>
);

/* ───────────────────────── Brand Icon Resolver ───────────────────────── */

const BrandIcon = ({ name, className }: { name: string; className?: string }) => {
  const n = name.toLowerCase();

  const brands = [
    { match: () => n.includes("next"), icon: siNextdotjs },
    { match: () => n.includes("react"), icon: siReact },
    { match: () => n.includes("type"), icon: siTypescript },
    { match: () => n.includes("tailwind"), icon: siTailwindcss },
    { match: () => n.includes("node"), icon: siNodedotjs },
    { match: () => n.includes("python"), icon: siPython },
    { match: () => n.includes("docker"), icon: siDocker },
    { match: () => n.includes("github"), icon: siGithub },
    { match: () => n.includes("vercel"), icon: siVercel },
    { match: () => n.includes("supabase"), icon: siSupabase },
    { match: () => n.includes("postgres") || n.includes("sql"), icon: siPostgresql },
    { match: () => n.includes("stripe"), icon: siStripe },
    { match: () => n.includes("openai"), icon: OpenAIIcon },
    { match: () => n.includes("redis"), icon: siRedis },
    { match: () => n.includes("prisma"), icon: siPrisma },
    { match: () => n.includes("framer"), icon: siFramer },
    { match: () => n.includes("cloudflare"), icon: siCloudflare },
  ];

  const brand = brands.find((item) => item.match());
  if (!brand) return null;

  if (typeof brand.icon === "function") {
    const Icon = brand.icon;
    return <Icon className={className} />;
  }

  return (
    <svg className={className} role="img" aria-label={brand.icon.title} viewBox="0 0 24 24" fill="currentColor">
      <path d={brand.icon.path} />
    </svg>
  );
};

/* ───────────────────────── Category Color Map ───────────────────────── */

const CATEGORY_CONFIG: Record<string, {
  gradient: string;
  glow: string;
  icon: React.ComponentType<{ className?: string }>;
  tagline: string;
}> = {
  Frontend: {
    gradient: "from-cyan-400 to-blue-500",
    glow: "shadow-cyan-500/30",
    icon: Layers,
    tagline: "UI & Experience",
  },
  Backend: {
    gradient: "from-emerald-400 to-teal-500",
    glow: "shadow-emerald-500/30",
    icon: Database,
    tagline: "Logic & Data",
  },
  DevOps: {
    gradient: "from-purple-400 to-indigo-500",
    glow: "shadow-purple-500/30",
    icon: Cloud,
    tagline: "Deploy & Scale",
  },
  AI: {
    gradient: "from-rose-400 to-pink-500",
    glow: "shadow-rose-500/30",
    icon: Cpu,
    tagline: "Intelligence",
  },
};

const getCategoryConfig = (category: string) => CATEGORY_CONFIG[category] || CATEGORY_CONFIG.Frontend;

/* ───────────────────────── Tech Card Component ───────────────────────── */

function TechCard({ tech, index }: { tech: typeof STACK[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const config = getCategoryConfig(tech.category);
  const CategoryIcon = config.icon;

  return (
    <div
      data-reveal
      style={{ ["--d" as string]: `${index * 40}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
    >
      {/* Animated gradient border on hover */}
      <div className={`absolute -inset-[1px] rounded-xl bg-gradient-to-r ${config.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm`} />
      
      {/* Main card */}
      <div className="relative h-full rounded-xl border border-white/10 bg-lab-navy/80 backdrop-blur-sm overflow-hidden transition-all duration-500 group-hover:border-transparent group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-lab-accent/10">
        
        {/* Top accent line */}
        <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${config.gradient} opacity-60`} />
        
        {/* Background glow */}
        <div className={`absolute inset-0 bg-gradient-to-br ${config.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

        {/* Content */}
        <div className="relative p-5">
          {/* Header: Icon + Category Badge */}
          <div className="flex items-start justify-between mb-4">
            <div className={`flex size-12 items-center justify-center rounded-lg bg-gradient-to-br ${config.gradient} shadow-lg ${config.glow} transition-transform duration-300 group-hover:scale-110`}>
              <BrandIcon name={tech.name} className="size-6 text-white" />
            </div>
            <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full bg-gradient-to-r ${config.gradient} bg-opacity-10 border border-white/10`}>
              <CategoryIcon className="size-3 text-white" />
              <span className="text-[9px] font-bold uppercase tracking-wider text-white/90">{tech.category}</span>
            </div>
          </div>

          {/* Tech Name & Kind */}
          <h3 className="text-lg font-bold text-white mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/80 transition-all duration-300">
            {tech.name}
          </h3>
          <p className="text-xs text-white/50 font-mono uppercase tracking-wider mb-3">{tech.kind}</p>

          {/* Hover Reveal: Why we use it */}
          <div className={`overflow-hidden transition-all duration-500 ${isHovered ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0'}`}>
            <div className="pt-3 border-t border-white/10">
              <div className="flex items-start gap-2 mb-2">
                <Zap className="size-3 text-white/60 mt-0.5 shrink-0" />
                <p className="text-xs text-white/70 leading-relaxed">
                  {tech.category === "Frontend" && "Fast rendering, beautiful UIs, seamless user experience"}
                  {tech.category === "Backend" && "Robust APIs, secure data handling, scalable architecture"}
                  {tech.category === "DevOps" && "Automated deployments, monitoring, high availability"}
                  {tech.category === "AI" && "Smart automation, intelligent features, future-ready"}
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-white/50">
                <Shield className="size-3" />
                <span>Production-ready</span>
                <span className="mx-1">·</span>
                <Globe className="size-3" />
                <span>Industry standard</span>
              </div>
            </div>
          </div>

          {/* Bottom: Arrow indicator */}
          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0 -translate-x-2">
            <ArrowUpRight className={`size-4 bg-gradient-to-r ${config.gradient} bg-clip-text`} style={{ color: 'transparent', stroke: 'url(#gradient)' }} />
            <svg width="0" height="0">
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="currentColor" className={`text-${config.gradient.split(' ')[1].replace('to-', '')}`} />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>

        {/* Corner sparkle on hover */}
        <div className={`absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500`}>
          <Sparkles className={`size-3 bg-gradient-to-r ${config.gradient} bg-clip-text text-transparent`} />
        </div>
      </div>
    </div>
  );
}

/* ───────────────────────── Main Component ───────────────────────── */

export function Stack() {
  return (
    <section id="developers" className="relative bg-lab-navy py-24 sm:py-32 overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      
      <Container className="relative z-10">
        <SectionHeading 
          path="stack" 
          lines={["Our tech is", "our toolbox."]} 
          className="mb-6"
        >
          We use battle-tested, modern technologies to build fast, scalable, and secure products.
        </SectionHeading>

        {/* Category legend */}
        <div className="flex flex-wrap gap-3 mb-12">
          {Object.entries(CATEGORY_CONFIG).map(([category, config]) => {
            const CategoryIcon = config.icon;
            const count = STACK.filter((t) => t.category === category).length;
            return (
              <div key={category} className={`flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r ${config.gradient} bg-opacity-10 border border-white/10`}>
                <CategoryIcon className="size-3 text-white" />
                <span className="text-xs font-semibold text-white/90">{category}</span>
                <span className="text-[10px] text-white/50">({count})</span>
              </div>
            );
          })}
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {STACK.map((tech, i) => (
            <TechCard key={tech.name} tech={tech} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-sm text-white/50 mb-4">
            Every project is built with these proven technologies
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
            <Code2 className="size-4 text-white/60" />
            <span className="text-xs font-mono text-white/70">
              {STACK.length} technologies · Production-ready stack
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}