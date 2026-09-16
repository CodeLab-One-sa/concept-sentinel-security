export default function Dispatch() {
  return (
    <section className="bg-steel border-y border-white/[0.06] py-8">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="bg-void border border-white/[0.07] rounded-2xl overflow-hidden scan-lines">
          {/* Monitor bar */}
          <div className="bg-steel2 border-b border-white/[0.06] px-5 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-alarm animate-blink" />
              <span className="text-[11px] font-mono text-highlight tracking-[0.15em] uppercase">Sentinel Dispatch: Live</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-[11px] text-muted font-mono">JHB Control Room</span>
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                <div className="w-2.5 h-2.5 rounded-full bg-alarm/70" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.06]">
            {/* Live metrics */}
            <div className="p-6">
              <p className="text-[10px] text-muted/70 font-mono tracking-[0.12em] uppercase mb-4">Active right now</p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "On patrol", value: "47", unit: "officers" },
                  { label: "Response", value: "3.2", unit: "minutes" },
                  { label: "Zones", value: "10", unit: "covered" },
                ].map(m => (
                  <div key={m.label} className="bg-steel/60 border border-white/[0.06] rounded-xl p-3 text-center">
                    <div className="text-2xl font-black text-alarm leading-none mb-0.5 tabular-nums">{m.value}</div>
                    <div className="text-[9px] text-muted leading-tight">{m.unit}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent dispatches */}
            <div className="p-6 lg:col-span-2">
              <p className="text-[10px] text-muted/70 font-mono tracking-[0.12em] uppercase mb-4">Recent dispatches: tonight</p>
              <div className="space-y-2">
                {[
                  { time: "02:14", zone: "Bedfordview North", type: "Alarm trigger", duration: "2.8 min", ok: true },
                  { time: "01:47", zone: "Sandton Central", type: "Panic button", duration: "3.5 min", ok: true },
                  { time: "01:12", zone: "Fourways Estate", type: "Alarm trigger", duration: "4.1 min", ok: true },
                  { time: "00:39", zone: "Edenvale South", type: "Perimeter breach", duration: "2.6 min", ok: true },
                ].map(d => (
                  <div key={d.time} className="flex items-center gap-3 text-xs py-2.5 border-b border-white/[0.04] last:border-0">
                    <span className="font-mono text-muted/70 w-9 shrink-0 tabular-nums">{d.time}</span>
                    <span className="text-white/75 min-w-0 flex-1 truncate">{d.zone}</span>
                    <span className="text-white/35 text-[10px] shrink-0 hidden sm:inline">{d.type}</span>
                    <span className="text-alarm/80 text-[11px] font-bold shrink-0 tabular-nums">{d.duration}</span>
                    <div className="flex items-center gap-1 shrink-0">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                      <span className="text-green-400 text-[10px]">Resolved</span>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[9px] text-muted/40 font-mono mt-3">Simulated dispatch log for illustrative purposes only.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
