import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { COURSES, type CourseCategory, type CourseItem } from '../data/content';
import { MediaThumb } from './ui/MediaThumb';
import { Reveal } from './ui/MotionPrimitives';

const CATEGORIES: CourseCategory[] = ['All', 'Beginner', 'Advanced'];

interface CoursesSectionProps {
  onEnroll: (course: CourseItem) => void;
}

export function CoursesSection({ onEnroll }: CoursesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory>('All');
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(null);

  const filteredCourses =
    selectedCategory === 'All'
      ? COURSES
      : COURSES.filter((course) => course.category === selectedCategory);

  const toggleModules = (id: string) => {
    setExpandedCourseId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="courses"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#070B16] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-blue-300">
              Online Courses
            </p>
            <h2
              className="mt-3 font-display text-[clamp(1.9rem,3.4vw,3rem)] font-semibold leading-[1.12] tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Structured programs built for lasting understanding.
            </h2>
          </div>

          {/* Functional category filter tabs */}
          <div
            role="tablist"
            aria-label="Filter courses by difficulty"
            className="inline-flex items-center gap-1 self-start rounded-xl border border-white/[0.1] bg-[#05070E]/80 p-1 md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white'
                      : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  {category === 'All' ? 'All Courses' : category}
                </button>
              );
            })}
          </div>
        </Reveal>

        <p className="mt-4 text-xs text-slate-400">
          Course prices are intentionally marked as placeholders — update them inside{' '}
          <span className="font-mono text-slate-300">src/data/content.ts</span> before launch.
        </p>

        {/* Course grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredCourses.map((course) => {
              const isExpanded = expandedCourseId === course.id;
              return (
                <motion.article
                  key={course.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="glass-surface flex h-full flex-col overflow-hidden rounded-2xl transition-colors hover:border-blue-400/35"
                >
                  {/* 16:9 Course Thumbnail */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08]">
                    <MediaThumb
                      src={course.imageUrl}
                      alt={`${course.title} illustration`}
                      visualKey={course.visualKey}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#090E1E]/85 to-transparent" />
                  </div>

                  {/* Card body */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-3 text-xs text-slate-400">
                      <span>
                        <span className="font-medium text-blue-300">{course.category}</span>
                        <span className="mx-2 text-slate-600" aria-hidden="true">
                          ·
                        </span>
                        <span>{course.duration}</span>
                      </span>
                      <span className="font-mono tabular-nums text-slate-300">
                        {course.priceLabel}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold leading-snug tracking-tight text-white">
                      {course.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {course.description}
                    </p>

                    {/* Expandable learning modules */}
                    <div className="mt-5 border-t border-white/[0.08] pt-4">
                      <button
                        type="button"
                        onClick={() => toggleModules(course.id)}
                        aria-expanded={isExpanded}
                        className="flex min-h-[36px] w-full items-center justify-between text-xs font-semibold text-slate-200 cursor-pointer hover:text-blue-300"
                      >
                        <span>
                          {isExpanded ? 'Hide syllabus modules' : `View ${course.modules.length} learning modules`}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4 text-blue-400" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
                        )}
                      </button>

                      {isExpanded && (
                        <ul className="mt-3 space-y-2.5 text-xs">
                          {course.modules.map((mod) => (
                            <li
                              key={mod.number}
                              className="flex items-baseline justify-between gap-3 border-b border-white/[0.05] pb-2 last:border-b-0 last:pb-0"
                            >
                              <span className="text-slate-200">
                                <span className="mr-2 font-mono tabular-nums text-blue-400">
                                  {mod.number}
                                </span>
                                {mod.title}
                              </span>
                              <span className="shrink-0 text-slate-400">{mod.lessons}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Footer CTA */}
                    <div className="mt-auto pt-6">
                      <button
                        type="button"
                        onClick={() => onEnroll(course)}
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-5 py-2.5 text-sm font-semibold text-white cursor-pointer transition-all duration-150 hover:from-blue-500 hover:to-sky-400 active:scale-[0.98]"
                      >
                        Enroll Now
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
