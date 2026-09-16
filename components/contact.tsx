import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import AnimateIn from "./animate-in";
import { COMPANY } from "@/lib/content";

export default function Contact() {
  return (
    <section id="contact" className="py-28 bg-void">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-start">

          <AnimateIn from="left">
            <p className="text-alarm text-sm font-semibold mb-3">Get in touch</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-5 text-balance leading-tight">
              Let&apos;s secure<br />your property.
            </h2>
            <p className="text-white/50 leading-relaxed mb-10 text-[15px]">
              Start with a free, no-obligation site assessment. One of our senior officers will visit your property, walk the perimeter, review your current setup, and recommend exactly what you need. Nothing more.
            </p>

            <div className="space-y-5">
              {[
                { icon: <Phone className="w-4 h-4 text-alarm" />,          label: "Office line",    value: COMPANY.phone,   href: `tel:${COMPANY.phone.replace(/\s/g, "")}` },
                { icon: <MessageCircle className="w-4 h-4 text-alarm" />,  label: "WhatsApp",      value: "Message us on WhatsApp",  href: COMPANY.whatsapp },
                { icon: <Mail className="w-4 h-4 text-alarm" />,           label: "Email",         value: COMPANY.email,   href: `mailto:${COMPANY.email}` },
                { icon: <MapPin className="w-4 h-4 text-alarm" />,         label: "Office",        value: COMPANY.address, href: null },
                { icon: <Clock className="w-4 h-4 text-alarm" />,          label: "Control room",  value: COMPANY.hours,   href: null },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-alarm/10 border border-alarm/20 flex items-center justify-center shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-[11px] text-muted mb-0.5">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="text-[14px] text-white/75 hover:text-white transition-colors">
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-[14px] text-white/75">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </AnimateIn>

          <AnimateIn>
            <div className="bg-steel border border-white/[0.08] rounded-2xl p-7 lg:p-9 shadow-[0_24px_64px_rgba(0,0,0,0.4)]">
              <h3 className="text-[19px] font-bold text-white mb-1">Request a free assessment</h3>
              <p className="text-white/40 text-[13px] mb-7">We will contact you within 2 hours during business hours.</p>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: "First name", placeholder: "Johan" },
                    { label: "Last name",  placeholder: "Smit" },
                  ].map(f => (
                    <div key={f.label}>
                      <label className="block text-[11px] text-muted mb-1.5">{f.label}</label>
                      <input type="text" placeholder={f.placeholder} className="w-full bg-void border border-white/[0.08] focus:border-alarm/30 rounded-xl px-3.5 py-3 text-[13px] text-white placeholder-muted/40 focus:outline-none transition-colors" />
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-[11px] text-muted mb-1.5">Phone number</label>
                  <input type="tel" placeholder="082 000 0000" className="w-full bg-void border border-white/[0.08] focus:border-alarm/30 rounded-xl px-3.5 py-3 text-[13px] text-white placeholder-muted/40 focus:outline-none transition-colors" />
                </div>

                <div>
                  <label className="block text-[11px] text-muted mb-1.5">Property address</label>
                  <input type="text" placeholder="12 Oak Ave, Bedfordview" className="w-full bg-void border border-white/[0.08] focus:border-alarm/30 rounded-xl px-3.5 py-3 text-[13px] text-white placeholder-muted/40 focus:outline-none transition-colors" />
                </div>

                <div>
                  <label className="block text-[11px] text-muted mb-1.5">Property type</label>
                  <select className="w-full bg-void border border-white/[0.08] focus:border-alarm/30 rounded-xl px-3.5 py-3 text-[13px] text-white/65 focus:outline-none transition-colors appearance-none">
                    <option value="">Select type...</option>
                    <option>Residential home</option>
                    <option>Residential estate / complex</option>
                    <option>Commercial premises</option>
                    <option>Industrial / warehouse</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] text-muted mb-1.5">Tell us more (optional)</label>
                  <textarea rows={3} placeholder="Current alarm system, existing provider, specific concerns..." className="w-full bg-void border border-white/[0.08] focus:border-alarm/30 rounded-xl px-3.5 py-3 text-[13px] text-white placeholder-muted/40 focus:outline-none transition-colors resize-none" />
                </div>

                <a
                  href={COMPANY.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2.5 bg-alarm hover:bg-alarm-light text-white font-bold text-[14px] py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5 shadow-[0_4px_20px_rgba(190,30,30,0.3)]"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send via WhatsApp
                </a>

                <p className="text-[11px] text-muted/50 text-center">
                  Or call us on {COMPANY.phone}. 24 hours, 7 days a week.
                </p>
              </div>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
