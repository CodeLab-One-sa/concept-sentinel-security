import Image from "next/image";
import { Shield, Camera, Users, Zap, Search, UserCheck } from "lucide-react";
import AnimateIn from "./animate-in";
import { SERVICES } from "@/lib/content";

const ICONS: Record<string, React.ReactNode> = {
  shield:      <Shield className="w-5 h-5" />,
  camera:      <Camera className="w-5 h-5" />,
  users:       <Users className="w-5 h-5" />,
  zap:         <Zap className="w-5 h-5" />,
  search:      <Search className="w-5 h-5" />,
  "user-check": <UserCheck className="w-5 h-5" />,
};

export default function Services() {
  return (
    <section id="services" className="py-28 bg-void">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Section header */}
        <AnimateIn className="mb-16">
          <p className="text-alarm text-sm font-semibold mb-3">What we do</p>
          <div className="flex flex-col lg:flex-row lg:items-end gap-6 lg:gap-16">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white text-balance leading-tight flex-1">
              Every layer of<br />your security, covered.
            </h2>
            <p className="text-white/50 text-base leading-relaxed max-w-sm lg:mb-1">
              From the moment an intruder tests your perimeter to the follow-up report the next morning, Sentinel handles the full security lifecycle for your property or business.
            </p>
          </div>
        </AnimateIn>

        {/* CCTV image accent + service grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

          {/* Full-height image card */}
          <AnimateIn delay={60} className="lg:row-span-2 relative rounded-2xl overflow-hidden min-h-[240px] lg:min-h-0">
            <Image
              src="/images/cctv-cameras.jpg"
              alt="Sentinel Security CCTV surveillance cameras"
              fill
              className="object-cover"
              quality={80}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-void via-void/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-white/40 text-xs font-mono tracking-widest uppercase mb-2">24/7 Monitoring</p>
              <p className="text-white font-bold text-lg leading-tight">Eyes on your property, around the clock.</p>
            </div>
          </AnimateIn>

          {/* Service cards */}
          {SERVICES.map((svc, i) => (
            <AnimateIn key={svc.id} delay={80 + i * 60}>
              <div className="group bg-steel border border-white/[0.07] hover:border-alarm/25 rounded-2xl p-6 h-full transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
                <div className="w-10 h-10 rounded-xl bg-alarm/10 border border-alarm/20 flex items-center justify-center text-alarm mb-5 transition-colors group-hover:bg-alarm/15 group-hover:border-alarm/30">
                  {ICONS[svc.icon]}
                </div>
                <h3 className="text-base font-bold text-white mb-2.5">{svc.title}</h3>
                <p className="text-[13px] text-white/50 leading-relaxed mb-4">{svc.description}</p>
                <ul className="space-y-1.5">
                  {svc.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-[11px] text-white/38">
                      <span className="w-1 h-1 rounded-full bg-alarm/50 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateIn>
          ))}
        </div>

        {/* CTA strip */}
        <AnimateIn delay={100} className="mt-8">
          <div className="p-5 bg-steel/60 border border-white/[0.07] rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-white font-semibold mb-0.5">Not sure which service you need?</p>
              <p className="text-white/45 text-sm">Our team assesses your property and recommends the right combination, at no charge.</p>
            </div>
            <a href="#contact" className="shrink-0 bg-alarm hover:bg-alarm-light text-white text-sm font-bold px-6 py-3 rounded-xl transition-all duration-200 hover:-translate-y-px">
              Book a free assessment
            </a>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
