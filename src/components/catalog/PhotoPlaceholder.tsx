import { cn } from "@/lib/utils";
import { Camera } from "lucide-react";

interface PhotoPlaceholderProps {
  className?: string;
  label?: string;
}

const PhotoPlaceholder = ({ className, label = "Foto del producto" }: PhotoPlaceholderProps) => (
  <div className={cn(
    "glass rounded-2xl flex flex-col items-center justify-center gap-3 w-full h-full min-h-[200px]",
    className
  )}>
    <Camera className="w-10 h-10 text-charcoal/15" strokeWidth={1.2} />
    <span className="font-mono text-[10px] tracking-widest uppercase text-charcoal/25">{label}</span>
  </div>
);

export default PhotoPlaceholder;
