import { PROCESS } from "@/lib/content";

export default function Process() {
  return (
    <section id="about" className="py-24 bg-void">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <div>
            <p className="text-alarm text-sm font-semibold mb-3">Getting started</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-5 text-balance">
              Protected in<br />48 hours.
            </h2>
            <p className="text-white/55 leading-relaxed">
              We do not believe in six-week onboarding processes. From your first call to full activation, Sentinel has a residential property secured in 48 hours. Here is exactly how it works.
            </p>
          </div>

          <div className="space-y-0">
            {PROCESS.map((step, i) => (
              <div key={step.step} className="relative flex gap-6">
                {/* Connector line */}
                {i < PROCESS.length - 1 && (
                  <div className="absolute left-[19px] top-12 bottom-0 w-px bg-border" aria-hidden="true" />
                )}
                {/* Step indicator */}
                <div className="shrink-0 w-10 h-10 rounded-full border-2 border-alarm/40 bg-alarm/10 flex items-center justify-center text-alarm font-black text-sm z-10">
                  {step.step}
                </div>
                <div className="pb-10 last:pb-0">
                  <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-white/55 text-sm leading-relaxed">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
