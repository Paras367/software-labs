"use client";

import { Container, SectionHeading } from "@/components/ui";
import { STACK } from "@/lib/content";
import { 
  siNextdotjs, siReact, siTypescript, siTailwindcss, 
  siNodedotjs, siPython, siDocker, siGithub, siVercel, 
  siSupabase, siPostgresql, siStripe, siRedis, siPrisma, 
  siFramer, siCloudflare 
} from "simple-icons";
import { Code2, ArrowUpRight } from "lucide-react";

/* ───────────────────────── Business Descriptions ───────────────────────── */
/* Maps tech names to short, client-facing benefits */

const TECH_DETAILS: Record<string, string> = {
  "Next.js": "Blazing fast performance & SEO",
  "React": "Dynamic, interactive user interfaces",
  "TypeScript": "Type-safe, error-free codebase",
  "Tailwind CSS": "Rapid, consistent UI development",
  "Node.js": "Scalable server-side logic",
  "Python": "Powerful AI & data processing",
  "PostgreSQL": "Relational data integrity",
  "Supabase": "Real-time backend & authentication",
  "Stripe": "Secure, global payment processing",
  "Vercel": "Global edge deployment & speed",
  "Docker": "Consistent, containerized environments",
  "GitHub": "Version control & collaboration",
  "Redis": "High-speed caching & sessions",
  "Prisma": "Modern, type-safe database ORM",
  "Framer Motion": "Smooth, premium animations",
  "Cloudflare": "Enterprise-grade security & CDN",
  "OpenAI": "Intelligent automation & features",
};

/* ───────────────────────── Brand Icon Resolver ───────────────────────── */

const BrandIcon = ({ name, className }: { name: string; className?: string }) => {
  const n = name.toLowerCase();
  const brands: Record<string, any> = {
    next: siNextdotjs, react: siReact, type: siTypescript, tailwind: siTailwindcss,
    node: siNodedotjs, python: siPython, docker: siDocker, github: siGithub,
    vercel: siVercel, supabase: siSupabase, postgres: siPostgresql, sql: siPostgresql,
    stripe: siStripe, redis: siRedis, prisma: siPrisma, framer: siFramer, cloudflare: siCloudflare,
  };

  const brandKey = Object.keys(brands).find(key => n.includes(key));
  const icon = brandKey ? brands[brandKey] : null;

  if (!icon) return <Code2 className={className} />;

  if (typeof icon === "function") {
    const Icon = icon;
    return <Icon className={className} />;
  }

  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d={icon.path} />
    </svg>
  );
};

/* ───────────────────────── Main Component ───────────────────────── */

export function Stack() {
  return (
    <section id="developers" className="relative bg-lab-navy py-24 sm:py-32 overflow-hidden">
      {/* Subtle ambient background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-lab-accent/5 blur-[120px] pointer-events-none" />

      <Container className="relative z-10">
        <SectionHeading 
          path="stack" 
          lines={["Our tech is", "our toolbox."]} 
          className="mb-12"
        >
          We use battle-tested, modern technologies to build fast, scalable, and secure products.
        </SectionHeading>

        {/* Clean, Responsive Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {STACK.map((tech, i) => {
            const description = TECH_DETAILS[tech.name] || "Modern development standard";
            
            return (
              <div
                key={tech.name}
                data-reveal
                style={{ ["--d" as string]: `${i * 30}ms` }}
                className="group relative flex flex-col rounded-xl border border-white/5 bg-lab-blue/10 p-5 backdrop-blur-sm transition-all duration-300 hover:border-lab-accent/30 hover:bg-lab-blue/20 hover:-translate-y-1 hover:shadow-xl hover:shadow-lab-accent/5"
              >
                {/* Header: Icon + Name */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-lab-accent/20 to-purple-500/10 border border-lab-accent/20 text-lab-accent transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-lab-accent/20">
                    <BrandIcon name={tech.name} className="size-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-bold text-white group-hover:text-lab-accent transition-colors">
                      {tech.name}
                    </h3>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-lab-ice/40">
                      {tech.kind}
                    </p>
                  </div>
                </div>

                {/* Business Description */}
                <p className="text-xs text-lab-ice/60 leading-relaxed mt-auto pt-2 border-t border-white/5">
                  {description}
                </p>

                {/* Subtle Hover Arrow */}
                <div className="absolute top-5 right-5 opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                  <ArrowUpRight className="size-4 text-lab-accent/60" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Trust Badge */}
        <div className="mt-16 flex justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-lab-blue/20 border border-lab-accent/20 backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-lab-accent animate-pulse" />
            <span className="text-xs font-medium text-lab-ice/70">
              Production-ready stack used across all projects
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}