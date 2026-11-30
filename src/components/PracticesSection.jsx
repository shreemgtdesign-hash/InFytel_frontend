import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X, Check } from 'lucide-react';
import customSoftwareImg from '../assets/01-custom-software-development 1.png';
import websiteDevImg from '../assets/02-website-development 1.png';
import mobileAppImg from '../assets/03-mobile-app-development 1.png';
import seoMarketingImg from '../assets/04-seo-digital-marketing 1.png';

const SERVICE_CARDS = [
  {
    id: 'custom-service',
    title: 'Custom Service Development',
    description:
      'Conversational AI, process automation and intelligent workflows that free your people for higher-value work.',
    image: customSoftwareImg,
    floatDelay: '0s',
  },
  {
    id: 'website-development',
    title: 'Website Development',
    description:
      'Responsive corporate websites, customer portals and web platforms with strong UX, SEO and security foundations.',
    image: websiteDevImg,
    floatDelay: '0.7s',
  },
  {
    id: 'mobile-app-development',
    title: 'Mobile App Development',
    description:
      'Native and cross-platform iOS and Android apps designed around real customer and employee journeys.',
    image: mobileAppImg,
    floatDelay: '1.4s',
  },
  {
    id: 'seo-digital-marketing',
    title: 'SEO & Digital Marketing',
    description:
      'Strategic SEO, social, paid media and content campaigns that grow your brand and pipeline.',
    image: seoMarketingImg,
    floatDelay: '2.1s',
  },
];

