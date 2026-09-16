"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/lib/content";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a },
    })),
  };

  return (
    <section id="faq" className="py-24 bg-steel">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          <div className="lg:col-span-2">
            <p className="text-alarm text-sm font-semibold mb-3">Common questions</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-5 text-balance">
              Things people ask before signing up.
            </h2>
            <p className="text-white/50 leading-relaxed text-sm">
              If your question is not here, call us on <a href="tel:0112345600" className="text-alarm hover:text-alarm-light transition-colors">011 234 5600</a> or send us a WhatsApp — we respond within the hour.
            </p>
          </div>

          <div className="lg:col-span-3 space-y-2">
            {FAQS.map((faq, i) => (
              <div key={i} className="bg-void border border-border rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-white/[0.02] transition-colors"
                  aria-expanded={open === i}
                >
                  <span className="text-sm font-semibold text-white">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-muted shrink-0 transition-transform duration-200 ${open === i ? "rotate-180" : ""}`} />
                </button>
                {open === i && (
                  <div className="px-6 pb-5 text-sm text-white/55 leading-relaxed border-t border-border/50 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
