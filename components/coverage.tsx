import { MapPin, CheckCircle, Clock, Building2 } from "lucide-react";
import { COVERAGE_ZONES } from "@/lib/content";

const STATUS_CONFIG = {
  active:      { label: "Active coverage", colour: "text-green-400", dot: "bg-green-400", border: "border-green-400/20" },
  expanding:   { label: "Expanding soon", colour: "text-yellow-400", dot: "bg-yellow-400", border: "border-yellow-400/20" },
  commercial:  { label: "Commercial only", colour: "text-highlight", dot: "bg-highlight", border: "border-highlight/20" },
};

export default function Coverage() {
  return (
    <section id="coverage" className="py-24 bg-steel">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left — text */}
          <div>
            <p className="text-alarm text-sm font-semibold mb-3">Where we operate</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-5 text-balance">
              Johannesburg covered.<br />Street by street.
            </h2>
            <p className="text-white/55 leading-relaxed mb-8">
              Sentinel operates dedicated patrol vehicles in each of our coverage zones — not shared across the city. When your alarm triggers, there is already a Sentinel vehicle nearby, not driving across from another suburb.
            </p>

            <div className="space-y-3 mb-8">
              {[
                { icon: <Clock className="w-4 h-4 text-alarm" />, text: "Dedicated patrol vehicles per zone — not city-wide" },
                { icon: <CheckCircle className="w-4 h-4 text-alarm" />, text: "Armed officers on patrol 24 hours, 7 days a week" },
                { icon: <Building2 className="w-4 h-4 text-alarm" />, text: "Residential estates, complexes, and commercial premises" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-white/65">
                  <div className="shrink-0 mt-0.5">{item.icon}</div>
                  {item.text}
                </div>
              ))}
            </div>

            <p className="text-white/40 text-sm">Coverage outside listed zones is available subject to assessment. Contact us to discuss your area.</p>
          </div>

          {/* Right — zone grid */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {COVERAGE_ZONES.map(zone => {
                const cfg = STATUS_CONFIG[zone.status as keyof typeof STATUS_CONFIG];
                return (
                  <div key={zone.name} className={`flex items-center gap-3 bg-void border ${cfg.border} rounded-lg px-4 py-3.5`}>
                    <MapPin className="w-3.5 h-3.5 text-muted shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{zone.name}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                        <span className={`text-[10px] ${cfg.colour}`}>{cfg.label}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex items-center gap-6 text-xs text-muted">
              <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-green-400" />Active coverage</div>
              <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-yellow-400" />Expanding</div>
              <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-highlight" />Commercial only</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