export default function PracticesSection({ data, onNavigate, onOpenQuote }) {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [showAllModal, setShowAllModal] = useState(false);

  const practices = data?.practices || [];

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

  const handleAllServices = () => {
    if (onNavigate) {
      onNavigate('services');
    } else if (practices.length > 0) {
      setShowAllModal(true);
    } else if (onOpenQuote) {
      onOpenQuote('All Services & Practices Inquiry');
    }
  };

  return (
    <section
      id="practices-section"
      ref={sectionRef}
      className="relative w-full py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#020610] scroll-mt-24 overflow-hidden select-none"
    >
      {/* Subtle right-side midnight-navy radial ambience */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 55% 75% at 88% 45%, rgba(12, 34, 70, 0.44) 0%, transparent 72%)',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* =========================================================
            1. HEADER ROW
           ========================================================= */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div
            className={`max-w-2xl transition-all duration-700 ${revealEase} ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E12C2C] shadow-[0_0_8px_#E12C2C]" />
              <span className="text-[11px] font-semibold text-[#5E8BB6] uppercase tracking-[0.22em] font-mono">
                OFFERINGS &amp; CAPABILITIES
              </span>
            </div>

            {/* 2-Line Headline matching design */}
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-white tracking-[-0.02em] leading-[1.16] mb-4">
              Seven practices. 41 <br />
              Solutions. <span className="text-[#18A4E0]">One Partner</span>
            </h2>

            {/* Subtitle */}
            <p className="text-slate-300/80 text-xs sm:text-[13.5px] leading-[1.68] max-w-xl">
              From AI chatbots to anti-money laundering and zero-trust networks &mdash; everything{' '}
              <br className="hidden sm:inline" />
              you need to compete in a digital-first economy.
            </p>
          </div>

          {/* Right White Pill CTA */}
          <div
            className={`transition-all duration-700 delay-150 ${revealEase} ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            <button
              type="button"
              onClick={handleAllServices}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-slate-100 text-slate-900 font-semibold text-xs sm:text-[13px] shadow-[0_6px_24px_rgba(255,255,255,0.14)] active:scale-95 transition-all group shrink-0"
            >
              <span>All services</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* =========================================================
            2. FOUR ANIMATED 3D SERVICE CARDS
           ========================================================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICE_CARDS.map((card, idx) => (
            <div
              key={card.id}
              style={{ transitionDelay: inView ? `${idx * 110}ms` : '0ms' }}
              onClick={() => onOpenQuote && onOpenQuote(card.title)}
              className={`group relative rounded-2xl p-4 sm:p-5 bg-gradient-to-b from-[#0A1326] to-[#060C19] border border-white/[0.08] hover:border-[#18A4E0]/50 shadow-[0_12px_32px_rgba(0,0,0,0.45)] hover:shadow-[0_22px_48px_rgba(24,164,224,0.18)] hover:-translate-y-2 transition-all duration-700 flex flex-col justify-between cursor-pointer overflow-hidden ${revealEase} ${
                inView
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 translate-y-9 scale-[0.96]'
              }`}
            >
              {/* Top Glowing Edge Bar on Hover */}
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div>
                {/* 3D Pedestal Image Container */}
                <div className="relative rounded-xl overflow-hidden bg-[#040B1A] border border-white/[0.05] aspect-[972/1004] mb-5">
                  {/* Ambient Cyan Spotlight Behind Pedestal */}
                  <div
                    className="absolute inset-0 opacity-25 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 48%, rgba(24, 164, 224, 0.28) 0%, transparent 72%)',
                    }}
                  />

                  {/* Specular Light Sheen Sweep on Hover */}
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/[0.08] to-transparent pointer-events-none z-20" />

                  {/* Floating 3D Image */}
                  <img
                    src={card.image}
                    alt={card.title}
                    style={{ animationDelay: card.floatDelay }}
                    className="relative z-10 w-full h-full object-cover animate-service-pedestal-float group-hover:scale-[1.06] transition-transform duration-500 ease-out"
                  />
                </div>

                {/* Card Title */}
                <h3 className="text-lg sm:text-[19px] font-bold text-white tracking-tight leading-snug mb-2.5 group-hover:text-sky-100 transition-colors">
                  {card.title}
                </h3>

                {/* Card Description */}
                <p className="text-xs text-slate-400 leading-[1.65]">
                  {card.description}
                </p>
              </div>

              {/* Bottom CTA Link */}
              <div className="mt-5 pt-1 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#18A4E0] group-hover:text-[#38BDF8] transition-colors">
                  <span>Explore Service</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* =========================================================
          3. ALL SERVICES OVERVIEW MODAL (Triggered by "All services ↗")
         ========================================================= */}
      {showAllModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-4xl bg-[#070E20] text-white rounded-3xl p-6 sm:p-8 border border-white/15 shadow-2xl my-8 max-h-[88vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setShowAllModal(false)}
              aria-label="Close services overview"
              className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E12C2C]" />
              <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#5E8BB6]">
                ALL PRACTICES &amp; SOLUTIONS
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-6">
              Our 7 Core Enterprise Practices
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {practices.map((p, idx) => (
                <div
                  key={p.id || idx}
                  className="rounded-2xl p-5 bg-white/[0.03] border border-white/10 hover:border-[#18A4E0]/45 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono font-bold text-[#18A4E0]">
                        {p.code || `0${idx + 1}`}
                      </span>
                      {p.badge && (
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/5 text-slate-300 border border-white/10">
                          {p.badge}
                        </span>
                      )}
                    </div>
                    <h4 className="text-base font-bold text-white mb-1.5">{p.name}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed mb-3">
                      {p.description || p.tagline}
                    </p>
                    {Array.isArray(p.solutions) && p.solutions.length > 0 && (
                      <div className="space-y-1 pt-2 border-t border-white/5">
                        {p.solutions.slice(0, 3).map((sol, sIdx) => (
                          <div key={sol.id || sIdx} className="flex items-center gap-1.5 text-[11px] text-slate-300">
                            <Check className="w-3 h-3 text-[#18A4E0] shrink-0" />
                            <span>{sol.name}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setShowAllModal(false);
                      onOpenQuote && onOpenQuote(`Inquiry: ${p.name}`);
                    }}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#18A4E0] hover:text-[#38BDF8] w-fit"
                  >
                    <span>Request consultation</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
