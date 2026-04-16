import GlassCard from "./GlassCard";
import CatalogBadge from "./CatalogBadge";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

const CoverPage = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="hero" className="min-h-screen w-full flex flex-col items-center justify-center px-6 py-16 relative overflow-hidden">
      {/* Parallax background image */}
      <div
        className="absolute inset-0 z-0"
        style={{ transform: `translateY(${scrollY * 0.35}px)` }}
      >
        <img
          src="https://images.unsplash.com/photo-1771607068090-48c00a2b35c9?q=80&w=2400&auto=format&fit=crop"
          alt="Healthy Tao background"
          className="w-full h-[130%] object-cover object-center select-none"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
      </div>

      {/* Decorative orbs */}
      <div
        className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-sage/15 rounded-full blur-3xl animate-float-slow"
        style={{ transform: `translate(${scrollY * -0.05}px, ${scrollY * -0.08}px)` }}
      />
      <div
        className="absolute bottom-1/4 right-1/3 w-[350px] h-[350px] bg-sage/10 rounded-full blur-3xl animate-float-delayed"
        style={{ transform: `translate(${scrollY * 0.03}px, ${scrollY * -0.06}px)` }}
      />

      <div
        className="relative z-10 text-center max-w-3xl animate-fade-in-up"
        style={{ opacity: Math.max(0, 1 - scrollY / 600), transform: `translateY(${scrollY * 0.15}px)` }}
      >
        <CatalogBadge variant="glass" className="mb-10 text-[10px] tracking-[0.4em]">
          // productos naturales
        </CatalogBadge>

        <h1 className="font-display text-7xl md:text-9xl font-light text-charcoal tracking-tight mb-2">
          Healthy
        </h1>
        <h1 className="font-display text-7xl md:text-9xl font-light text-sage tracking-tight mb-10">
          Tao
        </h1>

        <div className="mt-16 flex items-center justify-center gap-6">
          <div className="w-12 h-px bg-sage/40" />
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-charcoal/30">catálogo 2026</span>
          <div className="w-12 h-px bg-sage/40" />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce-gentle z-10">
        <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-charcoal/30">scroll</span>
        <ChevronDown className="w-4 h-4 text-charcoal/30" />
      </div>
    </section>
  );
};

export default CoverPage;
