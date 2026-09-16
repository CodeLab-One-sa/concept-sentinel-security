import { CheckCircle, ArrowRight } from "lucide-react";
import AnimateIn from "./animate-in";
import { PLANS } from "@/lib/content";

export default function Pricing() {
  return (
    <section id="pricing" className="py-28 bg-steel">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <AnimateIn className="mb-14">
          <p className="text-alarm text-sm font-semibold mb-3">Transparent pricing</p>
          <div className="flex flex-col lg:flex-row lg:items-end gap-6 lg:gap-16">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white text-balance leading-tight flex-1">
              No hidden costs.<br />No nasty surprises.
            </h2>
            <p className="text-white/50 text-[15px] leading-relaxed max-w-sm lg:mb-1">
              Every package is month-to-month. If we are not delivering, you are free to leave. We would rather earn your business than lock you in.
            </p>
          </div>
        </AnimateIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
          {PLANS.map((plan, i) => (
            <AnimateIn key={plan.name} delay={i * 70}>
              <div
                className={`rounded-2xl border p-7 flex flex-col relative h-full transition-all duration-300 hover:-translate-y-0.5 ${
                  plan.highlight
                    ? "bg-alarm/[0.07] border-alarm/35 ring-1 ring-alarm/15 shadow-[0_0_40px_rgba(190,30,30,0.12)]"
                    : "bg-void border-white/[0.07] hover:border-white/[0.12]"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-alarm text-white text-[10px] font-black px-3.5 py-1 rounded-full tracking-widest">
                    Most popular
                  </div>
                )}

                <div className="mb-5">
                  <h3 className="text-[17px] font-bold text-white mb-1">{plan.name}</h3>
                  <p className="text-white/40 text-[13px]">{plan.description}</p>
                </div>

                <div className="mb-6">
                  <div className="flex items-end gap-1.5">
                    <span className="text-[2.6rem] font-black text-white leading-none">{plan.price}</span>
                    <span className="text-white/35 text-sm mb-1.5">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-2.5 mb-8 flex-1">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2.5 text-[13px] text-white/60">
                      <CheckCircle className={`w-4 h-4 shrink-0 mt-0.5 ${plan.highlight ? "text-alarm" : "text-alarm/50"}`} />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`flex items-center justify-center gap-2 font-bold text-[13px] px-6 py-3.5 rounded-xl transition-all duration-200 hover:-translate-y-px ${
                    plan.highlight
                      ? "bg-alarm hover:bg-alarm-light text-white shadow-[0_4px_16px_rgba(190,30,30,0.3)]"
                      : "border border-white/[0.1] hover:border-white/20 bg-white/[0.03] hover:bg-white/[0.06] text-white/70 hover:text-white"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </AnimateIn>
          ))}
        </div>

        <p className="text-center text-white/25 text-[12px] mt-8">
          All prices exclude VAT. Installation fees may apply depending on existing equipment. A site assessment determines exact requirements.
        </p>
      </div>
    </section>
  );
}
