import FloatingNav from "@/components/FloatingNav";
import CoverPage from "@/components/catalog/CoverPage";
import PhilosophyPage from "@/components/catalog/PhilosophyPage";
import SectionDivider from "@/components/catalog/SectionDivider";
import ProductCard from "@/components/catalog/ProductCard";
import BackCover from "@/components/catalog/BackCover";
import { products } from "@/data/products";

const mushroomProducts = [products.cordyceps, products.melena, products.magicMix];
const cbdProducts = [products.cbdDia, products.cbdNoche, products.cbdMolecularNoche, products.sativa, products.indica];

const Index = () => (
  <div className="bg-background">
    <FloatingNav />

    {/* Hero */}
    <CoverPage />

    {/* Filosofía */}
    <PhilosophyPage />

    {/* Sección Hongos */}
    <SectionDivider
      id="hongos"
      index="sección 01"
      title="Hongos Funcionales"
      subtitle="Cápsulas de hongos orgánicos con compuestos bioactivos para energía, claridad mental y defensas"
    />
    <section className="section-padding">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mushroomProducts.map((p, i) => (
          <ProductCard key={p.name} {...p} index={i} />
        ))}
      </div>
    </section>

    {/* Sección CBD */}
    <SectionDivider
      id="cbd"
      index="sección 02"
      title="CBD & Cannabinoides"
      subtitle="Gotas de CBD con extracción de melena de león para equilibrio, alivio y bienestar integral"
    />
    <section className="section-padding">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cbdProducts.map((p, i) => (
          <ProductCard key={p.name} {...p} index={i} />
        ))}
      </div>
    </section>

    {/* Footer */}
    <BackCover />
  </div>
);

export default Index;
