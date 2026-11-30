import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';

const DEFAULT_STAGES = [
  {
    stageNumber: 1,
    code: '01',
    title: 'Discover',
    tag: 'REQUIREMENTS & SUCCESS METRICS',
    description:
      'We immerse ourselves in your business — goals, constraints, users and existing systems — to define the real problem worth solving.',
  },
  {
    stageNumber: 2,
    code: '02',
    title: 'Design',
    tag: 'SOLUTION ARCHITECTURE & ROADMAP',
    description:
      'Our architects map the right mix of solutions, integrations and security controls into a clear, phased roadmap.',
  },
  {
    stageNumber: 3,
    code: '03',
    title: 'Build & integrate',
    tag: 'WORKING, INTEGRATED SOLUTION',
    description:
      'Certified engineers configure, develop and integrate in agile sprints, with you reviewing progress every step of the way.',
  },
  {
    stageNumber: 4,
    code: '04',
    title: 'Test & launch',
    tag: 'GO-LIVE & USER ADOPTION',
    description:
      'Rigorous functional, performance and security testing precedes a controlled go-live with training for your teams.',
  },
  {
    stageNumber: 5,
    code: '05',
    title: 'Support & optimise',
    tag: 'MEASURABLE, ONGOING ROI',
    description:
      '24/7 monitoring, SLAs and continuous improvement keep your solution delivering value long after launch.',
  },
];

