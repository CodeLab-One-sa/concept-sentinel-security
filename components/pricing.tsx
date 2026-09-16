import { CheckCircle, ArrowRight } from "lucide-react";
import { PLANS } from "@/lib/content";

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-steel">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="mb-14">
          <p className="text-alarm text-sm font-semibold mb-3">Transparent pricing</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4 text-balance">
            No hidden costs.<br />No nasty surprises.
          </h2>
          <p className="text-white/55 text-lg max-w-xl leading-relaxed">
            Every package is month-to-month. If we are not delivering, you are free to leave — we would rather earn your business than lock you in.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PLANS.map(plan => (
            <div
              key={plan.name}
              className={`rounded-xl border p-7 flex flex-col relative transition-all duration-200 ${
                plan.highlight
                  ? "bg-alarm/8 border-alarm/40 ring-1 ring-alarm/20"
                  : "bg-void border-border hover:border-alarm/15"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-alarm text-white text-[10px] font-black px-3 py-1 rounded-full tracking-wide">
                  Most popular
                </div>
              )}
              <div className="mb-6">
                <h3 className="text-lg font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-white/45 text-sm">{plan.description}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-black text-white">{plan.price}</span>
                  <span className="text-white/40 text-sm mb-1.5">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-2.5 mb-8 flex-1">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-white/65">
                    <CheckCircle className={`w-4 h-4 shrink-0 mt-0.5 ${plan.highlight ? "text-alarm" : "text-alarm/60"}`} />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`flex items-center justify-center gap-2 font-bold text-sm px-6 py-3.5 rounded-lg transition-all duration-200 hover:-translate-y-0.5 ${
                  plan.highlight
                    ? "bg-alarm hover:bg-alarm-light text-white"
                    : "border border-border hover:border-white/20 text-white/70 hover:text-white"
                }`}
              >
                {plan.cta}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-white/30 text-sm mt-8">All prices exclude VAT. Installation fees may apply depending on existing equipment. A site assessment determines exact requirements.</p>
      </div>
    </section>
  );
}
