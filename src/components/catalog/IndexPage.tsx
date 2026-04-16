import GlassCard from "./GlassCard";

const sections = [
  {
    category: "Hongos Funcionales",
    items: [
      { name: "Cordyceps", page: "05" },
      { name: "Melena de León", page: "06" },
      { name: "Magic MIX", page: "07" },
    ],
  },
  {
    category: "CBD & Cannabinoides",
    items: [
      { name: "Gotas CBD 1.5% — Día", page: "09" },
      { name: "Gotas CBD Plus 1.5% — Noche", page: "10" },
      { name: "CBD Plus Molecular — Noche", page: "11" },
      { name: "Plus Sativa Molecular — Activación", page: "12" },
      { name: "Plus Indica Molecular — Relajación", page: "13" },
    ],
  },
];

const IndexPage = () => (
  <section className="page-section relative overflow-hidden">
    <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-sage/8 rounded-full blur-3xl" />

    <div className="relative z-10 w-full max-w-2xl">
      <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-sage block mb-3">// página 03</span>
      <h2 className="font-display text-5xl md:text-6xl font-light text-charcoal tracking-tight mb-13">Índice</h2>

      <div className="space-y-10">
        {sections.map((section) => (
          <GlassCard key={section.category} className="p-8" variant="strong">
            <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-sage block mb-5">
              // {section.category.toLowerCase()}
            </span>
            <div className="space-y-4">
              {section.items.map((item) => (
                <div key={item.name} className="flex items-baseline justify-between group">
                  <span className="font-display text-lg font-light text-charcoal group-hover:text-sage transition-colors">
                    {item.name}
                  </span>
                  <div className="flex-1 mx-4 border-b border-dotted border-charcoal/10" />
                  <span className="font-mono text-sm text-charcoal/30">{item.page}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  </section>
);

export default IndexPage;
