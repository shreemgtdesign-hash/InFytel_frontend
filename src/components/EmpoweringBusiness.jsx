import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, LineChart, Lock, Zap } from 'lucide-react';
import handsImg from '../assets/hands.png';

export default function EmpoweringBusiness({ onNavigate }) {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const revealEase =
    'ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100';

  const pillars = [
    {
      num: '01',
      title: 'Grow revenue',
      description:
        'AI-driven engagement, analytics and digital channels that win and keep customers.',
      icon: LineChart,
    },
    {
      num: '02',
      title: 'Secure operations',
      description:
        'Layered cybersecurity and resilient backup so the business never stops.',
      icon: Lock,
    },
    {
      num: '03',
      title: 'Scale efficiently',
      description:
        'Automation and modern infrastructure that do more with less.',
      icon: Zap,
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#030A18] overflow-hidden select-none"
    >
      {/* Subtle dark obsidian left + midnight navy right ambient background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 55% 75% at 85% 40%, rgba(12, 34, 68, 0.45) 0%, transparent 72%), radial-gradient(ellipse 45% 60% at 15% 75%, rgba(8, 22, 46, 0.38) 0%, transparent 72%)',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* =========================================================
            1. TOP HEADER ROW
           ========================================================= */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-14">
          {/* Left: Badge + 3-line Cyan-Accent Headline */}
          <div
            className={`max-w-xl transition-all duration-700 ${revealEase} ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E12C2C] shadow-[0_0_8px_#E12C2C]" />
              <span className="text-[11px] font-semibold text-[#5E8BB6] uppercase tracking-[0.22em] font-mono">
                EMPOWERING BUSINESSES
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-white tracking-[-0.02em] leading-[1.16]">
              Efficient technology <br />
              is the most <span className="text-[#18A4E0]">powerful</span> <br />
              <span className="text-[#18A4E0]">engine of growth.</span>
            </h2>
          </div>

          {/* Right: Description + "Our story" Red Button */}
          <div
            className={`max-w-md lg:pb-1 transition-all duration-700 delay-150 ${revealEase} ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <p className="text-slate-300/85 text-xs sm:text-[13.5px] leading-[1.68] mb-5">
              We seek out, develop and deploy tailor-made solution&mdash; <br className="hidden sm:inline" />
              in-house or through strategic partnerships &mdash; and serve <br className="hidden sm:inline" />
              them to forward-thinking companies like yours.
            </p>

            <button
              type="button"
              onClick={() => onNavigate && onNavigate('about')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#D92B2B] hover:bg-[#BE2222] text-white text-xs sm:text-[13px] font-semibold shadow-[0_6px_22px_rgba(217,43,43,0.35)] hover:shadow-[0_8px_28px_rgba(217,43,43,0.55)] active:scale-95 transition-all group"
            >
              <span>Our story</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* =========================================================
            2. MAIN GRID: LEFT HANDS VISUAL + RIGHT 2x2 CARDS
           ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Left Column: Partnership Handshake over Holographic Globe */}
          <div
            className={`lg:col-span-6 transition-all duration-[850ms] delay-100 ${revealEase} ${
              inView ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-[0.97]'
            }`}
          >
            <div className="group relative h-full min-h-[290px] sm:min-h-[360px] lg:min-h-[395px] rounded-[24px] overflow-hidden border border-white/[0.08] bg-[#040D1E] shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
              <img
                src={handsImg}
                alt="Enterprise technology partnership handshake over global network"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              {/* Subtle vignette & top sheen for integration */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(ellipse at center, transparent 58%, rgba(3, 10, 24, 0.35) 100%)',
                }}
              />
            </div>
          </div>

          {/* Right Column: 2x2 Grid (01, 02, 03 Dark Cards + Red 60+ Card) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  style={{
                    background: 'linear-gradient(180deg, #1E2336 0%, #12162B 100%)',
                    transitionDelay: inView ? `${140 + idx * 90}ms` : '0ms',
                  }}
                  className={`group rounded-2xl p-6 flex flex-col justify-between min-h-[185px] border border-white/[0.08] hover:border-sky-400/35 shadow-[0_12px_30px_rgba(0,0,0,0.35)] hover:-translate-y-1 transition-all duration-700 ${revealEase} ${
                    inView ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-7 scale-[0.97]'
                  }`}
                >
                  {/* Top Row: Circular Icon + Number */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/[0.1] group-hover:bg-[#18A4E0]/15 group-hover:border-[#18A4E0]/40 flex items-center justify-center text-slate-200 group-hover:text-[#38BDF8] transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 group-hover:text-slate-400 transition-colors">
                      {item.num}
                    </span>
                  </div>

                  {/* Bottom Content */}
                  <div>
                    <h3 className="text-base font-bold text-white mb-2 tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Card 04: Vibrant Red Highlight Card (60+ Trusted Partner) */}
            <div
              style={{
                background: 'linear-gradient(135deg, #F45B49 0%, #E52A26 65%, #D92320 100%)',
                transitionDelay: inView ? '410ms' : '0ms',
              }}
              className={`rounded-2xl p-6 flex flex-col justify-between min-h-[185px] shadow-[0_16px_38px_rgba(229,42,38,0.34)] hover:-translate-y-1 transition-all duration-700 ${revealEase} ${
                inView ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-7 scale-[0.97]'
              }`}
            >
              <div>
                <span className="text-[11px] font-mono uppercase tracking-[0.18em] text-white/90 font-semibold block">
                  TRUSTED PARTNER
                </span>
              </div>

              <div className="mt-6">
                <div className="text-4xl sm:text-[44px] font-extrabold text-white tracking-tight leading-none mb-2.5">
                  60+
                </div>
                <p className="text-xs text-white/90 leading-relaxed max-w-[195px]">
                  banks, fintechs and enterprises served
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
