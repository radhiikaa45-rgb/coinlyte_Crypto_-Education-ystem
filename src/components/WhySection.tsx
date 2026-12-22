import { WHY_PILLARS } from '../data/content';
import { SITE_CONFIG } from '../data/siteConfig';
import { Reveal } from './ui/MotionPrimitives';

export function WhySection() {
  return (
    <section
      id="why"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#070B16] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left sticky editorial intro */}
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-medium tracking-wide text-blue-300">
                Why {SITE_CONFIG.brandName}
              </p>
              <h2
                className="mt-3 font-display text-[clamp(1.9rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                Built for learners who value clarity over noise.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-slate-300">
                Cryptocurrency education should feel calm, logical, and structured.
                Every resource inside {SITE_CONFIG.brandName} prioritizes genuine
                comprehension rather than urgent predictions.
              </p>
              <div className="mt-8 border-t border-white/[0.08] pt-6">
                <p className="text-xs font-medium text-slate-400">Editorial principle</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  “Understand the mechanism first. Respect volatility second. Make every
                  decision from knowledge, never from headlines.”
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right numbered pillars list */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-white/[0.09] border-y border-white/[0.09]">
              {WHY_PILLARS.map((pillar, idx) => (
                <Reveal
                  key={pillar.index}
                  delay={idx * 0.05}
                  className="grid gap-4 py-7 sm:grid-cols-[72px_1fr] sm:items-start"
                >
                  <span className="font-mono text-2xl font-medium tabular-nums text-blue-400/90">
                    {pillar.index}.
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                        {pillar.title}
                      </h3>
                      <span className="text-xs text-slate-400">{pillar.detail}</span>
                    </div>
                    <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-slate-300">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
