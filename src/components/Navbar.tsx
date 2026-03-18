"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, PhoneCall } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Products", href: "/products" },
  { name: "Packaging", href: "/packaging" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-border/50 py-3"
          : "bg-white py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center group">
          <div className="relative h-14 w-44 bg-white rounded-xl p-2 transition-all duration-500 group-hover:scale-105 group-hover:shadow-2xl group-hover:shadow-primary/10 border border-zinc-100 shadow-sm">
            <Image
              src="/images/ski-logo.png"
              alt="Shri Krishna Industries Logo"
              fill
              priority
              sizes="144px"
              className="object-contain"
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-6">
          <a
            href="tel:+916386398889"
            className="flex items-center gap-2 text-sm font-bold text-foreground hover:text-primary transition-colors"
          >
            <PhoneCall className="w-4 h-4 text-primary" />
            <span>+91 6386398889</span>
          </a>
          <Link
            href="/contact"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-7 py-3 rounded-2xl text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-all"
          >
            Get in Touch
          </Link>
        </div>

        {/* Mobile menu and toggle area */}
        <div className="md:hidden flex items-center gap-3">
          <button
            className="text-foreground p-2 rounded-xl bg-zinc-50 border border-border/50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mounted && mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-border/50 overflow-hidden"
          >
            <div className="px-4 py-8 flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-xl font-bold text-foreground py-1 flex items-center justify-between group"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                  <div className="w-2 h-2 rounded-full bg-primary opacity-0 group-hover:opacity-100" />
                </Link>
              ))}
              <div className="mt-4 flex flex-col gap-4">
                <a
                  href="tel:+916386398889"
                  className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl bg-zinc-50 text-foreground font-bold border border-border/50"
                >
                  <PhoneCall className="w-5 h-5 text-primary" />
                  +91 6386398889
                </a>
                <Link
                  href="/contact"
                  className="flex justify-center w-full bg-primary text-primary-foreground py-4 rounded-2xl font-bold shadow-lg shadow-primary/20"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact Us Now
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
