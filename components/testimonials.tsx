import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/content";

export default function Testimonials() {
  return (
    <section className="py-24 bg-void">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="mb-14">
          <p className="text-alarm text-sm font-semibold mb-3">From our clients</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white text-balance">
            What they say about<br />having Sentinel on call.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map(t => (
            <div key={t.name} className="bg-steel border border-border rounded-xl p-7 flex flex-col">
              <div className="flex gap-0.5 mb-5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-alarm fill-alarm" />
                ))}
              </div>
              <p className="text-white/70 text-sm leading-relaxed flex-1 mb-6">
                &ldquo;{t.content}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-5 border-t border-border">
                <div className="w-9 h-9 rounded-full bg-alarm/15 border border-alarm/25 flex items-center justify-center text-alarm text-xs font-black">
                  {t.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-muted">{t.role} &middot; {t.area}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
