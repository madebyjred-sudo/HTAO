import { cn } from "@/lib/utils";

interface CatalogBadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: "mono" | "glass" | "outline";
}

const CatalogBadge = ({ children, className, variant = "mono" }: CatalogBadgeProps) => {
  const base = "inline-flex items-center px-3 py-1 rounded-full text-xs font-mono tracking-wide";
  const variants = {
    mono: "bg-charcoal/5 text-charcoal/70",
    glass: "glass-subtle text-charcoal/80",
    outline: "border border-sage/40 text-sage",
  };
  return <span className={cn(base, variants[variant], className)}>{children}</span>;
};

export default CatalogBadge;
