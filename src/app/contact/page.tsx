"use client";

import { AnimatedSection } from "@/components/AnimatedSection";
import { Phone, MapPin, Mail, Send } from "lucide-react";

export default function ContactPage() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;
    const message = formData.get("message") as string;

    const whatsappNumber = "917388511350";
    const text = `*New Business Inquiry - Shri Krishna Industries*%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Phone:* ${encodeURIComponent(phone)}%0A*Message:* ${encodeURIComponent(message)}`;
    
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, "_blank");
  };

  return (
    <div className="flex flex-col w-full pb-24">
      {/* Page Header */}
      <section className="bg-zinc-50 border-b border-border/50 pt-24 pb-16">
        <div className="container px-4 md:px-6">
          <AnimatedSection className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Contact <span className="text-primary">Us</span></h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Have a question about our products or want to discuss a bulk supply order? We&apos;d love to hear from you.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Contact Information */}
            <AnimatedSection>
              <h2 className="text-3xl font-bold mb-8">Get in Touch</h2>
              
              <div className="space-y-8 mb-12">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Phone Numbers</h3>
                    <p className="text-muted-foreground mb-3">Available Mon-Sat, 9AM to 6PM</p>
                    <div className="flex flex-col gap-3">
                      <a href="tel:+916386398889" className="text-xl font-bold text-primary hover:text-primary/80 transition-colors flex items-center gap-2">
                        +91 6386398889
                        <span className="text-[10px] bg-primary/10 px-2 py-0.5 rounded text-primary uppercase tracking-wider">Primary</span>
                      </a>
                      <a href="tel:+917800227027" className="text-xl font-bold text-foreground hover:text-primary transition-colors">
                        +91 7800227027
                      </a>
                      <a href="tel:+917388511350" className="text-xl font-bold text-foreground hover:text-primary transition-colors">
                        +91 7388511350
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Email Address</h3>
                    <p className="text-muted-foreground mb-2">For business inquiries</p>
                    <a href="mailto:ashutoshgpt30873@gmail.com" className="font-bold text-foreground hover:text-primary transition-colors">
                      ashutoshgpt30873@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Manufacturing Unit Address</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      E-22, Industrial Area,<br />
                      G.C. Jainpur, Road No. 5,<br />
                      Block C-01 to C-17,<br />
                      Kanpur Dehat, Uttar Pradesh, India
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp Button */}
              <a 
                href="https://wa.me/916386398889?text=Hello%20Shri%20Krishna%20Industries,%20I%20would%20like%20to%20inquire%20about..." 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-4 rounded-xl font-bold text-lg shadow-sm transition-colors w-full sm:w-auto"
              >
                Chat on WhatsApp
              </a>
            </AnimatedSection>

            {/* Contact Form */}
            <AnimatedSection delay={0.2} className="bg-zinc-50 p-8 rounded-3xl border border-border/50 shadow-sm">
              <h3 className="text-2xl font-bold mb-6">Send us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-foreground">Full Name</label>
                  <input 
                    name="name"
                    id="name" 
                    required 
                    className="w-full px-4 py-3 rounded-xl border border-border/50 bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                    placeholder="Your Name"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-foreground">Phone Number</label>
                  <input 
                    name="phone"
                    id="phone" 
                    required 
                    className="w-full px-4 py-3 rounded-xl border border-border/50 bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all font-medium"
                    placeholder="+91 Formatted Number"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
                  <textarea 
                    name="message"
                    id="message" 
                    rows={5} 
                    required 
                    className="w-full px-4 py-3 rounded-xl border border-border/50 bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none font-medium"
                    placeholder="Tell us about your requirements..."
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-4 rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Submit Inquiry
                </button>
              </form>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-12 bg-white">
        <div className="container px-4 md:px-6">
          <AnimatedSection className="rounded-3xl overflow-hidden shadow-sm border border-border/50 h-[400px] relative">
            <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3575.4528189689436!2d79.99537817540203!3d26.3346374775458!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399db146462e72f5%3A0x7cf43a896e9f73e7!2s8XMX%2BV54%2C%20Jalalpur%20Nagin%2C%20Uttar%20Pradesh%20209311!5e0!3m2!1sen!2sin!4v1710672000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 grayscale hover:grayscale-0 transition-all duration-500"
                title="Shri Krishna Industries Location"
            ></iframe>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
