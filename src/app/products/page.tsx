import { AnimatedSection } from "@/components/AnimatedSection";
import { ProductCard } from "@/components/ProductCard";

export default function ProductsPage() {
  const products = [
    {
      category: "Food Products",
      items: [
        { title: "Premium Namkeen", desc: "High-margin, authentic Indian snacks engineered for extended shelf life.", delay: 0, image: "/images/product-namkeen2.png" },
        { title: "Pure Besan (Gram Flour)", desc: "Ultra-fine, unadulterated milling. Zero variance across bulk supply orders.", delay: 0.1, image: "/images/product-besan.png" },
        { title: "Fresh Boondi", desc: "Precision-dropped, flash-fried pearls. Perfect for large-scale catering.", delay: 0.2, image: "/images/product-boondi2.png" },
        { title: "Specialty Snacks", desc: "Regional favorites packaged for maximum retail appeal and rapid turnover.", delay: 0.3, image: "/images/product-namkeen.png" },
      ]
    },
    {
      category: "Disposable Products",
      items: [
        { title: "Disposable Glasses", desc: "High-tensile, food-grade manufacturing. Leak-proof performance guaranteed.", delay: 0, image: "/images/cups.png" },
        { title: "Disposable Plates", desc: "Machine-pressed durability. Built to handle heavy catering demands.", delay: 0.1, image: "/images/disposable-plates.png" },
        { title: "Food Containers", desc: "Secure, temperature-resistant packaging solutions for food distributors.", delay: 0.2, image: "/images/food-container.png" },
        { title: "Cutlery Set", desc: "Hygienic, splinter-free disposable utensils. Safe for massive events.", delay: 0.3, image: "/images/paperWooden-cutlery.png" },
        { title: "Paper Bowls & Platters", desc: "Sturdy, eco-friendly paper solutions for diverse catering needs.", delay: 0.4, image: "/images/paper-bowls-plates.png" },
      ]
    }
  ];

  return (
    <div className="flex flex-col w-full pb-24">
      {/* Page Header */}
      <section className="bg-zinc-50 border-b border-border/50 pt-24 pb-16">
        <div className="container px-4 md:px-6">
          <AnimatedSection className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Our <span className="text-primary">Products</span></h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Explore our extensive range of high-quality food products and food-grade disposable solutions.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Product Categories */}
      <section className="pt-16 bg-white">
        <div className="container px-4 md:px-6">
          {products.map((category) => (
            <div key={category.category} className="mb-20">
              <AnimatedSection>
                <div className="flex items-center gap-4 mb-8">
                  <h2 className="text-3xl font-bold">{category.category}</h2>
                  <div className="h-px bg-border flex-1 ml-4 hidden sm:block"></div>
                </div>
              </AnimatedSection>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {category.items.map((item) => (
                  <ProductCard
                    key={item.title}
                    title={item.title}
                    description={item.desc}
                    imageSrc={item.image}
                    delay={item.delay}
                    variant={category.category === "Disposable Products" ? "slate" : "saffron"}
                    badgeText={category.category === "Disposable Products" ? "Premium Quality" : undefined}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Quick CTA */}
      <section className="py-20 bg-zinc-50 border-t border-border/50 text-center">
        <div className="container px-4">
            <AnimatedSection>
                <h3 className="text-2xl font-bold mb-4">Ready to place a bulk order?</h3>
                <p className="text-muted-foreground mb-8">Contact our sales team for pricing and distribution terms.</p>
                <a href="tel:+916386398889" className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground shadow hover:bg-primary/90 transition-colors">
                    Call +91 6386398889
                </a>
            </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
