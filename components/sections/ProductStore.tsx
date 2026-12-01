"use client";

import { useState, useMemo, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faArrowRight, 
  faFileCode, 
  faLayerGroup,
  faExternalLinkAlt,
  faFilter,
  faSort,
  faSearch,
  faCode,
  faWandSparkles,  
  faBoxOpen,
  faRotateRight
} from "@fortawesome/free-solid-svg-icons";
import { Container, SectionHeading, ButtonLink } from "@/components/ui";
import { ProductPreview } from "@/components/ProductPreview";
import { 
  PRODUCTS, 
  FILTERS, 
  SORT_OPTIONS, 
  CATEGORY_LABEL,
  TECH_COLORS,
  type Product 
} from "@/lib/products";

/* ───────────────────────── Category Color Map ───────────────────────── */
/* Each category gets its own vibrant identity for visual variety */

const CATEGORY_COLORS: Record<string, {
  bg: string;
  text: string;
  border: string;
  glow: string;
  gradient: string;
  dot: string;
}> = {
  templates: {
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
    border: "border-emerald-500/30",
    glow: "shadow-emerald-500/20",
    gradient: "from-emerald-400 to-teal-500",
    dot: "bg-emerald-400",
  },
  saas: {
    bg: "bg-lab-accent/10",
    text: "text-lab-accent",
    border: "border-lab-accent/30",
    glow: "shadow-lab-accent/20",
    gradient: "from-lab-accent to-indigo-500",
    dot: "bg-lab-accent",
  },
  ai: {
    bg: "bg-purple-500/10",
    text: "text-purple-400",
    border: "border-purple-500/30",
    glow: "shadow-purple-500/20",
    gradient: "from-purple-400 to-fuchsia-500",
    dot: "bg-purple-400",
  },
  "dev-tools": {
    bg: "bg-cyan-500/10",
    text: "text-cyan-400",
    border: "border-cyan-500/30",
    glow: "shadow-cyan-500/20",
    gradient: "from-cyan-400 to-sky-500",
    dot: "bg-cyan-400",
  },
  "ui-kits": {
    bg: "bg-rose-500/10",
    text: "text-rose-400",
    border: "border-rose-500/30",
    glow: "shadow-rose-500/20",
    gradient: "from-rose-400 to-pink-500",
    dot: "bg-rose-400",
  },
};

/* Get the primary category color for a product */
const getProductColor = (product: Product) => {
  for (const cat of product.categories) {
    if (CATEGORY_COLORS[cat]) return CATEGORY_COLORS[cat];
  }
  return CATEGORY_COLORS.templates;
};

/* ───────────────────────── Animated Counter ───────────────────────── */

function AnimatedCounter({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);
  
  useEffect(() => {
    const start = display;
    const diff = value - start;
    if (diff === 0) return;
    
    const duration = 400;
    const startTime = performance.now();
    let raf: number;
    
    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(start + diff * eased));
      if (progress < 1) raf = requestAnimationFrame(animate);
    };
    
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  
  return <>{display}</>;
}

/* ───────────────────────── Main Component ───────────────────────── */

