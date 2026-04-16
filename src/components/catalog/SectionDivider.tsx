import GlassCard from "./GlassCard";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { cn } from "@/lib/utils";

interface SectionDividerProps {
  title: string;
  subtitle: string;
  index: string;
  id?: string;
}

const SectionDivider = ({ title, subtitle, index, id }: SectionDividerProps) => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id={id} className="py-24 md:py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-sage/20 via-transparent to-sage/10" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-sage/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-sage/8 rounded-full blur-2xl" />

      <div
        ref={ref}
        className={cn(
          "relative z-10 text-center max-w-2xl mx-auto opacity-0 translate-y-8 transition-all duration-1000 ease-out",
          isVisible && "opacity-100 translate-y-0"
        )}
      >
        <span className="font-mono text-xs tracking-[0.3em] uppercase text-sage mb-6 block">{index}</span>
        <h2 className="font-display text-5xl md:text-7xl font-light text-charcoal tracking-tight mb-6">
          {title}
        </h2>
        <GlassCard className="px-8 py-4 inline-block">
          <p className="font-body text-sm text-charcoal/60 tracking-wide">{subtitle}</p>
        </GlassCard>
      </div>
    </section>
  );
};

export default SectionDivider;
