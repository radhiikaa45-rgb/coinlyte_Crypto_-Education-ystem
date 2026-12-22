import { useState } from 'react';
import { motion } from 'framer-motion';
import { MARKET_CYCLE_PHASES } from '../data/content';

/**
 * Interactive educational visualization illustrating the four classic
 * cryptocurrency market cycle phases. Explicitly labeled as illustrative only.
 */
export function MarketCycleChart() {
  const [activeId, setActiveId] = useState<string>(MARKET_CYCLE_PHASES[1].id);
  const activePhase =
    MARKET_CYCLE_PHASES.find((phase) => phase.id === activeId) ?? MARKET_CYCLE_PHASES[0];

  const curvePath =
    'M 40 202 C 110 200, 150 176, 200 162 C 260 144, 300 100, 360 72 C 415 46, 468 38, 520 56 C 578 76, 616 146, 678 166 C 722 180, 748 168, 768 158';
  const fillPath = `${curvePath} L 768 232 L 40 232 Z`;

  return (
    <div className="glass-surface rounded-2xl p-6 md:p-8">
      <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide text-blue-300">
            Interactive concept model
          </p>
          <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-white md:text-2xl">
            How crypto market cycles typically evolve
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Illustrative curve · Educational reference only
        </p>
      </div>

      {/* Phase selector tabs (functional buttons) */}
      <div
        role="tablist"
        aria-label="Market cycle phases"
        className="mt-5 flex flex-wrap gap-1.5 rounded-xl bg-[#05070E]/70 p-1.5 border border-white/[0.07]"
      >
        {MARKET_CYCLE_PHASES.map((phase) => {
          const isActive = phase.id === activePhase.id;
          return (
            <button
              key={phase.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(phase.id)}
              className={`min-h-[38px] flex-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-blue-600/90 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
              }`}
            >
              {phase.label}
            </button>
          );
        })}
      </div>

      {/* Animated SVG chart */}
      <div className="mt-6 w-full overflow-hidden rounded-xl border border-white/[0.06] bg-[#05070E]/75 px-3 py-4 sm:px-5">
        <svg
          viewBox="0 0 800 246"
          className="h-auto w-full"
          role="img"
          aria-label="Illustrative four-phase cryptocurrency market cycle diagram"
        >
          <defs>
            <linearGradient id="cycleStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="52%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>
            <linearGradient id="cycleArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.32" />
              <stop offset="65%" stopColor="#93C5FD" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#05070E" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Subtle horizontal reference grid */}
          {[56, 112, 168, 224].map((y) => (
            <line
              key={y}
              x1="40"
              y1={y}
              x2="768"
              y2={y}
              stroke="rgba(148,163,184,0.09)"
              strokeDasharray="3 6"
            />
          ))}

          {/* Filled curve area */}
          <path d={fillPath} fill="url(#cycleArea)" />

          {/* Main glowing curve */}
          <motion.path
            d={curvePath}
            fill="none"
            stroke="url(#cycleStroke)"
            strokeWidth="3.25"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0.4 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Interactive phase nodes */}
          {MARKET_CYCLE_PHASES.map((phase) => {
            const cx = (phase.xPercent / 100) * 760 + 20;
            const cy = (phase.yPercent / 100) * 212 + 12;
            const isSelected = phase.id === activePhase.id;
            return (
              <g
                key={phase.id}
                onClick={() => setActiveId(phase.id)}
                className="cursor-pointer"
              >
                {isSelected && (
                  <line
                    x1={cx}
                    y1={cy}
                    x2={cx}
                    y2="232"
                    stroke="rgba(96,165,250,0.45)"
                    strokeWidth="1.25"
                    strokeDasharray="4 4"
                  />
                )}
                {isSelected && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r="13"
                    fill="rgba(59,130,246,0.22)"
                    stroke="rgba(96,165,250,0.6)"
                    strokeWidth="1"
                  />
                )}
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSelected ? 6 : 4.5}
                  fill={isSelected ? '#FFFFFF' : '#60A5FA'}
                  stroke="#05070E"
                  strokeWidth="2"
                />
                <text
                  x={cx}
                  y={Math.max(22, cy - 18)}
                  textAnchor="middle"
                  fill={isSelected ? '#F8FAFC' : '#94A3B8'}
                  fontSize="12"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fontWeight={isSelected ? 600 : 400}
                >
                  {phase.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected phase explanation */}
      <div className="mt-5 grid gap-4 md:grid-cols-[1.5fr_1fr] md:items-start">
        <div>
          <p className="text-xs font-mono tabular-nums text-sky-200">
            {activePhase.timeframeLabel} · {activePhase.label}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-300 max-w-2xl">
            {activePhase.description}
          </p>
        </div>
        <div className="rounded-xl border border-white/[0.08] bg-[#070C1B]/80 p-4">
          <p className="text-xs font-medium text-blue-300">Educational focus</p>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
            {activePhase.focusPoint}
          </p>
        </div>
      </div>
    </div>
  );
}
