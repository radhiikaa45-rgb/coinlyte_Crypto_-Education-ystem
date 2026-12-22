import {
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Cpu,
  Network,
  Search,
  ShieldCheck,
  Coins,
} from 'lucide-react';
import { LEARNING_TOPICS, type LearningTopic, type LearningVisualKey } from '../data/content';
import { Reveal } from './ui/MotionPrimitives';

const TOPIC_ICONS: Record<LearningVisualKey, typeof BookOpen> = {
  fundamentals: BookOpen,
  bitcoin: Coins,
  ethereum: Cpu,
  blockchain: Network,
  market: BarChart3,
  research: Search,
  risk: ShieldCheck,
};

interface LearningSectionProps {
  onSelectTopic: (topic: LearningTopic) => void;
}

export function LearningSection({ onSelectTopic }: LearningSectionProps) {
  return (
    <section
      id="learn"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#05070E] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-blue-300">
              Crypto Learning Hub
            </p>
            <h2
              className="mt-3 font-display text-[clamp(1.9rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Seven core pillars of digital asset literacy.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-slate-400">
            Select any learning card to open its structured breakdown, key concepts, and
            quick self-check question.
          </p>
        </Reveal>

        {/* Asymmetric bento grid for all 7 required learning cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {LEARNING_TOPICS.map((topic, idx) => {
            const Icon = TOPIC_ICONS[topic.visualKey];
            const isFeatured = idx === 0;
            return (
              <Reveal
                key={topic.id}
                delay={idx * 0.04}
                className={isFeatured ? 'sm:col-span-2 lg:col-span-2' : ''}
              >
                <button
                  type="button"
                  onClick={() => onSelectTopic(topic)}
                  className="glass-surface-interactive group flex h-full w-full flex-col justify-between rounded-2xl p-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-400"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-300 transition-colors group-hover:border-blue-400/45 group-hover:bg-blue-500/15">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="font-mono text-xs tabular-nums text-slate-400">
                          {topic.index}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="h-5 w-5 text-slate-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-300"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-6 text-xs text-slate-400">
                      <span>{topic.level}</span>
                      <span className="mx-2 text-slate-600" aria-hidden="true">
                        ·
                      </span>
                      <span>{topic.estimatedRead}</span>
                    </p>

                    <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-white">
                      {topic.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {topic.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs font-medium text-blue-300 group-hover:text-blue-200">
                    <span>Open learning guide</span>
                    <span className="text-slate-500">{topic.keyConcepts.length} concepts</span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
