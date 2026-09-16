"use client";
import { useState, useEffect } from "react";
import { Shield, Phone, Menu, X } from "lucide-react";
import { COMPANY } from "@/lib/content";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { label: "Services", href: "#services" },
    { label: "Coverage", href: "#coverage" },
    { label: "Pricing", href: "#pricing" },
    { label: "About", href: "#about" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <>
      {/* Emergency strip */}
      <div className="bg-alarm text-white text-xs font-semibold text-center py-2 px-4 tracking-wide">
        Armed Response Emergency: <a href={`tel:${COMPANY.phone.replace(/\s/g,"")}`} className="underline underline-offset-2">{COMPANY.phone}</a>
        &nbsp;&nbsp;·&nbsp;&nbsp;
        Control Room: <a href={`tel:0800SENTINEL`} className="underline underline-offset-2">0800 SENTINEL</a>
      </div>

      {/* Main nav */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-void/95 backdrop-blur-md border-b border-border" : "bg-void"}`}>
        <div className="max-w-7xl mx-auto px-5 lg:px-8 flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5 group" aria-label="Sentinel Security Solutions home">
            <div className="w-8 h-8 rounded bg-alarm/15 border border-alarm/30 flex items-center justify-center transition-colors group-hover:bg-alarm/25">
              <Shield className="w-4 h-4 text-alarm" />
            </div>
            <div>
              <span className="font-black text-white text-sm tracking-tight leading-none block">SENTINEL</span>
              <span className="text-muted text-[10px] leading-none tracking-widest">SECURITY SOLUTIONS</span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {links.map(l => (
              <a key={l.href} href={l.href} className="px-3.5 py-2 text-sm text-white/60 hover:text-white transition-colors duration-150 rounded-lg hover:bg-white/5">{l.label}</a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a href={`tel:${COMPANY.phone.replace(/\s/g,"")}`} className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5" />
              {COMPANY.phone}
            </a>
            <a href="#contact" className="bg-alarm hover:bg-alarm-light text-white text-sm font-bold px-5 py-2.5 rounded-lg transition-all duration-200 hover:-translate-y-0.5">
              Free assessment
            </a>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-white/70 hover:text-white" aria-label="Toggle menu">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden bg-steel border-t border-border px-5 py-4 flex flex-col gap-1">
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2.5 text-sm text-white/70 hover:text-white transition-colors border-b border-border/50 last:border-0">{l.label}</a>
            ))}
            <a href="#contact" className="mt-3 bg-alarm text-white text-sm font-bold px-5 py-3 rounded-lg text-center">Get a free assessment</a>
          </div>
        )}
      </header>
    </>
  );
}
