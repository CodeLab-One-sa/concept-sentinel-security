import { ArrowRight, CheckCircle } from "lucide-react";
import { COMPANY, STATS } from "@/lib/content";

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-void">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: "linear-gradient(rgba(168,186,212,1) 1px, transparent 1px), linear-gradient(90deg, rgba(168,186,212,1) 1px, transparent 1px)", backgroundSize: "60px 60px" }} aria-hidden="true" />
      {/* Radial glow — left aligned, steel tone */}
      <div className="absolute top-1/2 -translate-y-1/2 -left-64 w-[700px] h-[700px] rounded-full pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(190,30,30,0.08) 0%, transparent 70%)" }} aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left — content */}
          <div>
            <div className="inline-flex items-center gap-2 border border-alarm/30 bg-alarm/8 text-alarm text-xs font-semibold px-3 py-1.5 rounded-full mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-alarm animate-blink" />
              PSIRA Registered — Johannesburg
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-[5.5rem] font-black leading-[0.95] tracking-tighter text-white mb-6 text-balance">
              Your first line<br />
              <span className="text-alarm">of defence.</span>
            </h1>

            <p className="text-lg text-white/60 leading-relaxed mb-8 max-w-lg">
              When your alarm triggers, you need an armed officer at your gate — not a call centre script. Sentinel dispatches trained, PSIRA-certified officers with an average response time of <strong className="text-highlight">3.2 minutes</strong> across Johannesburg.
            </p>

            <ul className="flex flex-col gap-2.5 mb-9">
              {["No lock-in contracts — cancel anytime with 30 days notice", "Free site assessment and installation on residential packages", "Direct WhatsApp updates during and after every incident"].map(f => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-white/65">
                  <CheckCircle className="w-4 h-4 text-alarm shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-3">
              <a href="#contact" className="inline-flex items-center justify-center gap-2 bg-alarm hover:bg-alarm-light text-white font-bold text-sm px-7 py-4 rounded-lg transition-all duration-200 hover:-translate-y-0.5 animate-pulse-alarm">
                Get a free assessment
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href={`tel:${COMPANY.phone.replace(/\s/g,"")}`} className="inline-flex items-center justify-center gap-2 border border-border hover:border-white/20 text-white/70 hover:text-white font-semibold text-sm px-7 py-4 rounded-lg transition-all duration-200">
                Call {COMPANY.phone}
              </a>
            </div>
          </div>

          {/* Right — dispatch board */}
          <div className="hidden lg:block">
            <div className="bg-steel border border-border rounded-2xl overflow-hidden shadow-2xl">
              {/* Monitor header */}
              <div className="bg-steel2 border-b border-border px-5 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-alarm animate-blink" />
                  <span className="text-xs font-mono text-highlight tracking-widest">SENTINEL DISPATCH — LIVE</span>
                </div>
                <span className="text-xs text-muted font-mono">JHB CONTROL ROOM</span>
              </div>

              <div className="p-6 space-y-5">
                {/* Live metrics */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: "Active patrols", value: "47", colour: "text-highlight" },
                    { label: "Response time", value: "3.2 min", colour: "text-alarm" },
                    { label: "Zones covered", value: "10", colour: "text-highlight" },
                  ].map(m => (
                    <div key={m.label} className="bg-void/60 border border-border rounded-lg p-3 text-center">
                      <div className={`text-xl font-black ${m.colour} leading-none mb-1`}>{m.value}</div>
                      <div className="text-[10px] text-muted leading-tight">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Recent dispatches (fake) */}
                <div className="space-y-2">
                  <div className="text-[10px] text-muted font-mono tracking-widest mb-3">RECENT DISPATCHES</div>
                  {[
                    { time: "02:14", zone: "Bedfordview North", status: "Responded", duration: "2.8 min" },
                    { time: "01:47", zone: "Sandton Central", status: "Responded", duration: "3.5 min" },
                    { time: "01:12", zone: "Fourways Estate", status: "Responded", duration: "4.1 min" },
                    { time: "00:39", zone: "Edenvale South", status: "Responded", duration: "2.6 min" },
                  ].map((d) => (
                    <div key={d.time} className="flex items-center gap-3 text-xs py-2 border-b border-border/40 last:border-0">
                      <span className="font-mono text-muted w-10 shrink-0">{d.time}</span>
                      <span className="text-white/70 flex-1">{d.zone}</span>
                      <span className="text-alarm text-[10px] font-semibold shrink-0">{d.duration}</span>
                      <div className="flex items-center gap-1 shrink-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                        <span className="text-green-400 text-[10px]">{d.status}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="text-[9px] text-muted/50 font-mono text-center">Simulated dispatch log for illustrative purposes</div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-16 pt-10 border-t border-border grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map(s => (
            <div key={s.label}>
              <div className="text-3xl font-black text-alarm leading-none mb-1.5">
                {s.value}<span className="text-xl text-alarm/70">{s.unit}</span>
              </div>
              <div className="text-sm text-white/50 leading-snug">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
