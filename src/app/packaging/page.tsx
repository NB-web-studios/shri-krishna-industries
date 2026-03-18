import { AnimatedSection } from "@/components/AnimatedSection";
import Image from "next/image";
import { ShieldCheck, Zap, ThermometerSnowflake, PackageCheck, Layers, BadgeCheck } from "lucide-react";

export default function PackagingPage() {
  const packagingGallery: { src: string; alt: string; title: string }[] = [
    { src: "/images/beshan-package1.jpg", alt: "Premium Besan Packaging", title: "Gold Standard Besan" },
    { src: "/images/namkeen-package.jpg", alt: "Namkeen Bulk Pack", title: "Industrial Bulk Bags" },
    { src: "/images/Beshan-package.jpg", alt: "Standard Besan Bag", title: "Reliable Quality Packs" },
  ];

  const standards = [
    {
      icon: ShieldCheck,
      title: "Food-Grade Safety",
      description: "Our packaging materials are 100% food-safe, ensuring zero chemical migration and maintaining pure taste."
    },
    {
      icon: Zap,
      title: "Moisture Barrier",
      description: "Advanced multi-layer films protect against humidity, keeping Namkeen crispy and Besan clump-free."
    },
    {
      icon: ThermometerSnowflake,
      title: "Temperature Resilient",
      description: "Designed to withstand varying storage conditions while preserving the nutritional value and aroma."
    },
    {
      icon: PackageCheck,
      title: "Tamper Evident",
      description: "Industrial-grade sealing technology ensures that the product reaches you exactly as it left our plant."
    }
  ];

  return (
    <div className="flex flex-col w-full pb-24">
      {/* Hero Section */}
      <section className="relative bg-zinc-50 border-b border-border/50 pt-32 pb-20 overflow-hidden">
        {/* Subtle Decorative Element */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
        
        <div className="container relative z-10 px-4 text-center">
          <AnimatedSection>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-border text-primary text-xs md:text-sm font-bold mb-8 shadow-sm">
              <BadgeCheck className="w-4 h-4" />
              <span>Certified Quality Standards</span>
            </div>
            <h1 className="text-4xl md:text-7xl font-black text-zinc-900 mb-6 tracking-tight leading-[1.1]">
              Packaging <span className="text-primary italic">Excellence</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Precision engineering meets food safety. Discover how we preserve freshness and taste through advanced industrial packaging.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Standards Grid */}
      <section className="py-24 bg-white relative -mt-20 z-20">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {standards.map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.1} className="p-8 rounded-3xl bg-zinc-50 border border-border/50 hover:shadow-xl hover:shadow-primary/5 transition-all group">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Showcase */}
      <section className="py-24 bg-zinc-50 overflow-hidden">
        <div className="container px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-5xl font-black mb-8 leading-tight">
                Engineering the <br />
                <span className="text-primary">Perfect Preservation</span>
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  At Shri Krishna Industries, packaging is not just an afterthought—it&apos;s a critical component of our quality promise. We utilize state-of-the-art automated packaging lines that minimize human contact.
                </p>
                <p>
                  Our Besan bags are designed for heavy-duty industrial handling while our retail Namkeen packs feature high-gloss, high-barrier finishes that pop on the shelf and protect on the inside.
                </p>
              </div>
              
              <div className="mt-12 p-8 rounded-3xl bg-white border border-border/50 shadow-sm flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
                  <Layers className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Multi-Layer Protection</h4>
                  <p className="text-muted-foreground">Utilizing 3-layer laminated films for maximum barrier against aroma loss and oxygen entry.</p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2} className="relative">
                <Image 
                  src="/images/beshan-package1.jpg" 
                  alt="Besan Packaging Detail" 
                  fill 
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover" 
                />
                <Image 
                  src="/images/Beshan-package.jpg" 
                  alt="Bulk Packaging" 
                  fill 
                  sizes="(max-width: 768px) 192px, 192px"
                  className="object-cover" 
                />
              <div className="absolute -top-6 -right-6 bg-primary text-white p-8 rounded-3xl shadow-xl hidden lg:block">
                <span className="text-4xl font-black block">100%</span>
                <span className="text-xs uppercase tracking-widest font-bold">Hygiene Guaranteed</span>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Showcase Gallery */}
      <section className="py-24 bg-white">
        <div className="container px-4 md:px-6 text-center">
          <AnimatedSection className="mb-16">
            <h2 className="text-4xl font-black mb-4">Packaging Gallery</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">A visual overview of our diverse packaging solutions for both industrial and retail sectors.</p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {packagingGallery.map((image, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="group relative aspect-[4/5] rounded-[2rem] overflow-hidden border border-border/50 shadow-sm hover:shadow-2xl transition-all cursor-pointer">
                  <Image 
                    src={image.src} 
                    alt={image.alt} 
                    fill 
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                    <h4 className="text-white text-2xl font-black mb-2">{image.title}</h4>
                    <p className="text-zinc-300 text-sm mb-4">{image.alt}</p>
                    <div className="w-10 h-1 bg-primary rounded-full" />
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
