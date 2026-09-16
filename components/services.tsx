import { Shield, Camera, Users, Zap, Search, UserCheck } from "lucide-react";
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
    <section id="services" className="py-24 bg-void">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="mb-14">
          <p className="text-alarm text-sm font-semibold mb-3">What we do</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4 text-balance">
            Every layer of<br />your security, covered.
          </h2>
          <p className="text-white/55 text-lg max-w-xl leading-relaxed">
            From the moment an intruder tests your perimeter to the follow-up report the next morning — Sentinel handles the full security lifecycle for your property or business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((svc) => (
            <div key={svc.id} className="group bg-steel border border-border hover:border-alarm/20 rounded-xl p-6 transition-all duration-200 hover:-translate-y-0.5">
              <div className="w-10 h-10 rounded-lg bg-alarm/10 border border-alarm/20 flex items-center justify-center text-alarm mb-5 transition-colors group-hover:bg-alarm/15">
                {ICONS[svc.icon]}
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{svc.title}</h3>
              <p className="text-sm text-white/55 leading-relaxed mb-5">{svc.description}</p>
              <ul className="space-y-1.5">
                {svc.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-xs text-white/45">
                    <span className="w-1 h-1 rounded-full bg-alarm/60 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 p-5 bg-steel border border-border rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <p className="text-white font-semibold mb-0.5">Not sure which service you need?</p>
            <p className="text-white/50 text-sm">Our team will assess your property and recommend the right combination — at no charge.</p>
          </div>
          <a href="#contact" className="shrink-0 bg-alarm hover:bg-alarm-light text-white text-sm font-bold px-6 py-3 rounded-lg transition-all duration-200 hover:-translate-y-0.5">
            Book a free assessment
          </a>
        </div>
      </div>
    </section>
  );
}
