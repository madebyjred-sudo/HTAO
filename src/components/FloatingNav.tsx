import { Home, Leaf, TreePine, Droplets } from "lucide-react";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

const sections = [
  { id: "hero", icon: Home, label: "Inicio" },
  { id: "filosofia", icon: Leaf, label: "Filosofía" },
  { id: "hongos", icon: TreePine, label: "Hongos" },
  { id: "cbd", icon: Droplets, label: "CBD" },
];

const FloatingNav = () => {
  const activeId = useScrollSpy(sections.map((s) => s.id));
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.5);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={cn(
        "fixed bottom-6 left-1/2 -translate-x-1/2 z-50 glass-strong rounded-full px-2 py-2 flex items-center gap-1 transition-all duration-500",
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 pointer-events-none"
      )}
    >
      {sections.map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          onClick={() => scrollTo(id)}
          className={cn(
            "relative flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono tracking-wide transition-all duration-300",
            activeId === id
              ? "bg-sage/20 text-charcoal"
              : "text-charcoal/40 hover:text-charcoal/70 hover:bg-charcoal/5"
          )}
        >
          <Icon className={cn("w-4 h-4 transition-transform duration-300", activeId === id && "scale-110")} strokeWidth={1.5} />
          <span className="hidden sm:inline">{label}</span>
          {activeId === id && (
            <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-sage animate-pulse" />
          )}
        </button>
      ))}
    </nav>
  );
};

export default FloatingNav;
