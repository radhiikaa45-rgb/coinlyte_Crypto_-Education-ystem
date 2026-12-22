import { ArrowRight, Play } from 'lucide-react';
import { HeroScene3D } from './HeroScene3D';
import { MarketCycleChart } from './MarketCycleChart';
import { BrandMark, BrandWordmark, Reveal } from './ui/MotionPrimitives';
import { SITE_CONFIG } from '../data/siteConfig';

interface HeroSectionProps {
  onExploreCourses: () => void;
  onWatchVideos: () => void;
}

const CURRICULUM_SNAPSHOT = [
  { label: 'Core learning tracks', value: '07', detail: 'From basics to risk frameworks' },
  { label: 'Course tiers', value: '02', detail: 'Beginner and Advanced paths' },
  { label: 'Educational approach', value: '100%', detail: 'Fundamentals over speculation' },
  { label: 'Video library', value: 'Open', detail: 'Visual explainers on YouTube' },
];

export function HeroSection({ onExploreCourses, onWatchVideos }: HeroSectionProps) {
  return (
    <section id="home" className="relative bg-[#05070E]">
      {/* Full-bleed 3D WebGL hero stage */}
      <div className="relative flex min-h-[680px] lg:min-h-[780px] w-full items-center overflow-hidden pt-16">
        <HeroScene3D />

        {/* Subtle directional scrim ensuring WCAG AA+ contrast for foreground copy */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(96deg, rgba(5,7,14,0.92) 0%, rgba(5,7,14,0.72) 44%, rgba(5,7,14,0.22) 76%, rgba(5,7,14,0.42) 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40"
          style={{
            background: 'linear-gradient(to top, #05070E 0%, rgba(5,7,14,0) 100%)',
          }}
        />

        {/* Foreground hero content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 text-sm font-medium text-blue-300">
              <BrandMark className="h-6 w-6 shrink-0" />
              <BrandWordmark className="text-sm sm:text-base" />
              <span className="text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="text-xs text-slate-200 sm:text-sm">
                Crypto Education Platform
              </span>
            </div>

            <h1
              className="mt-6 font-display text-[clamp(2.5rem,5.2vw,4.35rem)] font-semibold leading-[1.06] tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Learn Crypto.{' '}
              <span className="bg-gradient-to-r from-white via-sky-200 to-blue-400 bg-clip-text text-transparent">
                Understand the Future.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {SITE_CONFIG.subtitle} Structured video lessons, clear visual frameworks,
              and objective fundamental research designed for curious learners worldwide.
            </p>

            {/* Primary & secondary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreCourses}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-7 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer shadow-lg shadow-blue-950/50 transition-all duration-150 hover:from-blue-500 hover:to-sky-400 active:scale-[0.98]"
              >
                Explore Courses
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onWatchVideos}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-white/[0.18] bg-[#0B1020]/85 px-6 py-3 text-sm font-semibold text-slate-100 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:border-blue-400/50 hover:bg-[#111932]/90"
              >
                <Play className="h-4 w-4 text-blue-400" aria-hidden="true" />
                Watch Videos
              </button>
            </div>

            <p className="mt-6 text-xs text-slate-400">
              Education only · No hype or financial advice · Move cursor to rotate the 3D scene
            </p>
          </div>
        </div>
      </div>

      {/* Full-width architectural overview strip + interactive market cycle model */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="grid grid-cols-2 gap-y-6 gap-x-8 border-y border-white/[0.08] py-7 lg:grid-cols-4">
          {CURRICULUM_SNAPSHOT.map((item) => (
            <div key={item.label} className="min-w-0">
              <p className="font-mono text-2xl font-medium tabular-nums text-white sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-1 text-sm font-medium text-slate-200">{item.label}</p>
              <p className="mt-0.5 text-xs text-slate-400">{item.detail}</p>
            </div>
          ))}
        </div>

        <Reveal className="mt-14">
          <MarketCycleChart />
        </Reveal>
      </div>
    </section>
  );
}
