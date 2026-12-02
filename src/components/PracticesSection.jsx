import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import customSoftwareImg from '../assets/01-custom-software-development 1.png';
import websiteDevImg from '../assets/02-website-development 1.png';
import mobileAppImg from '../assets/03-mobile-app-development 1.png';
import seoMarketingImg from '../assets/04-seo-digital-marketing 1.png';
import { SERVICES_DEFAULT_DATA } from '../services/api.js';

const LOCAL_IMAGE_FALLBACKS = {
  'custom-service-development': customSoftwareImg,
  'website-development': websiteDevImg,
  'mobile-app-development': mobileAppImg,
  'seo-digital-marketing': seoMarketingImg,
};

function SlidePair({ service, displayIndex, onNavigate, onOpenQuote }) {
  const [imgErr, setImgErr] = useState(false);
  const localFallback = LOCAL_IMAGE_FALLBACKS[service.slug];
  const imgSrc = (!imgErr && service.heroImageUrl) || localFallback;
  const formattedNumber = String(displayIndex + 1).padStart(2, '0');

  const handleOpenDetail = () => {
    if (onNavigate && service.slug) {
      onNavigate('service-detail', null, service.slug);
    } else if (onOpenQuote) {
      onOpenQuote(`Service Inquiry: ${service.name}`);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch">
      {/* LEFT CARD: Fixed-height 3D Service Artwork + Number Badge (zero layout shift) */}
      <div className="lg:col-span-4">
        <div
          onClick={handleOpenDetail}
          className="group relative h-[280px] sm:h-[320px] lg:h-[340px] w-full rounded-2xl overflow-hidden bg-[#040B1A] border border-white/[0.08] hover:border-[#18A4E0]/45 shadow-[0_18px_44px_rgba(0,0,0,0.55)] cursor-pointer transition-colors"
        >
          {/* Number Overlay Top Right (01..41) */}
          <span className="absolute top-3.5 right-5 z-20 text-3xl sm:text-[36px] font-extrabold text-white/35 tracking-tight select-none pointer-events-none">
            {formattedNumber}
          </span>

          {/* Subtle Cyan Pedestal Glow */}
          <div
            className="absolute inset-0 opacity-30 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(24, 164, 224, 0.25) 0%, transparent 72%)',
            }}
          />

          {imgSrc ? (
            <img
              src={imgSrc}
              alt={service.name}
              loading="eager"
              decoding="sync"
              onError={() => {
                if (!imgErr) setImgErr(true);
              }}
              className="absolute inset-0 z-10 w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
            />
          ) : (
            <div className="absolute inset-0 z-10 w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1732] to-[#040B1A] text-[#18A4E0] p-6 text-center">
              <Sparkles className="w-10 h-10 mb-3 opacity-85" />
              <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                {service.practice?.name || 'Infytel Service'}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT CARD: Fixed-height Service Details Card (matches Left Card 340px height) */}
      <div className="lg:col-span-8">
        <div className="h-[280px] sm:h-[310px] lg:h-[340px] w-full rounded-2xl bg-gradient-to-br from-[#0B162C] via-[#060E1E] to-[#02050D] border border-white/[0.1] p-7 sm:p-10 lg:p-12 flex flex-col justify-center shadow-[0_18px_48px_rgba(0,0,0,0.55)] relative overflow-hidden">
          {/* Subtle top-right midnight sheen */}
          <div
            className="absolute right-0 top-0 bottom-0 w-1/2 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 80% 70% at 88% 35%, rgba(24, 164, 224, 0.08) 0%, transparent 75%)',
            }}
          />

          <div className="relative z-10">
            <h3 className="text-xl sm:text-3xl lg:text-[32px] font-extrabold text-white tracking-[-0.02em] leading-snug mb-3.5 line-clamp-2">
              {service.name}
            </h3>

            <p className="text-slate-300/80 text-xs sm:text-sm leading-[1.7] max-w-xl mb-6 line-clamp-3">
              {service.subtitle || service.shortSummary}
            </p>

            {/* Horizontal Divider Line */}
            <div className="w-full h-[1px] bg-white/[0.12] mb-5" />

            <button
              type="button"
              onClick={handleOpenDetail}
              className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-[#18A4E0] hover:text-[#38BDF8] transition-colors group"
            >
              <span>Explore Service</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PracticesSection({ services, onNavigate, onOpenQuote }) {
  const serviceList =
    Array.isArray(services) && services.length > 0
      ? services
      : SERVICES_DEFAULT_DATA.services;

  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  // Carousel state: holds 3000ms, then slides left for 650ms to the next service
  const [activeIdx, setActiveIdx] = useState(0);
  const [outgoingIdx, setOutgoingIdx] = useState(null);
  const [slideDir, setSlideDir] = useState('next'); // 'next' | 'prev'
  const [isPaused, setIsPaused] = useState(false);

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

  // Preload adjacent service images (-1, +1, +2, +3) so slides never flash or wait for image decode
  useEffect(() => {
    if (typeof window === 'undefined' || serviceList.length <= 1) return;
    [-1, 1, 2, 3].forEach((offset) => {
      const targetIdx = (activeIdx + offset + serviceList.length) % serviceList.length;
      const targetSvc = serviceList[targetIdx];
      if (targetSvc?.heroImageUrl) {
        const preloadImg = new window.Image();
        preloadImg.src = targetSvc.heroImageUrl;
      }
    });
  }, [activeIdx, serviceList]);

  // Finish any in-progress slide reliably after 660ms
  useEffect(() => {
    if (outgoingIdx === null) return;
    const doneTimer = setTimeout(() => {
      setOutgoingIdx(null);
    }, 660);
    return () => clearTimeout(doneTimer);
  }, [outgoingIdx]);

  // Hold each service cleanly for 3 seconds, then slide left to the next service
  useEffect(() => {
    if (
      isPaused ||
      outgoingIdx !== null ||
      serviceList.length <= 1 ||
      (typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
    ) {
      return;
    }

    const holdTimer = setTimeout(() => {
      setSlideDir('next');
      setOutgoingIdx(activeIdx);
      setActiveIdx((prev) => (prev + 1) % serviceList.length);
    }, 3000);

    return () => clearTimeout(holdTimer);
  }, [activeIdx, outgoingIdx, isPaused, serviceList.length]);

  const handleGoPrev = () => {
    if (outgoingIdx !== null || serviceList.length <= 1) return;
    setSlideDir('prev');
    setOutgoingIdx(activeIdx);
    setActiveIdx((prev) => (prev - 1 + serviceList.length) % serviceList.length);
  };

  const handleGoNext = () => {
    if (outgoingIdx !== null || serviceList.length <= 1) return;
    setSlideDir('next');
    setOutgoingIdx(activeIdx);
    setActiveIdx((prev) => (prev + 1) % serviceList.length);
  };

  const revealEase =
    'ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100';

  const prevIdx = (activeIdx - 1 + serviceList.length) % serviceList.length;
  const nextIdx = (activeIdx + 1) % serviceList.length;
  const prevService = serviceList[prevIdx] || serviceList[0];
  const currentService = serviceList[activeIdx] || serviceList[0];
  const nextService = serviceList[nextIdx] || serviceList[0];
  const outgoingService = outgoingIdx !== null ? serviceList[outgoingIdx] : null;
  const isSliding = outgoingIdx !== null && outgoingService;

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
            1. HEADER ROW (Matches Design Copy & Red "All services ↗")
           ========================================================= */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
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
              {serviceList.length} Services. <span className="text-[#18A4E0]">One</span> <br />
              <span className="text-[#18A4E0]">Partner.</span>
            </h2>

            {/* Subtitle */}
            <p className="text-slate-300/80 text-xs sm:text-[13.5px] leading-[1.68] max-w-xl">
              From AI chatbots to anti-money laundering and zero-trust networks &mdash; everything{' '}
              <br className="hidden sm:inline" />
              you need to compete in a digital-first economy.
            </p>
          </div>

          {/* Right Red "All services ↗" Button */}
          <div
            className={`transition-all duration-700 delay-150 ${revealEase} ${
              inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            <button
              type="button"
              onClick={() => onNavigate && onNavigate('services')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#DF2B2B] hover:bg-[#C62020] text-white font-semibold text-xs sm:text-[13px] shadow-[0_6px_22px_rgba(223,43,43,0.38)] hover:shadow-[0_8px_28px_rgba(223,43,43,0.55)] active:scale-95 transition-all group shrink-0"
            >
              <span>All services</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* =========================================================
            2. TWO-CARD LEFT-SLIDING SERVICE SHOWCASE (All 41 Services)
           ========================================================= */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className={`transition-all duration-700 delay-150 ${revealEase} ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="relative overflow-hidden">
            {/* Outgoing Pair sliding smoothly out */}
            {isSliding && (
              <div
                key={`out-${outgoingIdx}`}
                className={`absolute inset-0 z-10 pointer-events-none ${
                  slideDir === 'prev' ? 'animate-slide-out-right' : 'animate-slide-out-left'
                }`}
              >
                <SlidePair
                  service={outgoingService}
                  displayIndex={outgoingIdx}
                  onNavigate={onNavigate}
                  onOpenQuote={onOpenQuote}
                />
              </div>
            )}

            {/* Active Pair (holds 3s, slides in smoothly) */}
            <div
              key={`in-${activeIdx}`}
              className={`relative z-20 ${
                isSliding
                  ? slideDir === 'prev'
                    ? 'animate-slide-in-left'
                    : 'animate-slide-in-right'
                  : ''
              }`}
            >
              <SlidePair
                service={currentService}
                displayIndex={activeIdx}
                onNavigate={onNavigate}
                onOpenQuote={onOpenQuote}
              />
            </div>
          </div>

          {/* 3 Dots Indicator: Before Slide | Active Slide | After Slide */}
          <div className="mt-7 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleGoPrev}
              title={`Previous: ${prevService.name}`}
              aria-label={`Previous service: ${prevService.name}`}
              className="w-2.5 h-2.5 rounded-full bg-white/25 hover:bg-white/60 transition-all duration-300 cursor-pointer"
            />
            <span
              title={`Current: ${currentService.name}`}
              aria-label={`Current service: ${currentService.name}`}
              className="w-7 h-2.5 rounded-full bg-[#18A4E0] shadow-[0_0_12px_rgba(24,164,224,0.75)] transition-all duration-300"
            />
            <button
              type="button"
              onClick={handleGoNext}
              title={`Next: ${nextService.name}`}
              aria-label={`Next service: ${nextService.name}`}
              className="w-2.5 h-2.5 rounded-full bg-white/25 hover:bg-white/60 transition-all duration-300 cursor-pointer"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
