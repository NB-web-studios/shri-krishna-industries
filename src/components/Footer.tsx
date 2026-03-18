"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";

export function Footer() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <footer className="bg-[#1a1c20] text-zinc-400 border-t border-white/5 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-12">
          {/* Company Info */}
          <div className="space-y-6">
            <Link href="/" className="inline-block group">
              <div className="relative h-20 w-56 bg-white p-4 rounded-2xl shadow-xl transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-primary/30 border-b-2 border-primary/5 group-hover:border-primary">
                <Image
                  src="/images/ski-logo.png"
                  alt="Shri Krishna Industries Logo"
                  fill
                  className="object-contain"
                />
              </div>
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-xs font-medium">
              A manufacturing powerhouse delivering premium Namkeen, Besan, and sustainable disposables with industrial-scale precision.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a 
                href="https://wa.me/917800227027" 
                target="_blank" 
                rel="noreferrer"
                className="w-12 h-12 rounded-xl bg-[#25D366]/10 flex items-center justify-center text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all border border-[#25D366]/20 shadow-lg shadow-[#25D366]/5 group"
                title="Chat on WhatsApp"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16" className="transition-transform group-hover:scale-110">
                  <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-bold text-white mb-6 text-sm uppercase tracking-wider">Navigation</h3>
            <ul className="space-y-3">
              {[
                { name: "Home", href: "/" },
                { name: "About Us", href: "/about" },
                { name: "Products Catalog", href: "/products" },
                { name: "Packaging Excellence", href: "/packaging" },
                { name: "Contact Us", href: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-zinc-400 hover:text-primary transition-colors flex items-center group">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary/40 mr-3 group-hover:scale-125 transition-transform" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h3 className="font-bold text-white mb-6 text-sm uppercase tracking-wider">Industrial Range</h3>
            <ul className="space-y-3">
              {[
                "Namkeen Varieties",
                "Premium Besan",
                "Fresh Boondi",
                "Disposable Glasses",
                "Disposable Plates",
                "Food-grade Packaging",
              ].map((product) => (
                <li key={product} className="text-sm text-zinc-500 flex items-center">
                  <span className="w-1 h-1 rounded-full bg-zinc-700 mr-3" />
                  {product}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-bold text-white mb-6 text-sm uppercase tracking-wider">Global HQ</h3>
            <ul className="space-y-5">
              <li className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/10 text-primary">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-sm text-zinc-400 leading-relaxed font-medium">
                  E-22, Industrial Area,<br />
                  G.C. Jainpur, Road No. 5, Block C-01 to C-17,<br />
                  Kanpur Dehat, Uttar Pradesh, India
                </span>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/10 text-primary">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="flex flex-col gap-2">
                  <a href="tel:+916386398889" className="text-sm text-zinc-400 hover:text-white transition-colors font-semibold">
                    +91 6386398889
                  </a>
                  <a href="tel:+917800227027" className="text-sm text-zinc-400 hover:text-white transition-colors font-semibold">
                    +91 7800227027
                  </a>
                  <a href="tel:+917388511350" className="text-sm text-zinc-400 hover:text-white transition-colors font-semibold">
                    +91 7388511350
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/10 text-primary">
                  <Mail className="w-4 h-4" />
                </div>
                <a href="mailto:ashutoshgpt30873@gmail.com" className="text-sm text-zinc-400 hover:text-white transition-colors font-medium">
                  ashutoshgpt30873@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] uppercase tracking-widest text-zinc-600 font-black">
            © {mounted ? new Date().getFullYear() : 2026} Shri Krishna Industries · Scale · Taste · Trust
          </p>
          <div className="flex items-center gap-8 text-[10px] uppercase tracking-widest text-zinc-500 font-bold">
            <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms</Link>
            <Link href="#" className="hover:text-primary transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
