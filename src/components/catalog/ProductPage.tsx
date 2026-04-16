import GlassCard from "./GlassCard";
import CatalogBadge from "./CatalogBadge";
import PhotoPlaceholder from "./PhotoPlaceholder";
import { Leaf, Droplets, Sparkles } from "lucide-react";

interface Compound {
  name: string;
  description: string;
}

interface ProductPageProps {
  name: string;
  tagline: string;
  summary: string;
  category: string;
  type: string;
  compounds: Compound[];
  benefits: string[];
  content: string;
  dosage: string;
  experience?: string[];
  advantages?: string[];
  pageNumber: string;
}

const ProductPage = ({
  name, tagline, summary, category, type, compounds, benefits, content, dosage, experience, advantages, pageNumber
}: ProductPageProps) => {
  const Icon = type === "gotas" ? Droplets : type === "capsulas" ? Sparkles : Leaf;

  return (
    <section className="page-section relative overflow-hidden">
      <div className="absolute top-20 right-10 w-72 h-72 bg-sage/8 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-56 h-56 bg-sage/5 rounded-full blur-2xl" />

      <div className="relative z-10 w-full max-w-5xl mx-auto">
        {/* Page number */}
        <div className="flex justify-end mb-5">
          <span className="font-mono text-xs text-charcoal/20 tracking-widest">{pageNumber}</span>
        </div>

        {/* === ROW 1: Photo (dominant) + Info === */}
        <div className="grid grid-cols-12 gap-5 mb-5">
          {/* Photo — col-span-7 (golden ratio dominance) */}
          <div className="col-span-12 lg:col-span-7">
            <PhotoPlaceholder className="aspect-[1.618] rounded-2xl" />
          </div>

          {/* Info column — col-span-5 */}
          <div className="col-span-12 lg:col-span-5 flex flex-col gap-5">
            {/* Header card */}
            <GlassCard className="p-8 flex-1" variant="strong">
              <div className="flex items-center gap-2 mb-5">
                <CatalogBadge variant="outline">
                  <Icon className="w-3 h-3 mr-1.5" />
                  {category}
                </CatalogBadge>
                <CatalogBadge>// {type}</CatalogBadge>
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-light text-charcoal tracking-tight mb-3">
                {name}
              </h2>
              <p className="font-body text-sm text-charcoal/50 leading-relaxed">{tagline}</p>
            </GlassCard>

            {/* Summary card */}
            <GlassCard className="p-5" variant="subtle">
              <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-sage block mb-3">
                // resumen
              </span>
              <p className="font-body text-sm text-charcoal/60 leading-relaxed italic">
                {summary}
              </p>
            </GlassCard>

            {/* Content + Dosage */}
            <div className="grid grid-cols-2 gap-3">
              <GlassCard className="px-5 py-3" variant="strong">
                <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-charcoal/40 block mb-1">contenido</span>
                <span className="font-display text-sm font-medium text-charcoal">{content}</span>
              </GlassCard>
              <GlassCard className="px-5 py-3" variant="strong">
                <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-charcoal/40 block mb-1">dosificación</span>
                <span className="font-display text-sm font-medium text-charcoal">{dosage}</span>
              </GlassCard>
            </div>
          </div>
        </div>

        {/* === ROW 2: Benefits + Compounds (+Experience/Advantages) === */}
        <div className="grid grid-cols-12 gap-5">
          {/* Benefits — col-span-5 */}
          <div className="col-span-12 lg:col-span-5">
            <GlassCard className="p-8 h-full">
              <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-sage block mb-5">
                // beneficios
              </span>
              <div className="space-y-3">
                {benefits.map((b, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-1 h-1 rounded-full bg-sage mt-2 shrink-0" />
                    <p className="font-body text-sm text-charcoal/70 leading-relaxed">{b}</p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Compounds + extras — col-span-7 */}
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-5">
            <GlassCard className="p-8" variant="strong">
              <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-sage block mb-5">
                // compuestos bioactivos
              </span>
              <div className="space-y-3">
                {compounds.map((c, i) => (
                  <div key={i}>
                    <span className="font-display text-sm font-semibold text-charcoal">{c.name}</span>
                    <p className="font-body text-xs text-charcoal/50 mt-0.5 leading-relaxed">{c.description}</p>
                  </div>
                ))}
              </div>
            </GlassCard>

            {experience && experience.length > 0 && (
              <GlassCard className="p-5" variant="subtle">
                <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-charcoal/40 block mb-3">
                  // experiencia
                </span>
                <div className="space-y-2">
                  {experience.map((e, i) => (
                    <p key={i} className="font-body text-sm italic text-charcoal/50">"{e}"</p>
                  ))}
                </div>
              </GlassCard>
            )}

            {advantages && advantages.length > 0 && (
              <GlassCard className="p-5" variant="subtle">
                <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-sage/70 block mb-3">
                  // ventajas
                </span>
                <div className="flex flex-wrap gap-2">
                  {advantages.map((a, i) => (
                    <CatalogBadge key={i} variant="glass">{a}</CatalogBadge>
                  ))}
                </div>
              </GlassCard>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductPage;
