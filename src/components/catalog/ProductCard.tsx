import { useState } from "react";
import { Droplets, Sparkles, ChevronDown, Beaker, Heart, Star, Zap, ShoppingBag } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import GlassCard from "./GlassCard";
import CatalogBadge from "./CatalogBadge";
import PhotoPlaceholder from "./PhotoPlaceholder";
import { cn } from "@/lib/utils";
import { useScrollReveal } from "@/hooks/useScrollReveal";

interface Compound {
  name: string;
  description: string;
}

interface ProductCardProps {
  image?: string;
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
  index: number;
}

interface CollapsibleSectionProps {
  label: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

const CollapsibleSection = ({ label, icon, children, defaultOpen = false }: CollapsibleSectionProps) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <CollapsibleTrigger className="w-full flex items-center justify-between py-3 group cursor-pointer">
        <div className="flex items-center gap-2">
          {icon}
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-charcoal/50 group-hover:text-charcoal/80 transition-colors duration-200">
            {label}
          </span>
        </div>
        <ChevronDown
          className={cn(
            "w-3.5 h-3.5 text-charcoal/30 transition-transform duration-300 ease-out",
            open && "rotate-180"
          )}
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
        <div className="pb-4">{children}</div>
      </CollapsibleContent>
    </Collapsible>
  );
};

const ProductCard = ({
  image, name, tagline, summary, category, type, compounds, benefits,
  content, dosage, experience, advantages, index
}: ProductCardProps) => {
  const TypeIcon = type === "gotas" ? Droplets : Sparkles;
  const { ref, isVisible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={cn(
        "opacity-0 translate-y-8 transition-all duration-700 ease-out",
        isVisible && "opacity-100 translate-y-0"
      )}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <GlassCard className="overflow-hidden group hover:shadow-xl transition-shadow duration-500" variant="strong">
        {/* Photo */}
        <div className="overflow-hidden">
          {image ? (
            <img
              src={image}
              alt={name}
              className="aspect-[1.618] w-full object-cover rounded-none rounded-t-2xl transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <PhotoPlaceholder className="aspect-[1.618] rounded-none rounded-t-2xl transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
          )}
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          {/* Badges */}
          <div className="flex items-center gap-2 mb-4">
            <CatalogBadge variant="outline">
              <TypeIcon className="w-3 h-3 mr-1.5" />
              {category}
            </CatalogBadge>
            <CatalogBadge>// {type}</CatalogBadge>
          </div>

          {/* Name & tagline */}
          <h3 className="font-display text-2xl md:text-3xl font-light text-charcoal tracking-tight mb-2 transition-colors duration-300 group-hover:text-sage">
            {name}
          </h3>
          <p className="font-body text-sm text-charcoal/50 leading-relaxed mb-4">{tagline}</p>

          {/* Summary — always visible */}
          <div className="glass-subtle rounded-xl px-4 py-3 mb-4 transition-all duration-300 hover:bg-white/20">
            <p className="font-body text-sm text-charcoal/60 leading-relaxed italic">{summary}</p>
          </div>

          {/* Content + Dosage badges */}
          <div className="flex flex-wrap gap-2 mb-4">
            <CatalogBadge variant="glass">📦 {content}</CatalogBadge>
            <CatalogBadge variant="glass">💧 {dosage}</CatalogBadge>
          </div>

          {/* Divider */}
          <div className="h-px bg-charcoal/5 mb-1" />

          {/* Collapsible sections */}
          <CollapsibleSection
            label="compuestos bioactivos"
            icon={<Beaker className="w-3.5 h-3.5 text-sage" strokeWidth={1.5} />}
          >
            <div className="space-y-2.5">
              {compounds.map((c, i) => (
                <div key={i} className="glass-subtle rounded-lg px-3 py-2 transition-all duration-200 hover:bg-white/25">
                  <span className="font-display text-xs font-semibold text-charcoal">{c.name}</span>
                  <p className="font-body text-[11px] text-charcoal/50 mt-0.5 leading-relaxed">{c.description}</p>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          <div className="h-px bg-charcoal/5" />

          <CollapsibleSection
            label="beneficios"
            icon={<Heart className="w-3.5 h-3.5 text-sage" strokeWidth={1.5} />}
          >
            <div className="space-y-2">
              {benefits.map((b, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <div className="w-1 h-1 rounded-full bg-sage mt-1.5 shrink-0" />
                  <p className="font-body text-sm text-charcoal/65 leading-relaxed">{b}</p>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          {experience && experience.length > 0 && (
            <>
              <div className="h-px bg-charcoal/5" />
              <CollapsibleSection
                label="experiencia"
                icon={<Star className="w-3.5 h-3.5 text-sage" strokeWidth={1.5} />}
              >
                <div className="space-y-2">
                  {experience.map((e, i) => (
                    <p key={i} className="font-body text-sm italic text-charcoal/50">"{e}"</p>
                  ))}
                </div>
              </CollapsibleSection>
            </>
          )}

          {advantages && advantages.length > 0 && (
            <>
              <div className="h-px bg-charcoal/5" />
              <CollapsibleSection
                label="ventajas"
                icon={<Zap className="w-3.5 h-3.5 text-sage" strokeWidth={1.5} />}
              >
                <div className="rounded-xl border border-sage/20 bg-gradient-to-br from-sage/5 via-transparent to-sage/10 p-4">
                  <div className="grid grid-cols-2 gap-3">
                    {advantages.map((a, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <Zap className="w-3 h-3 text-sage mt-0.5 shrink-0" strokeWidth={2} />
                        <span className="font-body text-xs text-charcoal/70 leading-relaxed">{a}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CollapsibleSection>
            </>
          )}

          {/* Botón Comprar */}
          <div className="pt-4">
            <a
              href={`https://wa.me/573205793877?text=${encodeURIComponent(`Hola, estoy interesado en *${name}* de HTAO. ¿Me pueden dar más información?`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 px-6 rounded-xl bg-sage text-white font-mono text-xs tracking-[0.15em] uppercase transition-all duration-300 hover:bg-sage/80 active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={1.5} />
              Comprar
            </a>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

export default ProductCard;
