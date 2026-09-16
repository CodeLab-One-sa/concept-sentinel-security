import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { COMPANY } from "@/lib/content";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-void">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left — info */}
          <div>
            <p className="text-alarm text-sm font-semibold mb-3">Get in touch</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-5 text-balance">
              Let&apos;s secure your<br />property.
            </h2>
            <p className="text-white/55 leading-relaxed mb-10">
              Start with a free, no-obligation site assessment. One of our senior officers will visit your property, walk the perimeter, review your current setup, and recommend exactly what you need — and nothing more.
            </p>

            <div className="space-y-5">
              {[
                { icon: <Phone className="w-4 h-4 text-alarm" />, label: "Office line", value: COMPANY.phone, href: `tel:${COMPANY.phone.replace(/\s/g,"")}` },
                { icon: <MessageCircle className="w-4 h-4 text-alarm" />, label: "WhatsApp", value: "Message us on WhatsApp", href: COMPANY.whatsapp },
                { icon: <Mail className="w-4 h-4 text-alarm" />, label: "Email", value: COMPANY.email, href: `mailto:${COMPANY.email}` },
                { icon: <MapPin className="w-4 h-4 text-alarm" />, label: "Office", value: COMPANY.address, href: null },
                { icon: <Clock className="w-4 h-4 text-alarm" />, label: "Control room", value: COMPANY.hours, href: null },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-alarm/10 border border-alarm/20 flex items-center justify-center shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-muted mb-0.5">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-sm text-white/80 hover:text-white transition-colors">{item.value}</a>
                    ) : (
                      <p className="text-sm text-white/80">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className="bg-steel border border-border rounded-2xl p-7 lg:p-9">
            <h3 className="text-xl font-bold text-white mb-1">Request a free assessment</h3>
            <p className="text-white/45 text-sm mb-7">We will contact you within 2 hours during business hours.</p>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-muted mb-1.5">First name</label>
                  <input type="text" placeholder="Johan" className="w-full bg-void border border-border rounded-lg px-3.5 py-3 text-sm text-white placeholder-muted/50 focus:outline-none focus:border-alarm/40 transition-colors" />
                </div>
                <div>
                  <label className="block text-xs text-muted mb-1.5">Last name</label>
                  <input type="text" placeholder="Smit" className="w-full bg-void border border-border rounded-lg px-3.5 py-3 text-sm text-white placeholder-muted/50 focus:outline-none focus:border-alarm/40 transition-colors" />
                </div>
              </div>

              <div>
                <label className="block text-xs text-muted mb-1.5">Phone number</label>
                <input type="tel" placeholder="082 000 0000" className="w-full bg-void border border-border rounded-lg px-3.5 py-3 text-sm text-white placeholder-muted/50 focus:outline-none focus:border-alarm/40 transition-colors" />
              </div>

              <div>
                <label className="block text-xs text-muted mb-1.5">Property address</label>
                <input type="text" placeholder="12 Oak Ave, Bedfordview" className="w-full bg-void border border-border rounded-lg px-3.5 py-3 text-sm text-white placeholder-muted/50 focus:outline-none focus:border-alarm/40 transition-colors" />
              </div>

              <div>
                <label className="block text-xs text-muted mb-1.5">Property type</label>
                <select className="w-full bg-void border border-border rounded-lg px-3.5 py-3 text-sm text-white/70 focus:outline-none focus:border-alarm/40 transition-colors appearance-none">
                  <option value="">Select type...</option>
                  <option>Residential home</option>
                  <option>Residential estate / complex</option>
                  <option>Commercial premises</option>
                  <option>Industrial / warehouse</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-muted mb-1.5">Tell us more (optional)</label>
                <textarea rows={3} placeholder="Current alarm system, existing provider, specific concerns..." className="w-full bg-void border border-border rounded-lg px-3.5 py-3 text-sm text-white placeholder-muted/50 focus:outline-none focus:border-alarm/40 transition-colors resize-none" />
              </div>

              <a
                href={COMPANY.whatsapp}
                className="w-full flex items-center justify-center gap-2 bg-alarm hover:bg-alarm-light text-white font-bold text-sm py-4 rounded-lg transition-all duration-200 hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4" />
                Send via WhatsApp
              </a>

              <p className="text-xs text-muted/60 text-center">
                Or call us directly on {COMPANY.phone} — 24 hours, 7 days a week.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
