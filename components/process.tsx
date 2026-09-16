import Image from "next/image";
import AnimateIn from "./animate-in";
import { PROCESS } from "@/lib/content";

export default function Process() {
  return (
    <section id="about" className="py-28 bg-void overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Image pane */}
          <AnimateIn from="left" className="relative h-[460px] lg:h-[520px] rounded-2xl overflow-hidden order-2 lg:order-1">
            <Image
              src="/images/guard-hallway.jpg"
              alt="Sentinel Security officer conducting site inspection"
              fill
              className="object-cover object-center"
              quality={82}
            />
            {/* Tint overlay */}
            <div className="absolute inset-0 bg-void/30" />
            {/* Bottom info card */}
            <div className="absolute bottom-5 left-5 right-5 bg-void/85 backdrop-blur-md border border-white/[0.08] rounded-xl p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted mb-1">Time from first call to activation</p>
                  <p className="text-2xl font-black text-alarm tabular-nums">48 hours</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted mb-1">Site assessments completed</p>
                  <p className="text-2xl font-black text-white tabular-nums">6 200+</p>
                </div>
              </div>
            </div>
          </AnimateIn>

          {/* Steps */}
          <div className="order-1 lg:order-2">
            <AnimateIn>
              <p className="text-alarm text-sm font-semibold mb-3">Getting started</p>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-5 text-balance leading-tight">
                Protected in<br />48 hours.
              </h2>
              <p className="text-white/50 text-[15px] leading-relaxed mb-12">
                We do not believe in six-week onboarding processes. From your first call to full activation, Sentinel has a residential property secured within 48 hours.
              </p>
            </AnimateIn>

            <div className="space-y-0">
              {PROCESS.map((step, i) => (
                <AnimateIn key={step.step} delay={i * 80}>
                  <div className="relative flex gap-6 pb-10 last:pb-0">
                    {/* Connector */}
                    {i < PROCESS.length - 1 && (
                      <div className="absolute left-[19px] top-12 bottom-0 w-px bg-white/[0.07]" aria-hidden="true" />
                    )}
                    {/* Step number */}
                    <div className="shrink-0 w-10 h-10 rounded-full border border-alarm/40 bg-alarm/10 flex items-center justify-center text-alarm font-black text-sm z-10">
                      {step.step}
                    </div>
                    <div>
                      <h3 className="text-[17px] font-bold text-white mb-2 mt-1.5">{step.title}</h3>
                      <p className="text-white/50 text-[14px] leading-relaxed">{step.body}</p>
                    </div>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
