import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Factory, ShieldCheck, Truck } from "lucide-react";
import { AnimatedSection } from "@/components/AnimatedSection";
import { ProductCard } from "@/components/ProductCard";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden bg-white">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
         {/* Main Background Image with Premium Treatment */}
        <div className="absolute inset-0 z-10 overflow-hidden">
            <Image
              src="/images/hero-bg.png"
              alt="Shri Krishna Industries Manufacturing Plant"
              fill
              priority
              sizes="100vw"
              className="object-cover transition-transform duration-[20s] animate-subtle-zoom"
              style={{
                opacity: 0.45,
                scale: 1.10
              }}
            />
            {/* Optimized Gradient Overlay - Richer depth on the left, clear view on the right */}
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/70 to-transparent z-20" />
        </div>

          {/* Subtle Industrial Pattern */}
          <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] z-20" />
        </div>

        <div className="container px-4 md:px-6 relative z-30">
          <div className="max-w-4xl pt-20 md:pt-32">
            <AnimatedSection>
            <div className="inline-flex items-center rounded-full border border-border bg-zinc-50/50 px-4 py-1.5 text-xs font-semibold text-zinc-400 backdrop-blur-sm mb-6">
              <span className="flex h-1.5 w-1.5 rounded-full bg-zinc-300 mr-2.5"></span>
              Manufacturing Excellence Since Inception
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8">
              <span className="block text-foreground drop-shadow-sm">Engineered for</span>
              <span className="block text-primary drop-shadow-md">Taste.</span>
              <span className="block text-zinc-500">Built for Scale.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed font-medium">
              Shri Krishna Industries is the manufacturing powerhouse behind premium Namkeen, Besan, Boondi, and food-grade disposables.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 pt-6">
              <Link href="/products" className="inline-flex h-14 items-center justify-center rounded-2xl bg-primary px-10 text-base font-bold text-primary-foreground shadow-xl shadow-primary/30 transition-all hover:bg-primary/90 hover:scale-105 active:scale-95">
                Explore Our Range
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link href="/contact" className="inline-flex h-14 items-center justify-center rounded-2xl border border-border bg-white px-10 text-base font-bold text-foreground shadow-sm transition-all hover:bg-zinc-50 hover:border-zinc-300">
                Partner With Us
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-20 hidden md:block">
          <div className="w-1 h-12 rounded-full bg-gradient-to-b from-primary to-transparent" />
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-24 bg-white">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Welcome to <span className="text-primary">Shri Krishna Industries</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Based in the industrial hub of Kanpur Dehat, UP, we are a leading manufacturing entity specializing in premium Indian snacks like Namkeen and Boondi, top-grade Besan (Gram Flour), and high-quality food-grade disposable products.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Under the visionary leadership of Ashutosh Gupta and Himanshu Gupta, we have grown to become a trusted name for retailers and distributors who demand nothing but the absolute best in taste, hygiene, and reliability.
              </p>
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  <div className="w-12 h-12 rounded-full border-2 border-white bg-orange-100 flex items-center justify-center text-orange-700 font-bold font-serif shadow-sm">
                    AG
                  </div>
                  <div className="w-12 h-12 rounded-full border-2 border-white bg-green-100 flex items-center justify-center text-green-700 font-bold font-serif shadow-sm">
                    HG
                  </div>
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">Ashutosh Gupta & Himanshu Gupta</p>
                  <p className="text-xs text-muted-foreground">Founders & Owners</p>
                </div>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.2} className="relative">
              <div className="aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 z-10 mix-blend-multiply" />
                <Image
                  src="/images/factory-intro.png"
                  alt="Modern Manufacturing Facility"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-accent/20 rounded-full blur-2xl -z-10" />
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl -z-10" />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-zinc-50 border-y border-border/50">
        <div className="container px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">High-Volume Manufacturing Output</h2>
            <p className="text-muted-foreground text-lg font-medium">
              We operate advanced production lines capable of satisfying the immense demands of regional distributors and large-scale catering operations.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <ProductCard 
              imageSrc="/images/product-namkeen2.png"
              title="Namkeen"
              variant="saffron"
              specs={[
                { label: "Shelf Life", value: "6 Months" },
                { label: "Packing", value: "200g - 1kg" }
              ]}
              description="Proprietary spice blends locking in authentic Indian flavours. Manufactured in heavily-monitored automated fryers for zero-variant consistency across metric tons."
              delay={0.1}
            />
            <ProductCard 
              imageSrc="/images/product-besan.png"
              title="Besan (Gram Flour)"
              variant="green"
              specs={[
                { label: "Purity", value: "100% Chana" },
                { label: "Grade", value: "Industrial Ultra-Fine" }
              ]}
              description="Ultra-fine premium chana dal milling. Processed through advanced sorting machines to guarantee zero adulteration and superior binding properties for culinary use."
              delay={0.2}
            />
            <ProductCard 
              imageSrc="/images/product-boondi2.png"
              title="Boondi"
              variant="saffron"
              specs={[
                { label: "Texture", value: "Premium Crunch" },
                { label: "Units", value: "Bulk 5kg+" }
              ]}
              description="Precision-dropped grammatical flour pearls. Flash-fried for maximum crunch and structural integrity, specifically engineered for extended shelf life."
              delay={0.3}
            />
            <ProductCard 
              imageSrc="/images/disposable-plates.png"
              title="Disposable Products"
              variant="slate"
              specs={[
                { label: "Material", value: "Food-Grade PP" },
                { label: "Heat", value: "Up to 100°C" }
              ]}
              description="High-tensile, food-grade disposable glasses and plates. Machine-pressed for durability, ensuring leak-proof performance for massive catering applications."
              delay={0.4}
            />
          </div>
          
          <div className="mt-12 text-center">
            <Link href="/products" className="inline-flex items-center text-primary font-semibold hover:text-primary/80 transition-colors">
              View Full Production Catalog
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Industrial Process Timeline */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-20">
            <div className="max-w-2xl">
              <div className="inline-flex items-center rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-secondary bg-secondary/10 border border-secondary/20 mb-6 font-mono">
                Source to Scale
              </div>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-zinc-900 mb-6">
                Manufacturing <span className="text-zinc-400">Excellence.</span>
              </h2>
              <p className="text-zinc-500 text-lg font-medium leading-relaxed">
                Our facilities in the UPSIDA Industrial Area utilize precision engineering to transform premium raw materials into market-ready products at immense scale.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connecting Lines (Desktop) */}
            <div className="hidden md:block absolute top-[45px] left-[15%] right-[15%] h-px bg-zinc-100 border-t border-dashed border-zinc-300 -z-10" />

            <AnimatedSection delay={0.1} className="relative">
              <div className="w-24 h-24 rounded-3xl bg-secondary/5 border border-secondary/20 flex items-center justify-center mb-8 shadow-sm group hover:bg-secondary transition-colors duration-500">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-white font-black group-hover:bg-white group-hover:text-secondary transition-colors">01</div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-zinc-900">Premium Sourcing</h3>
              <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                We strictly audit all raw materials, from high-protein chana dal to unadulterated spice blends, ensuring 100% purity before processing begins.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.2} className="relative">
              <div className="w-24 h-24 rounded-3xl bg-zinc-100 border border-zinc-200 flex items-center justify-center mb-8 shadow-sm group hover:bg-zinc-900 transition-colors duration-500">
                <div className="w-12 h-12 rounded-xl bg-zinc-900 flex items-center justify-center text-white font-black group-hover:bg-white group-hover:text-zinc-900 transition-colors">02</div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-zinc-900">Precision Processing</h3>
              <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                Our heavy-duty industrial grinders and automated fryers utilize proprietary heat-control technology to maintain consistent texture and taste.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.3} className="relative">
              <div className="w-24 h-24 rounded-3xl bg-primary/5 border border-primary/20 flex items-center justify-center mb-8 shadow-sm group hover:bg-primary transition-colors duration-500">
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-white font-black group-hover:bg-white group-hover:text-primary transition-colors">03</div>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-zinc-900">High-Speed Tonnage</h3>
              <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                Our rapid packaging lines and logistics hub allow for the daily output of multiple metric tons, serving massive distributor networks instantly.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Quality & Compliance Section */}
      <section className="py-20 bg-zinc-50 border-y border-zinc-200/50">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-center text-center md:text-left">
            <div className="lg:col-span-1">
              <h3 className="text-xl font-black uppercase tracking-tight text-zinc-900 mb-2">Industrial<br />Compliance</h3>
              <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">Global Standards · Local Purity</p>
            </div>
            
            <div className="flex items-center justify-center md:justify-start gap-4 p-6 bg-white rounded-2xl border border-zinc-200 shadow-sm group hover:border-secondary/30 transition-all duration-300">
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-black text-xs shrink-0">GSTIN</div>
              <div>
                <h4 className="font-bold text-sm text-zinc-900">GST Registration</h4>
                <p className="text-[10px] text-zinc-500 font-medium leading-relaxed">Official Government Registration<br />No: 09AIBPG2752L1Z7</p>
              </div>
            </div>
            
            <div className="flex items-center justify-center md:justify-start gap-4 p-6 bg-white rounded-2xl border border-zinc-200 shadow-sm group hover:border-emerald-500/30 transition-all duration-300">
              <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 font-black text-xs shrink-0">FSSAI</div>
              <div>
                <h4 className="font-bold text-sm text-zinc-900">Food Safety Certified</h4>
                <p className="text-[10px] text-zinc-500 font-medium leading-relaxed">Licensed Safety Protocols<br />Lic. No: 12724046000111</p>
              </div>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-4 p-6 bg-white rounded-2xl border border-zinc-200 shadow-sm group hover:border-primary/30 transition-all duration-300">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-black text-xs shrink-0">QA</div>
              <div>
                <h4 className="font-bold text-sm text-zinc-900">Rigorous Testing</h4>
                <p className="text-[10px] text-zinc-500 font-medium leading-relaxed">Daily Batch Quality Control<br />Internal Lab Standards</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container px-4 md:px-6 relative z-10">
          <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">The Distributor Advantage</h2>
            <p className="text-muted-foreground text-lg font-medium">
              We don&apos;t just sell products; we engineer profitable, high-volume supply chains for our distribution partners.
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Factory, title: "Massive Capacity", desc: "Automated production lines built to reliably fulfill massive bulk orders." },
              { icon: ShieldCheck, title: "Zero Variance", desc: "Strict QC checkpoints guarantee identical quality in every single batch." },
              { icon: Truck, title: "Logistics Mastery", desc: "Optimized packaging and loading for secure, rapid nationwide transit." },
              { icon: CheckCircle2, title: "High-Margin Potential", desc: "Direct-from-factory pricing structures designed to maximize your profitability." },
            ].map((feature, i) => (
              <AnimatedSection key={i} delay={i * 0.1} className="bg-zinc-50 p-8 rounded-3xl border border-border/50 text-center hover:border-primary/30 transition-all duration-300 group hover:shadow-xl hover:shadow-zinc-200/50">
                <div className="w-16 h-16 mx-auto bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm shadow-primary/10">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Scaling Section CTA */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay" />
        <div className="container px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-10">
            <AnimatedSection>
              <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6">
                Scale Your Business.<br />
                <span className="opacity-80">Partner with Power.</span>
              </h2>
              <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto leading-relaxed font-medium mb-10">
                Secure a reliable, high-volume supply chain. Hook into our manufacturing dominance and dominate your regional market.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <a href="tel:+916386398889" className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-5 rounded-2xl bg-white text-primary font-bold shadow-2xl shadow-black/20 hover:bg-zinc-50 transition-all hover:scale-105 active:scale-95 text-xl">
                  Call +91 6386398889
                </a>
                <Link href="/contact" className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-5 rounded-2xl border-2 border-white/30 text-white font-bold hover:bg-white/10 transition-all hover:scale-105 active:scale-95 text-xl">
                  Become a Distributor
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}