export function ProductStore() {
  const [activeFilter, setActiveFilter] = useState<"all" | string>("all");
  const [sortBy, setSortBy] = useState("newest");
  const [searchQuery, setSearchQuery] = useState("");

  // Filter and Sort Logic
  const filteredProducts = useMemo(() => {
    let result = PRODUCTS;

    if (activeFilter !== "all") {
      result = result.filter((p) => p.categories.includes(activeFilter as any));
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.techStack.some((t) => t.toLowerCase().includes(q))
      );
    }

    return [...result].sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "newest":
        default:
          return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
      }
    });
  }, [activeFilter, sortBy, searchQuery]);

  return (
    <section id="products" className="relative py-24 sm:py-32 bg-lab-navy overflow-hidden">
      {/* Subtle ambient glows for depth */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-rose-500/5 blur-[120px] rounded-full pointer-events-none" />
      
      <Container className="relative z-10">
        <SectionHeading
          path="products"
          lines={["Ready-To-Buy", "Source Code"]}
          tone="dark"
          className="mb-6"
        />
        <p className="max-w-2xl text-lg text-lab-ice/70 mb-12">
          Production-ready foundations. Skip the boilerplate and ship your next 
          project in days, not months.
        </p>

        {/* ───────────────────────── Controls Bar ───────────────────────── */}
        <div className="flex flex-col lg:flex-row gap-4 mb-10 items-stretch lg:items-center justify-between">
          
          {/* Search — with gradient focus ring */}
          <div className="relative w-full lg:w-80 group">
            <FontAwesomeIcon 
              icon={faSearch} 
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-lab-ice/40 size-4 transition-colors group-focus-within:text-lab-accent" 
            />
            <input
              type="text"
              placeholder="Search products, tech..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-lab-accent/20 bg-lab-blue/20 py-2.5 pl-10 pr-4 text-sm text-lab-ice placeholder-lab-ice/40 focus:border-lab-accent/50 focus:bg-lab-blue/30 focus:outline-none focus:ring-2 focus:ring-lab-accent/30 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-lab-ice/40 hover:text-lab-ice transition-colors"
                aria-label="Clear search"
              >
                <span className="text-xs">✕</span>
              </button>
            )}
          </div>

          {/* Filters — each with its own color identity */}
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const isActive = activeFilter === f.id;
              const color = f.id !== "all" ? CATEGORY_COLORS[f.id] : null;
              
              return (
                <button
                  key={f.id}
                  onClick={() => setActiveFilter(f.id)}
                  className={`relative px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-300 overflow-hidden ${
                    isActive
                      ? color
                        ? `bg-gradient-to-r ${color.gradient} text-lab-navy shadow-lg ${color.glow}`
                        : "bg-lab-accent text-lab-navy shadow-lg shadow-lab-accent/20"
                      : "bg-lab-blue/20 text-lab-ice/60 border border-lab-accent/20 hover:border-lab-accent/40 hover:text-lab-ice hover:bg-lab-blue/30"
                  }`}
                >
                  {color && isActive && (
                    <span className="absolute inset-0 bg-white/20 animate-pulse pointer-events-none" />
                  )}
                  <span className="relative flex items-center gap-1.5">
                    {color && isActive && <span className="size-1.5 rounded-full bg-lab-navy/60" />}
                    {f.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Sort — with icon */}
          <div className="relative min-w-[160px]">
            <FontAwesomeIcon 
              icon={faSort} 
              className="absolute left-3 top-1/2 -translate-y-1/2 text-lab-ice/40 size-3" 
            />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full appearance-none rounded-lg border border-lab-accent/20 bg-lab-blue/20 py-2.5 pl-9 pr-8 text-xs font-medium text-lab-ice focus:border-lab-accent/50 focus:outline-none focus:ring-2 focus:ring-lab-accent/30 transition-all cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id} className="bg-lab-navy">
                  {opt.label}
                </option>
              ))}
            </select>
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-lab-ice/40 pointer-events-none text-[10px]">▾</span>
          </div>
        </div>

        {/* ───────────────────────── Results Counter ───────────────────────── */}
        <div className="flex items-center gap-2 mb-6 text-xs font-mono text-lab-ice/50">
          <span className="size-1.5 rounded-full bg-lab-accent animate-pulse" />
          <span>
            Showing <span className="text-lab-accent font-bold"><AnimatedCounter value={filteredProducts.length} /></span> of{" "}
            <span className="text-lab-ice/70">{PRODUCTS.length}</span> projects
          </span>
          {searchQuery && (
            <span className="ml-2 px-2 py-0.5 rounded bg-lab-accent/10 text-lab-accent border border-lab-accent/20">
              searching: "{searchQuery}"
            </span>
          )}
        </div>

        {/* ───────────────────────── Product Grid ───────────────────────── */}
        {filteredProducts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((p: Product, idx) => {
              const color = getProductColor(p);
              return (
                <article 
                  key={p.id} 
                  className="group relative flex flex-col rounded-xl border border-lab-accent/15 bg-lab-blue/10 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2"
                  style={{ animationDelay: `${idx * 50}ms` }}
                >
                  {/* Category-colored top accent line */}
                  <div className={`absolute -top-px left-6 right-6 h-px bg-gradient-to-r ${color.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  {/* Preview Image + Badges */}
                  <ProductPreview product={p} />

                  {/* Content */}
                  <div className="flex flex-col flex-1 p-6">
                    {/* Header: Categories & Version */}
                    <div className="flex items-start justify-between mb-3">
                      <span className={`font-mono text-[10px] uppercase tracking-wider ${color.text}`}>
                        {p.categories.map((c) => CATEGORY_LABEL[c]).join(" · ")}
                      </span>
                      <span className="font-mono text-[10px] text-lab-ice/40">
                        v{p.version}
                      </span>
                    </div>

                    {/* Title & Tagline */}
                    <h3 className={`text-xl font-bold mb-1 transition-colors duration-300 ${
                      p.badges.includes("New") ? "text-emerald-300 group-hover:text-emerald-200" :
                      p.badges.includes("Featured") ? "text-lab-accent group-hover:text-white" :
                      "text-lab-ice group-hover:text-lab-accent"
                    }`}>
                      {p.name}
                    </h3>
                    <p className="text-sm text-lab-ice/60 mb-4 line-clamp-2">
                      {p.tagline}
                    </p>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {p.techStack.slice(0, 4).map((tech) => (
                        <span 
                          key={tech} 
                          className={`flex items-center gap-1.5 rounded-md bg-lab-navy/80 px-2 py-1 text-[10px] font-semibold border border-white/5 transition-all duration-300 group-hover:border-white/10 ${TECH_COLORS[tech] || "text-lab-ice/70"}`}
                        >
                          {tech}
                        </span>
                      ))}
                      {p.techStack.length > 4 && (
                        <span className="rounded-md bg-lab-navy/80 px-2 py-1 text-[10px] font-semibold text-lab-ice/50 border border-white/5">
                          +{p.techStack.length - 4}
                        </span>
                      )}
                    </div>

                    {/* Project Info Footer */}
                    <div className="mt-auto pt-4 border-t border-lab-accent/10 flex items-center justify-between text-xs text-lab-ice/50">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1" title="Total Pages">
                          <FontAwesomeIcon icon={faFileCode} className={`size-3 ${color.text}`} />
                          {p.projectInfo.pages}
                        </span>
                        <span className="flex items-center gap-1" title="Total Components">
                          <FontAwesomeIcon icon={faLayerGroup} className={`size-3 ${color.text}`} />
                          {p.projectInfo.components}
                        </span>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${
                        p.projectInfo.status === "Production Ready" 
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-[0_0_8px_rgba(16,185,129,0.2)]" 
                          : "bg-blue-500/10 text-blue-400 border-blue-500/30"
                      }`}>
                        {p.projectInfo.status}
                      </span>
                    </div>

                    {/* Action Buttons — Gradient primary + subtle secondary */}
                    <div className="mt-5 grid grid-cols-5 gap-2">
                      <a 
                        href={p.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`col-span-3 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r ${color.gradient} px-4 py-2.5 text-xs font-bold text-lab-navy transition-all duration-300 hover:shadow-lg ${color.glow} hover:scale-[1.02] active:scale-[0.98]`}
                      >
                        View Demo
                        <FontAwesomeIcon icon={faExternalLinkAlt} className="size-2.5" />
                      </a>
                      {p.links.repo && (
                        <a 
                          href={p.links.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="col-span-2 inline-flex items-center justify-center gap-1.5 rounded-lg bg-lab-navy/60 border border-lab-accent/20 px-3 py-2.5 text-xs font-semibold text-lab-ice/70 transition-all duration-300 hover:border-lab-accent/50 hover:bg-lab-accent/10 hover:text-lab-ice"
                          title="View Source Code"
                        >
                          <FontAwesomeIcon icon={faCode} className="size-2.5" />
                          Source
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* ───────────────────────── Empty State ───────────────────────── */
          <div className="py-20 text-center border border-dashed border-lab-accent/20 rounded-2xl bg-gradient-to-br from-lab-blue/10 via-lab-navy/50 to-lab-blue/10 relative overflow-hidden">
            {/* Decorative floating icons */}
            <div className="absolute inset-0 pointer-events-none">
              <FontAwesomeIcon icon={faBoxOpen} className="absolute top-1/4 left-1/4 size-16 text-lab-accent/5 animate-[float_6s_ease-in-out_infinite]" />
              <FontAwesomeIcon icon={faCode} className="absolute bottom-1/4 right-1/4 size-12 text-rose-400/5 animate-[float_8s_ease-in-out_infinite_1s]" />
              <FontAwesomeIcon icon={faWandSparkles} className="absolute top-1/3 right-1/3 size-10 text-emerald-400/5 animate-[float_7s_ease-in-out_infinite_2s]" />
            </div>
            
            <div className="relative z-10">
              <div className="inline-flex size-16 items-center justify-center rounded-2xl bg-lab-accent/10 border border-lab-accent/20 mb-4">
                <FontAwesomeIcon icon={faSearch} className="size-6 text-lab-accent" />
              </div>
              <p className="text-lab-ice/70 text-lg mb-2 font-medium">No projects match your search</p>
              <p className="text-lab-ice/40 text-sm mb-6">Try adjusting your filters or search terms</p>
              <button 
                onClick={() => { setActiveFilter("all"); setSearchQuery(""); setSortBy("newest"); }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-lab-accent/10 border border-lab-accent/30 text-lab-accent text-sm font-semibold hover:bg-lab-accent/20 hover:border-lab-accent/50 transition-all duration-300"
              >
                <FontAwesomeIcon icon={faRotateRight} className="size-3" />
                Reset all filters
              </button>
            </div>
          </div>
        )}
      </Container>

      {/* Float animation keyframe */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
      `}</style>
    </section>
  );
}