import GlassCard from "./GlassCard";
import CatalogBadge from "./CatalogBadge";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

const PhilosophyPage = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="filosofia" className="py-24 md:py-32 px-6 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/3 w-[400px] h-[400px] bg-sage/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-1/4 w-[300px] h-[300px] bg-sage/8 rounded-full blur-3xl" />

      <div
        ref={ref}
        className={cn(
          "relative z-10 w-full max-w-2xl mx-auto text-center opacity-0 translate-y-8 transition-all duration-1000 ease-out",
          isVisible && "opacity-100 translate-y-0"
        )}
      >
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-sage block mb-3">// filosofía</span>

        <h2 className="font-display text-5xl md:text-7xl font-light text-charcoal tracking-tight mb-8">
          Nuestra
          <br />
          <span className="text-sage">Filosofía</span>
        </h2>

        <GlassCard className="p-8 md:p-13 text-left" variant="strong">
          <p className="font-body text-base md:text-lg text-charcoal/70 leading-relaxed mb-5">
            Creemos en el poder de la naturaleza para restaurar el equilibrio del cuerpo y la mente.
            Cada producto de Healthy Tao está formulado con ingredientes <strong className="text-charcoal font-medium">100% naturales, orgánicos y sin aditivos</strong>.
          </p>
          <p className="font-body text-base md:text-lg text-charcoal/70 leading-relaxed mb-8">
            Combinamos la sabiduría ancestral de los hongos funcionales con la ciencia moderna del CBD,
            utilizando extracción de melena de león para crear fórmulas que realmente funcionan.
          </p>

          <div className="flex flex-wrap gap-2">
            <CatalogBadge variant="glass">// orgánico</CatalogBadge>
            <CatalogBadge variant="glass">// sin aditivos</CatalogBadge>
            <CatalogBadge variant="glass">// vegano</CatalogBadge>
            <CatalogBadge variant="glass">// sin efectos secundarios</CatalogBadge>
          </div>
        </GlassCard>

        <div className="mt-13 grid grid-cols-3 gap-5">
          <GlassCard className="p-5 text-center">
            <span className="font-display text-3xl font-light text-sage block mb-1">8</span>
            <span className="font-mono text-[9px] tracking-widest uppercase text-charcoal/40 px-0 py-[18px]">productos</span>
          </GlassCard>
          <GlassCard className="p-5 text-center">
            <span className="font-display text-3xl font-light text-sage block mb-1">100%</span>
            <span className="font-mono text-[9px] tracking-widest uppercase text-charcoal/40 px-0 py-[18px]">natural</span>
          </GlassCard>
          <GlassCard className="p-5 text-center">
            <span className="font-display text-3xl font-light text-sage block mb-1">0</span>
            <span className="font-mono text-[9px] tracking-widest uppercase text-charcoal/40 px-0 py-[18px]">aditivos</span>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};

export default PhilosophyPage;
