import { AnimatedSection } from "@/components/AnimatedSection";
import { ShieldCheck, Target, HeartHandshake } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Page Header */}
      <section className="bg-zinc-50 border-b border-border/50 pt-24 pb-16">
        <div className="container px-4 md:px-6">
          <AnimatedSection className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">About <span className="text-primary">Us</span></h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Discover the story of Shri Krishna Industries, a legacy of quality, hygiene, and uncompromising dedication to manufacturing excellence.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Overview & Owners */}
      <section className="py-20 bg-white">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <h2 className="text-3xl font-bold mb-6">Our Journey</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-lg">
                <p>
                  Established in the prosperous industrial landscape of Kanpur Dehat, Uttar Pradesh, <strong>Shri Krishna Industries</strong> has set a formidable benchmark in the food manufacturing and disposable supply sector.
                </p>
                <p>
                  Specializing in culturally rich and wildly popular Indian snacks such as Namkeen and Boondi, alongside premium-milled Besan, our manufacturing process adheres to the strictest hygiene protocols.
                </p>
                <p>
                  In addition to our celebrated food segment, we are a leading supplier of food-grade disposable products, fulfilling the needs of massive catering events and daily retail operations smoothly.
                </p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.2} className="bg-zinc-50 p-8 rounded-3xl border border-border/50">
              <h3 className="text-2xl font-bold mb-8">Leadership</h3>
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-orange-100 flex items-center justify-center text-orange-700 font-bold text-xl shadow-sm">
                    AG
                  </div>
                  <div>
                    <h4 className="text-xl font-bold font-serif text-foreground">Ashutosh Gupta</h4>
                    <p className="text-primary font-medium text-sm">Founder & Owner</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center text-green-700 font-bold text-xl shadow-sm">
                    HG
                  </div>
                  <div>
                    <h4 className="text-xl font-bold font-serif text-foreground">Himanshu Gupta</h4>
                    <p className="text-primary font-medium text-sm">Founder & Owner</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-border/50">
                  <p className="text-sm text-muted-foreground italic">
                    &quot;Our mission is to nourish communities with authentic taste while ensuring unwavering trust through our hygienic production standards.&quot;
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-zinc-50 border-t border-border/50 text-center">
        <div className="container px-4 md:px-6">
          <AnimatedSection className="mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The fundamental pillars that guide our daily operations and long-term vision.
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { icon: ShieldCheck, title: "Uncompromising Quality", desc: "Never settling for less when it comes to raw materials and final output." },
              { icon: Target, title: "Customer Focus", desc: "Building long-lasting relationships with retailers and distributors." },
              { icon: HeartHandshake, title: "Integrity", desc: "Transparency in our manufacturing processes and business dealings." },
            ].map((value, i) => (
              <AnimatedSection key={i} delay={0.1 * i} className="p-6 bg-white rounded-2xl shadow-sm border border-border/50 hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold mb-2">{value.title}</h4>
                <p className="text-sm text-muted-foreground">{value.desc}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
