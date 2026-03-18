import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { AnimatedSection } from "./AnimatedSection";

interface ProductCardProps {
  title: string;
  description: string;
  imageSrc: string;
  delay?: number;
  variant?: "saffron" | "green" | "slate";
  specs?: { label: string; value: string }[];
  badgeText?: string;
}

export function ProductCard({ 
  title, 
  description, 
  imageSrc, 
  delay = 0, 
  variant = "saffron",
  specs,
  badgeText
}: ProductCardProps) {
  const themes = {
    saffron: {
      border: "hover:border-primary/40",
      accent: "bg-primary",
      text: "text-primary",
      gradient: "from-primary/10 to-accent/10",
      pill: "bg-primary/10 text-primary border-primary/20"
    },
    green: {
      border: "hover:border-secondary/40",
      accent: "bg-secondary",
      text: "text-secondary",
      gradient: "from-secondary/10 to-emerald-100",
      pill: "bg-secondary/10 text-secondary border-secondary/20"
    },
    slate: {
      border: "hover:border-zinc-400",
      accent: "bg-zinc-800",
      text: "text-zinc-800",
      gradient: "from-zinc-200 to-zinc-100",
      pill: "bg-zinc-100 text-zinc-600 border-zinc-200"
    }
  };

  const theme = themes[variant];

  return (
    <AnimatedSection delay={delay} className={`group relative overflow-hidden rounded-2xl bg-card border border-border/50 shadow-sm transition-all hover:shadow-md ${theme.border}`}>
      <div className="aspect-[4/3] w-full overflow-hidden bg-muted relative">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={title}
            width={600}
            height={450}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className={`flex h-full w-full items-center justify-center bg-gradient-to-tr ${theme.gradient} ${theme.text} font-bold`}>
            Image Placeholder
          </div>
        )}
        
        {/* Category Badge */}
        <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border backdrop-blur-sm ${theme.pill} z-20`}>
          {badgeText || (variant === 'green' ? 'Purity Grade' : variant === 'slate' ? 'Industrial' : 'Premium Taste')}
        </div>
      </div>
      
      <div className="p-6 relative">
        <h3 className={`text-xl font-bold tracking-tight text-foreground mb-2 group-hover:${theme.text} transition-colors`}>
          {title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-6">
          {description}
        </p>

        {specs && (
          <div className="grid grid-cols-2 gap-3 mb-6 pt-4 border-t border-border/50">
            {specs.map((spec) => (
              <div key={spec.label}>
                <div className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold">{spec.label}</div>
                <div className="text-xs font-bold text-zinc-700">{spec.value}</div>
              </div>
            ))}
          </div>
        )}
        
        <div className={`flex items-center text-sm font-bold ${theme.text} cursor-pointer hover:opacity-80 transition-opacity`}>
          Technical Data Sheet
          <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
      
      {/* Decorative top border */}
      <div className={`absolute top-0 left-0 w-full h-1 ${theme.accent} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
    </AnimatedSection>
  );
}
