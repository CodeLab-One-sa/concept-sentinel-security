import { Award, ShieldCheck, CheckCircle, AlertTriangle } from "lucide-react";
import { CREDENTIALS } from "@/lib/content";

const ICONS = [
  <ShieldCheck key="shield" className="w-5 h-5 text-alarm" />,
  <Award key="award" className="w-5 h-5 text-alarm" />,
  <CheckCircle key="check" className="w-5 h-5 text-alarm" />,
  <AlertTriangle key="alert" className="w-5 h-5 text-alarm" />,
];

export default function Credentials() {
  return (
    <section className="py-12 bg-steel/80 border-y border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-10">
          <div className="shrink-0">
            <p className="text-white/35 text-[11px] font-semibold tracking-widest uppercase mb-2">Registered and certified</p>
            <p className="text-white text-[17px] font-bold max-w-xs leading-snug">Every credential current. Every officer vetted.</p>
          </div>
          <div className="h-px md:h-12 w-full md:w-px bg-white/[0.07] shrink-0" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 flex-1">
            {CREDENTIALS.map((c, i) => (
              <div key={c.name} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-alarm/10 border border-alarm/20 flex items-center justify-center shrink-0">
                  {ICONS[i]}
                </div>
                <div>
                  <p className="text-[13px] font-bold text-white leading-tight">{c.name}</p>
                  <p className="text-[11px] text-muted/75 mt-0.5 leading-tight">{c.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
