import GlassCard from "./GlassCard";
import CatalogBadge from "./CatalogBadge";

const BackCover = () => (
  <footer id="footer" className="py-24 md:py-32 px-6 relative overflow-hidden">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-sage/10 rounded-full blur-3xl" />

    <div className="relative z-10 text-center max-w-xl mx-auto">
      <h2 className="font-display text-5xl md:text-7xl font-light text-charcoal tracking-tight mb-4">
        Healthy <span className="text-sage">Tao</span>
      </h2>

      <GlassCard className="px-8 py-6 mt-10 inline-block" variant="strong">
        <p className="font-body text-sm text-charcoal/50 leading-relaxed mb-4">
          Productos 100% naturales, orgánicos y sin aditivos.
          <br />
          Hechos para quienes buscan bienestar real.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <CatalogBadge variant="glass">// orgánico</CatalogBadge>
          <CatalogBadge variant="glass">// sin aditivos</CatalogBadge>
          <CatalogBadge variant="glass">// vegano</CatalogBadge>
        </div>
      </GlassCard>

      <div className="mt-16 space-y-2">
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-charcoal/25 block">
          www.healthytao.com
        </span>
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-charcoal/20 block">
          @healthytao
        </span>
      </div>

      <div className="mt-12 flex items-center justify-center gap-6">
        <div className="w-12 h-px bg-sage/30" />
        <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-charcoal/20">balance · naturaleza · bienestar</span>
        <div className="w-12 h-px bg-sage/30" />
      </div>
    </div>
  </footer>
);

export default BackCover;
