import { Compass, Eye, Layers } from 'lucide-react';
import { GENERATED_MEDIA } from '../data/content';
import { SITE_CONFIG } from '../data/siteConfig';
import { MediaThumb } from './ui/MediaThumb';
import { Reveal } from './ui/MotionPrimitives';

const PILLARS = [
  {
    icon: Compass,
    title: 'Mission',
    copy: 'Break down complex cryptocurrency and blockchain fundamentals into clear, structured knowledge anyone can apply with calm critical thinking.',
  },
  {
    icon: Eye,
    title: 'Vision',
    copy: 'Build an internationally trusted education brand where curiosity, objectivity, and risk awareness replace noise and short-term speculation.',
  },
  {
    icon: Layers,
    title: 'Educational Approach',
    copy: 'Start from first principles using visual models, concise real-world analogies, modular courses, and repeatable research checklists.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#070B16] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-stretch">
          {/* Left editorial narrative */}
          <Reveal className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-wide text-blue-300">
                About {SITE_CONFIG.brandName}
              </p>
              <h2
                className="mt-3 font-display text-[clamp(1.9rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                Founded by a crypto educator committed to clarity over hype.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
                {SITE_CONFIG.brandName} grew out of a YouTube education channel dedicated to
                making cryptocurrency fundamentals accessible to everyday learners. Created by{' '}
                <span className="font-medium text-white">{SITE_CONFIG.founderName}</span>{' '}
                ({SITE_CONFIG.founderRole}), the platform transforms scattered online information
                into structured lessons grounded in technology, economics, and risk discipline.
              </p>
              <p className="mt-3 text-xs text-slate-400">
                Editable founder profile · {SITE_CONFIG.founderBioNote}
              </p>
            </div>

            {/* Mission / Vision / Educational Approach rows */}
            <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="grid gap-3 py-5 sm:grid-cols-[180px_1fr] sm:items-start"
                  >
                    <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
                      <Icon className="h-4 w-4 text-blue-400 shrink-0" aria-hidden="true" />
                      <span>{item.title}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-300">{item.copy}</p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Right studio editorial photography frame */}
          <Reveal delay={0.12} className="flex flex-col lg:col-span-5">
            <div className="glass-surface flex h-full flex-col overflow-hidden rounded-2xl p-3">
              <div className="relative flex-1 overflow-hidden rounded-xl min-h-[280px]">
                <MediaThumb
                  src={GENERATED_MEDIA.aboutStudio}
                  alt="COINLYTE educator recording studio workspace placeholder"
                  visualKey="fundamentals"
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#05070E]/90 to-transparent" />
              </div>
              <div className="px-2 pb-2 pt-4">
                <p className="text-sm font-medium text-white">
                  {SITE_CONFIG.founderName} · {SITE_CONFIG.youtubeHandleDisplay}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {SITE_CONFIG.aboutStudioCaption}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