export default function ExcellenceFramework({ onOpenQuote }) {
  const stages = DEFAULT_STAGES;
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);
  const stepRefs = useRef([]);
  const nodeRefs = useRef([]);

  const [activeStage, setActiveStage] = useState(1);
  const [lineMetrics, setLineMetrics] = useState({ top: 20, totalHeight: 0, fillHeight: 0 });
  const [headerVisible, setHeaderVisible] = useState(false);

  // Entrance observer for left intro column
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setHeaderVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHeaderVisible(true);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  // Real-time scroll tracking along the 5 stage cards & vertical track line
  useEffect(() => {
    let rafId = null;

    const updateScrollTracking = () => {
      rafId = null;
      const timelineEl = timelineRef.current;
      if (!timelineEl) return;

      const timelineRect = timelineEl.getBoundingClientRect();
      const firstNode = nodeRefs.current[0];
      const lastNode = nodeRefs.current[stages.length - 1];
      if (!firstNode || !lastNode) return;

      const firstRect = firstNode.getBoundingClientRect();
      const lastRect = lastNode.getBoundingClientRect();

      const trackTop = firstRect.top + firstRect.height / 2 - timelineRect.top;
      const trackBottom = lastRect.top + lastRect.height / 2 - timelineRect.top;
      const totalHeight = Math.max(0, trackBottom - trackTop);

      // Focal reading line inside viewport (~42% from top)
      const focalY = window.innerHeight * 0.42;

      // Determine active stage (last step whose card top has crossed or is closest above focalY)
      let currentStage = 1;
      for (let i = 0; i < stages.length; i++) {
        const card = stepRefs.current[i];
        if (!card) continue;
        const cardRect = card.getBoundingClientRect();
        const cardTriggerY = cardRect.top + cardRect.height * 0.28;
        if (cardTriggerY <= focalY) {
          currentStage = stages[i].stageNumber;
        }
      }

      // Continuous interpolation for the red tracking line height between consecutive nodes
      const nodeCentersViewport = nodeRefs.current.map((n) => {
        if (!n) return 0;
        const r = n.getBoundingClientRect();
        return r.top + r.height / 2;
      });

      let fillOffsetFromFirst = 0;
      if (focalY <= nodeCentersViewport[0]) {
        fillOffsetFromFirst = 0;
      } else if (focalY >= nodeCentersViewport[stages.length - 1]) {
        fillOffsetFromFirst = totalHeight;
      } else {
        for (let i = 0; i < stages.length - 1; i++) {
          const yA = nodeCentersViewport[i];
          const yB = nodeCentersViewport[i + 1];
          if (focalY >= yA && focalY <= yB) {
            const localFrac = yB > yA ? (focalY - yA) / (yB - yA) : 0;
            const distA = yA - nodeCentersViewport[0];
            const distB = yB - nodeCentersViewport[0];
            fillOffsetFromFirst = distA + localFrac * (distB - distA);
            break;
          }
        }
      }

      // Snap/ensure fill at least reaches the active stage center
      const activeNodeViewport = nodeCentersViewport[currentStage - 1] ?? nodeCentersViewport[0];
      const minFillForActive = Math.max(0, activeNodeViewport - nodeCentersViewport[0]);
      const clampedFill = Math.min(totalHeight, Math.max(fillOffsetFromFirst, minFillForActive));

      setActiveStage(currentStage);
      setLineMetrics({
        top: trackTop,
        totalHeight,
        fillHeight: clampedFill,
      });
    };

    const onScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateScrollTracking);
    };

    updateScrollTracking();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [stages]);

  const handleStageClick = (idx) => {
    const cardEl = stepRefs.current[idx];
    setActiveStage(stages[idx].stageNumber);
    if (cardEl) {
      cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const activeStageObj = stages.find((s) => s.stageNumber === activeStage) || stages[0];

  // Circular SVG progress ring calculations (radius = 25, circumference ~ 157.08)
  const ringRadius = 25;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringProgress = activeStage / stages.length;
  const ringDashOffset = ringCircumference * (1 - ringProgress);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#030916] select-none"
    >
      {/* Subtle radial navy-blue atmosphere on right */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 52% 72% at 88% 45%, rgba(12, 34, 68, 0.45) 0%, transparent 72%)',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* =========================================================
              LEFT STICKY COLUMN: HEADING + LIVE STAGE RING + CTA
             ========================================================= */}
          <div
            className={`lg:col-span-5 lg:sticky lg:top-28 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E12C2C] shadow-[0_0_8px_#E12C2C]" />
              <span className="text-[11px] font-semibold text-[#5E8BB6] uppercase tracking-[0.22em] font-mono">
                HOW WE CONCEPTUALIZE,  DESIGN AND DELIVER?
              </span>
            </div>

            {/* 4-line Headline matching design */}
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-white tracking-[-0.02em] leading-[1.16] mb-5">
              From complex <br />
              requirements <br />
              to <span className="text-[#18A4E0]">functional</span> <br />
              <span className="text-[#18A4E0]">excellence</span>
            </h2>

            {/* Description */}
            <p className="text-slate-300/80 text-xs sm:text-[13.5px] leading-[1.68] max-w-sm mb-8">
              A proven five-stage model that turns ambitious goals into secure, working
              solutions &mdash; on time and fully supported.
            </p>

            {/* Left Circular Progress Ring + Active Stage Text */}
            <div className="flex items-center gap-4 mb-8">
              <div className="relative w-16 h-16 flex items-center justify-center shrink-0">
                {/* Soft Red Radial Halo Behind Ring */}
                <div
                  className="absolute inset-1 rounded-full blur-md pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 25%, rgba(239, 68, 68, 0.28) 0%, rgba(185, 28, 28, 0.1) 50%, transparent 78%)',
                  }}
                />

                <svg className="w-full h-full -rotate-90 overflow-visible relative z-10" viewBox="0 0 64 64">
                  <defs>
                    <linearGradient id="stageTrackGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="rgba(255, 255, 255, 0.96)" />
                      <stop offset="55%" stopColor="rgba(226, 232, 240, 0.8)" />
                      <stop offset="100%" stopColor="rgba(148, 163, 184, 0.35)" />
                    </linearGradient>
                    <linearGradient id="stageRingRedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FF5247" />
                      <stop offset="50%" stopColor="#E12C2C" />
                      <stop offset="100%" stopColor="#7F1D1D" />
                    </linearGradient>
                  </defs>

                  {/* Gradient White Base Ring Track */}
                  <circle
                    cx="32"
                    cy="32"
                    r={ringRadius}
                    fill="none"
                    stroke="url(#stageTrackGrad)"
                    strokeWidth="4.5"
                  />
                  {/* Gradient Crimson Red Progress Arc */}
                  <circle
                    cx="32"
                    cy="32"
                    r={ringRadius}
                    fill="none"
                    stroke="url(#stageRingRedGrad)"
                    strokeWidth="4.8"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringDashOffset}
                    className="transition-all duration-500 ease-out"
                    style={{
                      filter: 'drop-shadow(0 0 8px rgba(239, 68, 68, 0.72))',
                    }}
                  />
                </svg>

                {/* Stage Code inside Circle */}
                <span className="absolute z-10 text-xs font-mono font-bold text-white tracking-wider">
                  {activeStageObj.code}
                </span>
              </div>

              <div>
                <span className="block text-[11px] text-slate-400 font-medium mb-0.5">
                  Current stage
                </span>
                <span
                  key={activeStageObj.code}
                  className="block text-sm sm:text-base font-bold text-white tracking-tight transition-all duration-300"
                >
                  {activeStageObj.title}
                </span>
              </div>
            </div>

            {/* Red Pill CTA Button */}
            <button
              type="button"
              onClick={() => onOpenQuote && onOpenQuote('Framework Discovery Call')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#DF2B2B] hover:bg-[#C62020] text-white text-xs sm:text-[13px] font-semibold shadow-[0_8px_24px_rgba(223,43,43,0.4)] hover:shadow-[0_10px_30px_rgba(223,43,43,0.6)] active:scale-95 transition-all group"
            >
              <span>Start your project</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* =========================================================
              RIGHT COLUMN: 5-STEP SCROLL-TRACKED VERTICAL TIMELINE
             ========================================================= */}
          <div ref={timelineRef} className="lg:col-span-7 relative">
            {/* Base Unvisited Track (White/Light Line connecting nodes 01 -> 05) */}
            {lineMetrics.totalHeight > 0 && (
              <>
                <div
                  className="absolute left-[19px] w-[2px] bg-white/80 pointer-events-none"
                  style={{
                    top: `${lineMetrics.top}px`,
                    height: `${lineMetrics.totalHeight + 28}px`,
                  }}
                />
                {/* Live Scroll-Driven Crimson Red Tracking Line */}
                <div
                  className="absolute left-[18.5px] w-[3px] bg-[#DF2B2B] pointer-events-none transition-[height] duration-150 ease-out"
                  style={{
                    top: `${lineMetrics.top}px`,
                    height: `${lineMetrics.fillHeight}px`,
                    boxShadow: '0 0 12px rgba(223, 43, 43, 0.7)',
                  }}
                />
              </>
            )}

            <div className="space-y-4 sm:space-y-5 relative z-10">
              {stages.map((st, idx) => {
                const isCompleted = st.stageNumber < activeStage;
                const isActive = st.stageNumber === activeStage;

                return (
                  <div
                    key={st.stageNumber}
                    ref={(el) => {
                      stepRefs.current[idx] = el;
                    }}
                    onClick={() => handleStageClick(idx)}
                    className="flex items-start gap-4 sm:gap-5 cursor-pointer group"
                  >
                    {/* Timeline Node Circle */}
                    <div
                      ref={(el) => {
                        nodeRefs.current[idx] = el;
                      }}
                      className={`mt-6 w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-xs font-mono font-bold transition-all duration-300 ${
                        isCompleted
                          ? 'bg-[#00A3E0] text-white shadow-[0_0_18px_rgba(0,163,224,0.5)] scale-100'
                          : isActive
                            ? 'bg-gradient-to-br from-[#FF4D42] via-[#E12C2C] to-[#B91C1C] text-white shadow-[0_0_20px_rgba(223,43,43,0.65)] scale-105'
                            : 'bg-white text-slate-800 shadow-sm group-hover:scale-105'
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="w-4 h-4 stroke-[3]" />
                      ) : (
                        <span>{st.code}</span>
                      )}
                    </div>

                    {/* Step Card */}
                    <div
                      className={`flex-1 rounded-2xl p-5 sm:p-6 transition-all duration-300 border ${
                        isCompleted
                          ? 'bg-[#121C32]/90 border-[#18A4E0]/45 shadow-[0_8px_24px_rgba(0,0,0,0.3)]'
                          : isActive
                            ? 'bg-[#151B2E] border-white/[0.14] shadow-[0_14px_34px_rgba(0,0,0,0.45)]'
                            : 'bg-[#13192A]/95 border-white/[0.06] hover:border-white/[0.12]'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                        <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                          {st.title}
                        </h3>

                        {/* Right Tag Pill */}
                        <span
                          className={`px-3 py-1 rounded-full text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.12em] font-semibold transition-colors duration-300 ${
                            isActive
                              ? 'bg-[#4B1D24]/90 text-[#F87171] border border-red-500/25'
                              : isCompleted
                                ? 'bg-white/[0.08] text-slate-300 border border-white/[0.08]'
                                : 'bg-white/[0.06] text-slate-400 border border-white/[0.05]'
                          }`}
                        >
                          {st.tag}
                        </span>
                      </div>

                      <p className="text-xs sm:text-[13px] text-slate-400 leading-[1.65]">
                        {st.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
