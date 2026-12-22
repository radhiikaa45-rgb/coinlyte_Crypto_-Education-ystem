import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, X, BookOpen } from 'lucide-react';
import type { CourseItem, LearningTopic } from '../data/content';
import { ProceduralCryptoVisual } from './ui/MediaThumb';

interface TopicGuideModalProps {
  topic: LearningTopic | null;
  onClose: () => void;
  onExploreCourses: () => void;
}

export function TopicGuideModal({
  topic,
  onClose,
  onExploreCourses,
}: TopicGuideModalProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  useEffect(() => {
    setSelectedAnswer(null);
  }, [topic?.id]);

  useEffect(() => {
    if (!topic) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [topic, onClose]);

  const isCorrect =
    topic !== null && selectedAnswer !== null && selectedAnswer === topic.quiz.correctIndex;

  return (
    <AnimatePresence>
      {topic && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="topic-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#02040A]/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/[0.14] bg-[#090F21] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-6 py-5">
              <div>
                <p className="text-xs text-slate-400">
                  <span className="font-mono text-blue-400">{topic.index}</span>
                  <span className="mx-2 text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span>{topic.level}</span>
                  <span className="mx-2 text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span>{topic.estimatedRead}</span>
                </p>
                <h2
                  id="topic-modal-title"
                  className="mt-1 font-display text-2xl font-semibold tracking-tight text-white"
                >
                  {topic.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close guide"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.12] text-slate-300 cursor-pointer hover:bg-white/[0.08] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-6 py-6 space-y-6">
              <div className="overflow-hidden rounded-xl border border-white/[0.08]">
                <ProceduralCryptoVisual
                  visualKey={topic.visualKey}
                  variant="compact"
                  className="aspect-[16/8] w-full"
                />
              </div>

              <p className="text-sm leading-relaxed text-slate-300">{topic.overview}</p>

              {/* Key concepts */}
              <div>
                <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                  <BookOpen className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  Core Concepts
                </h3>
                <div className="mt-3 divide-y divide-white/[0.07] rounded-xl border border-white/[0.08] bg-[#05070E]/60">
                  {topic.keyConcepts.map((concept) => (
                    <div key={concept.term} className="p-4">
                      <p className="text-sm font-semibold text-blue-200">{concept.term}</p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-300">
                        {concept.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive quick self-check */}
              <div className="rounded-xl border border-blue-400/25 bg-blue-500/[0.08] p-5">
                <p className="text-xs font-medium text-blue-200">Quick self-check</p>
                <p className="mt-1.5 text-sm font-medium text-white">{topic.quiz.question}</p>
                <div className="mt-4 grid gap-2">
                  {topic.quiz.options.map((opt, idx) => {
                    const chosen = selectedAnswer === idx;
                    const rightOption = idx === topic.quiz.correctIndex;
                    let stateClass =
                      'border-white/[0.12] bg-[#05070E]/60 text-slate-200 hover:border-blue-400/40';
                    if (selectedAnswer !== null) {
                      if (rightOption) {
                        stateClass = 'border-emerald-400/60 bg-emerald-500/15 text-emerald-100';
                      } else if (chosen && !rightOption) {
                        stateClass = 'border-rose-400/60 bg-rose-500/15 text-rose-100';
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSelectedAnswer(idx)}
                        className={`min-h-[42px] rounded-lg border px-4 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${stateClass}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {selectedAnswer !== null && (
                  <p className="mt-3 text-xs leading-relaxed text-slate-200">
                    <span className={isCorrect ? 'font-semibold text-emerald-300' : 'font-semibold text-amber-300'}>
                      {isCorrect ? 'Correct — ' : 'Review note — '}
                    </span>
                    {topic.quiz.explanation}
                  </p>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] bg-[#060B18] px-6 py-4">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[42px] rounded-lg border border-white/[0.14] px-5 py-2 text-xs font-semibold text-slate-200 cursor-pointer hover:bg-white/[0.06]"
              >
                Close Guide
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onExploreCourses();
                }}
                className="min-h-[42px] rounded-lg bg-gradient-to-r from-blue-600 to-sky-500 px-5 py-2 text-xs font-semibold text-white cursor-pointer hover:from-blue-500 hover:to-sky-400"
              >
                Explore Related Courses
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface EnrollModalProps {
  course: CourseItem | null;
  onClose: () => void;
}

export function EnrollModal({ course, onClose }: EnrollModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setName('');
    setEmail('');
    setError('');
    setSubmitted(false);
  }, [course?.id]);

  useEffect(() => {
    if (!course) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [course, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {course && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enroll-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#02040A]/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-white/[0.14] bg-[#090F21] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-6 py-5">
              <div>
                <p className="text-xs text-slate-400">
                  <span className="text-blue-300">{course.category}</span>
                  <span className="mx-2 text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span>{course.duration}</span>
                  <span className="mx-2 text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono text-slate-200">{course.priceLabel}</span>
                </p>
                <h2
                  id="enroll-modal-title"
                  className="mt-1 font-display text-xl font-semibold text-white"
                >
                  {course.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close enrollment dialog"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.12] text-slate-300 cursor-pointer hover:bg-white/[0.08]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              {submitted ? (
                <div className="py-4 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-blue-400" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-xl font-semibold text-white">
                    Interest recorded locally
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Thank you, {name}. Pricing and checkout are intentionally left as
                    editable placeholders. Connect this modal to your course host or payment
                    gateway before publishing live.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 min-h-[42px] rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-2 text-sm font-semibold text-white cursor-pointer hover:from-blue-500 hover:to-sky-400"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <>
                  <p className="text-sm leading-relaxed text-slate-300">
                    What you will learn:
                  </p>
                  <ul className="mt-3 space-y-1.5 text-sm text-slate-200">
                    {course.outcomes.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                    <div>
                      <label htmlFor="enroll-name" className="block text-xs font-medium text-slate-200">
                        Your Name
                      </label>
                      <input
                        id="enroll-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/[0.14] bg-[#05070E]/85 px-4 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="enroll-email" className="block text-xs font-medium text-slate-200">
                        Email Address
                      </label>
                      <input
                        id="enroll-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/[0.14] bg-[#05070E]/85 px-4 py-2 text-sm text-white placeholder:text-slate-500 focus:border-blue-400 focus:outline-none"
                      />
                    </div>
                    {error && (
                      <p className="text-xs text-rose-300" role="alert">
                        {error}
                      </p>
                    )}
                    <button
                      type="submit"
                      className="min-h-[46px] w-full rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-5 py-2.5 text-sm font-semibold text-white cursor-pointer hover:from-blue-500 hover:to-sky-400"
                    >
                      Request Enrollment Details
                    </button>
                  </form>
                  <p className="mt-4 text-xs text-slate-400">
                    Enrollment link & tuition are editable placeholders inside{' '}
                    <span className="font-mono text-slate-300">src/data/content.ts</span>.
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export interface PlaceholderInfo {
  label: string;
  configPath: string;
  currentValue: string;
}

interface PlaceholderLinkModalProps {
  info: PlaceholderInfo | null;
  onClose: () => void;
}

export function PlaceholderLinkModal({ info, onClose }: PlaceholderLinkModalProps) {
  useEffect(() => {
    if (!info) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [info, onClose]);

  return (
    <AnimatePresence>
      {info && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="placeholder-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#02040A]/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md rounded-2xl border border-white/[0.14] bg-[#090F21] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5 text-blue-300">
                <Info className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h2
                  id="placeholder-modal-title"
                  className="font-display text-lg font-semibold text-white"
                >
                  Editable Link Placeholder
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close notice"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.12] text-slate-300 cursor-pointer hover:bg-white/[0.08]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              <span className="font-medium text-white">{info.label}</span> is currently set
              to a placeholder URL so no fabricated account is linked.
            </p>
            <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#05070E]/80 p-3.5 text-xs">
              <p className="text-slate-400">Edit location</p>
              <p className="mt-1 font-mono text-blue-300">{info.configPath}</p>
              <p className="mt-2 break-all font-mono text-slate-400">{info.currentValue}</p>
            </div>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] rounded-xl bg-blue-600 px-5 py-2 text-xs font-semibold text-white cursor-pointer hover:bg-blue-500"
              >
                Got it
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
