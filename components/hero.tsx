import Image from "next/image";
import { ArrowRight, CheckCircle } from "lucide-react";
import { COMPANY, STATS } from "@/lib/content";

export default function Hero() {
  return (
    <section className="relative min-h-[95vh] flex flex-col justify-center overflow-hidden bg-void">

      {/* Officer image: right side, fades into void */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-[62%] pointer-events-none select-none">
        <Image
          src="/images/officer-patrol.jpg"
          alt="Sentinel Security armed response officer on patrol"
          fill
          className="object-cover object-center hero-img-mask"
          priority
          fetchPriority="high"
          quality={85}
        />
        {/* Left fade: void background bleeds in */}
        <div className="absolute inset-y-0 left-0 w-3/5 bg-gradient-to-r from-void via-void/80 to-transparent" aria-hidden="true" />
        {/* Bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-void to-transparent" aria-hidden="true" />
        {/* Top dark overlay */}
        <div className="absolute inset-0 bg-void/30" aria-hidden="true" />
      </div>

      {/* Subtle left glow */}
      <div
        className="absolute top-1/2 -translate-y-1/2 -left-48 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(ellipse, rgba(190,30,30,0.07) 0%, transparent 68%)" }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8 w-full py-24 lg:py-32">
        <div className="max-w-[600px]">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 border border-alarm/30 bg-alarm/[0.07] text-alarm text-xs font-semibold px-3.5 py-1.5 rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-alarm animate-blink" />
            PSIRA Registered, Johannesburg
          </div>

          {/* H1 */}
          <h1 className="text-[3.2rem] md:text-[4.5rem] lg:text-[5.2rem] font-black leading-[0.93] tracking-tighter text-white mb-7 text-balance">
            Your first line<br />
            <span className="text-alarm">of defence.</span>
          </h1>

          <p className="text-[17px] text-white/58 leading-relaxed mb-8 max-w-[500px]">
            When your alarm triggers, you need an armed officer at your gate. Not a call centre script. Sentinel dispatches PSIRA-certified officers with an average response time of{" "}
            <strong className="text-highlight font-semibold">3.2 minutes</strong> across Johannesburg.
          </p>

          <ul className="flex flex-col gap-3 mb-10">
            {[
              "No lock-in contracts. Cancel anytime with 30 days notice.",
              "Free site assessment and installation on residential packages.",
              "Direct WhatsApp updates during and after every incident.",
            ].map(f => (
              <li key={f} className="flex items-start gap-2.5 text-sm text-white/60">
                <CheckCircle className="w-4 h-4 text-alarm shrink-0 mt-0.5" />
                {f}
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-alarm hover:bg-alarm-light text-white font-bold text-sm px-8 py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5 shadow-[0_0_24px_rgba(190,30,30,0.25)]"
            >
              Get a free assessment
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center justify-center gap-2 border border-white/[0.1] hover:border-white/20 bg-white/[0.03] hover:bg-white/[0.06] text-white/70 hover:text-white font-semibold text-sm px-8 py-4 rounded-xl transition-all duration-200"
            >
              Call {COMPANY.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Stats bar: spans full width, sits at bottom */}
      <div className="relative z-10 border-t border-white/[0.06] bg-steel/60 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map(s => (
              <div key={s.label}>
                <div className="text-3xl font-black text-alarm leading-none mb-1.5 tabular-nums">
                  {s.value}
                  <span className="text-xl text-alarm/65 ml-0.5">{s.unit}</span>
                </div>
                <div className="text-[13px] text-white/45 leading-snug">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
