import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "strong" | "subtle";
}

const GlassCard = ({ children, className, variant = "default" }: GlassCardProps) => {
  const variantClass = variant === "strong" ? "glass-strong" : variant === "subtle" ? "glass-subtle" : "glass";
  return (
    <div className={cn(variantClass, "rounded-2xl", className)}>
      {children}
    </div>
  );
};

export default GlassCard;
