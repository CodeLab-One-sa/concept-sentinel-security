import { MapPin, CheckCircle, Clock, Building2 } from "lucide-react";
import AnimateIn from "./animate-in";
import { COVERAGE_ZONES } from "@/lib/content";

const STATUS_CONFIG = {
  active:     { label: "Active coverage",   colour: "text-green-400", dot: "bg-green-400",  border: "border-green-400/15"  },
  expanding:  { label: "Expanding soon",    colour: "text-yellow-400",dot: "bg-yellow-400", border: "border-yellow-400/15" },
  commercial: { label: "Commercial only",   colour: "text-highlight", dot: "bg-highlight",  border: "border-highlight/15"  },
};

export default function Coverage() {
  return (
    <section id="coverage" className="py-28 bg-steel">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          <AnimateIn from="left">
            <p className="text-alarm text-sm font-semibold mb-3">Where we operate</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-6 text-balance leading-tight">
              Johannesburg covered.<br />Street by street.
            </h2>
            <p className="text-white/50 leading-relaxed mb-10 text-[15px]">
              Sentinel operates dedicated patrol vehicles in each coverage zone, not shared across the city. When your alarm triggers, there is already a Sentinel vehicle nearby, not driving across from another suburb.
            </p>

            <div className="space-y-4 mb-10">
              {[
                { icon: <Clock className="w-4 h-4 text-alarm" />,    text: "Dedicated patrol vehicles per zone, not city-wide shared dispatch" },
                { icon: <CheckCircle className="w-4 h-4 text-alarm" />, text: "Armed officers on patrol 24 hours, every single day of the year" },
                { icon: <Building2 className="w-4 h-4 text-alarm" />,  text: "Residential estates, security complexes, and commercial premises" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3.5 text-[14px] text-white/58">
                  <div className="shrink-0 mt-0.5 w-8 h-8 rounded-lg bg-alarm/10 border border-alarm/20 flex items-center justify-center">
                    {item.icon}
                  </div>
                  {item.text}
                </div>
              ))}
            </div>

            <p className="text-white/30 text-sm border-t border-white/[0.06] pt-5">
              Coverage outside the listed zones is available subject to assessment. Contact us to discuss your area.
            </p>
          </AnimateIn>

          <AnimateIn>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {COVERAGE_ZONES.map(zone => {
                const cfg = STATUS_CONFIG[zone.status as keyof typeof STATUS_CONFIG];
                return (
                  <div
                    key={zone.name}
                    className={`flex items-center gap-3 bg-void/70 border ${cfg.border} hover:border-opacity-40 rounded-xl px-4 py-3.5 transition-all duration-200 hover:bg-void`}
                  >
                    <MapPin className="w-3.5 h-3.5 text-muted/60 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-medium text-white truncate">{zone.name}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${cfg.dot}`} />
                        <span className={`text-[10px] ${cfg.colour}`}>{cfg.label}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex items-center gap-6 text-xs text-muted/60 px-1">
              <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-green-400" />Active</div>
              <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-yellow-400" />Expanding</div>
              <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-highlight" />Commercial</div>
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
