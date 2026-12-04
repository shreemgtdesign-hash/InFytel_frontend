import React, { useEffect, useRef, useState } from 'react';
import { Search, X, ArrowUpRight, Sparkles } from 'lucide-react';
import bigServiceGearImg from '../assets/big-service-image.png';
import smallServiceGearImg from '../assets/small-service-image.png';
import customSoftwareImg from '../assets/01-custom-software-development 1.png';
import websiteDevImg from '../assets/02-website-development 1.png';
import mobileAppImg from '../assets/03-mobile-app-development 1.png';
import seoMarketingImg from '../assets/04-seo-digital-marketing 1.png';
import { SERVICES_DEFAULT_DATA, getServicesData } from '../services/api.js';

const LOCAL_IMAGE_FALLBACKS = {
  'custom-service-development': customSoftwareImg,
  'website-development': websiteDevImg,
  'mobile-app-development': mobileAppImg,
  'seo-digital-marketing': seoMarketingImg,
};

function ServiceCardMedia({ service }) {
  const [imgErr, setImgErr] = useState(false);
  const fallbackLocal = LOCAL_IMAGE_FALLBACKS[service.slug];
  const imgSrc = (!imgErr && service.heroImageUrl) || fallbackLocal;

  return (
    <div className="relative rounded-xl overflow-hidden bg-[#040B1A] border border-white/[0.05] aspect-[972/1004] mb-4">
      {/* Subtle Ambient Cyan Pedestal Spotlight */}
      <div
        className="absolute inset-0 opacity-20 group-hover:opacity-75 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(24, 164, 224, 0.28) 0%, transparent 72%)',
        }}
      />

      {/* Specular Sheen Sweep on Hover */}
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/[0.08] to-transparent pointer-events-none z-20" />

      {imgSrc ? (
        <img
          src={imgSrc}
          alt={service.name}
          loading="lazy"
          decoding="async"
          onError={() => {
            if (!imgErr) setImgErr(true);
          }}
          className="relative z-10 w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-500 ease-out"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1732] to-[#040B1A] text-[#18A4E0]">
          <Sparkles className="w-8 h-8 mb-2 opacity-80" />
          <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
            {service.practice?.name || 'Infytel Solution'}
          </span>
        </div>
      )}
    </div>
  );
}

export default function ServicesPage({ data, initialPractice = 'all', onNavigate, onOpenQuote }) {
  const [servicesData, setServicesData] = useState(data || SERVICES_DEFAULT_DATA);
  const [searchQuery, setSearchQuery] = useState('');
  const [activePractice, setActivePractice] = useState(initialPractice || 'all');
  const [fetching, setFetching] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [gearRotation, setGearRotation] = useState(0);
  const [isGearTurning, setIsGearTurning] = useState(false);

  const isFirstMount = useRef(true);
  const pulseTimeoutRef = useRef(null);

  const stepGears = () => {
    setGearRotation((prev) => prev + 45);
    setIsGearTurning(true);
    if (pulseTimeoutRef.current) clearTimeout(pulseTimeoutRef.current);
    pulseTimeoutRef.current = setTimeout(() => {
      setIsGearTurning(false);
    }, 1000);
  };

  // Rotate small gear (+45deg) and meshing big gear (-45deg) on load and every 3 seconds
  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const initialKick = setTimeout(stepGears, 850);
    const timer = setInterval(stepGears, 3000);
    return () => {
      clearTimeout(initialKick);
      clearInterval(timer);
      if (pulseTimeoutRef.current) clearTimeout(pulseTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (data && !searchQuery && activePractice === 'all') {
      setServicesData(data);
    }
  }, [data, searchQuery, activePractice]);

  useEffect(() => {
    setActivePractice(initialPractice || 'all');
  }, [initialPractice]);

  // Debounced live API search + practice filter (`GET /api/services?search=...&practice=...`)
  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      if (!searchQuery && activePractice === 'all') return;
    }

    let cancelled = false;
    const timer = setTimeout(async () => {
      setFetching(true);
      try {
        const res = await getServicesData({
          search: searchQuery,
          practice: activePractice,
          page: 1,
          limit: 41,
        });
        if (!cancelled && res?.data) {
          setServicesData(res.data);
        }
      } finally {
        if (!cancelled) setFetching(false);
      }
    }, 260);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [searchQuery, activePractice]);

  const hero = servicesData?.hero || SERVICES_DEFAULT_DATA.hero;
  const filters = servicesData?.filters || SERVICES_DEFAULT_DATA.filters;
  const practices = filters?.practices || SERVICES_DEFAULT_DATA.filters.practices;
  const servicesList = servicesData?.services || [];
  const totalSolutions = hero?.totalActiveServices || 41;

  return (
    <div className="w-full select-none bg-[#020610]">
      {/* =========================================================
          1. DARK CYBER HERO BANNER (Matches Design Wording & Gears Visual)
         ========================================================= */}
      <section className="relative hero-cyber-bg border-b border-white/[0.06] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Column: Eyebrow + 3-Line Headline + Subtitle + Search Bar */}
            <div className="lg:col-span-7">
              <div
                className="flex items-center gap-2.5 mb-4 animate-hero-fade-down"
                style={{ animationDelay: '60ms' }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#E12C2C] shadow-[0_0_8px_#E12C2C]" />
                <span className="text-[11px] font-semibold text-[#5E8BB6] uppercase tracking-[0.22em] font-mono">
                  OUR SERVICES
                </span>
              </div>

              {/* Headline - Exact 3-line two-tone layout from design */}
              <h1
                className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-[-0.02em] leading-[1.16] mb-4 animate-hero-fade-up"
                style={{ animationDelay: '150ms' }}
              >
                <span className="text-white">{totalSolutions} Services. </span>
                <span className="text-[#18A4E0]">Smarter</span> <br />
                <span className="text-[#18A4E0]">Technology. Better</span> <br />
                <span className="text-[#18A4E0]">Outcomes.</span>
              </h1>

              {/* Subtitle matching design phrasing & exact 3-line breaks */}
              <p
                className="text-slate-300/80 text-xs sm:text-[13.5px] leading-[1.68] max-w-[580px] mb-7 animate-hero-fade-up"
                style={{ animationDelay: '240ms' }}
              >
                Infytel Communications Ltd. is an information technology company offering industry-<br className="hidden lg:inline" />
                focused solutions integrated with leading-edge ICT to clients in government, financial <br className="hidden lg:inline" />
                services, real estate, hospitality and beyond.
              </p>

              {/* Hero Search Input Box */}
              <div
                className="max-w-lg animate-hero-fade-up"
                style={{ animationDelay: '330ms' }}
              >
                <div className="relative flex items-center rounded-xl bg-[#0D172B]/90 border border-white/[0.1] focus-within:border-[#18A4E0]/60 shadow-[0_10px_28px_rgba(0,0,0,0.4)] transition-all">
                  <Search className="w-4 h-4 text-slate-500 ml-4 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search e.g. fraud, backup, chatbot, firewall"
                    aria-label="Search services"
                    className="w-full bg-transparent px-3.5 py-3 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="mr-3 p-1 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Dual Gears Banner (Floating, glowing & counter-rotating every 3s) + Two Stat Cards */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div
                onClick={stepGears}
                title="Click to spin gears"
                className="relative w-full max-w-[320px] sm:max-w-[350px] aspect-[1.16/1] mb-4 animate-hero-scale-in cursor-pointer group"
                style={{ animationDelay: '180ms' }}
              >
                {/* Orbital Dashed Ring Behind Gears */}
                <div className="absolute inset-3 rounded-full border border-dashed border-[#18A4E0]/25 animate-spin-slow pointer-events-none" />

                {/* Ambient Cyan Aura Behind Gears (Pulses brighter during turns) */}
                <div
                  className={`absolute inset-4 rounded-full blur-3xl animate-career-orbit-pulse pointer-events-none transition-opacity duration-500 ${
                    isGearTurning ? 'opacity-80' : 'opacity-50 group-hover:opacity-75'
                  }`}
                  style={{
                    background:
                      'radial-gradient(circle, rgba(24, 164, 224, 0.5) 0%, transparent 72%)',
                  }}
                />

                {/* Coupled Floating Assembly so both meshing gears float together */}
                <div className="relative w-full h-full animate-floating transition-transform duration-500 group-hover:scale-[1.04]">
                  {/* Gear Mesh Contact Energy Glow */}
                  <div
                    className={`absolute left-[43%] top-[47%] -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full blur-xl pointer-events-none z-15 transition-all duration-500 ${
                      isGearTurning
                        ? 'opacity-95 scale-125 bg-[#38BDF8]/65'
                        : 'opacity-35 scale-90 bg-[#18A4E0]/35'
                    }`}
                  />

                  {/* Big Gear Image - spins -45deg in sync with small gear */}
                  <img
                    src={bigServiceGearImg}
                    alt="Infytel Enterprise Solutions Big Gear"
                    style={{
                      transform: `rotate(${-gearRotation}deg)`,
                      transformOrigin: '51.3% 52.6%',
                      transition: 'transform 1000ms cubic-bezier(0.22, 1, 0.36, 1), filter 500ms ease',
                      filter: isGearTurning
                        ? 'drop-shadow(0 0 28px rgba(56, 189, 248, 0.55))'
                        : 'drop-shadow(0 0 20px rgba(24, 164, 224, 0.28))',
                    }}
                    className="absolute right-0 top-0 w-[66%] aspect-[1312/1346] object-contain z-10 pointer-events-none"
                  />

                  {/* Small Gear Image - rotates smoothly 45 degrees every 3 seconds */}
                  <img
                    src={smallServiceGearImg}
                    alt="Infytel Enterprise Solutions Small Gear"
                    style={{
                      transform: `rotate(${gearRotation}deg)`,
                      transformOrigin: '51.3% 52.6%',
                      transition: 'transform 1000ms cubic-bezier(0.22, 1, 0.36, 1), filter 500ms ease',
                      filter: isGearTurning
                        ? 'drop-shadow(0 0 26px rgba(56, 189, 248, 0.62))'
                        : 'drop-shadow(0 0 18px rgba(24, 164, 224, 0.34))',
                    }}
                    className="absolute left-[4%] bottom-[2%] w-[49%] aspect-[950/975] object-contain z-20 pointer-events-none"
                  />
                </div>
              </div>

              {/* 2 Compact Stat Cards ("41 Solutions" + "60+ Brand Served") */}
              <div
                className="grid grid-cols-2 gap-3.5 w-full max-w-[295px] animate-hero-fade-up"
                style={{ animationDelay: '300ms' }}
              >
                <div className="rounded-2xl bg-[#111A2E]/90 border border-white/[0.08] py-4 px-5 text-center shadow-[0_12px_30px_rgba(0,0,0,0.45)] backdrop-blur-sm">
                  <div className="text-2xl sm:text-[26px] font-extrabold text-white leading-none mb-1.5">
                    {totalSolutions}
                  </div>
                  <div className="text-[11px] text-slate-400 font-medium">
                    Solutions
                  </div>
                </div>

                <div className="rounded-2xl bg-[#111A2E]/90 border border-white/[0.08] py-4 px-5 text-center shadow-[0_12px_30px_rgba(0,0,0,0.45)] backdrop-blur-sm">
                  <div className="text-2xl sm:text-[26px] font-extrabold text-white leading-none mb-1.5">
                    60+
                  </div>
                  <div className="text-[11px] text-slate-400 font-medium">
                    Brand Served
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. OFFERINGS & CAPABILITIES CATALOG (ALL 41 SERVICES)
         ========================================================= */}
      <section className="relative w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#020610]">
        {/* Subtle Midnight Radial Glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 55% 45% at 88% 12%, rgba(12, 34, 70, 0.35) 0%, transparent 72%)',
          }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Sub-section Header matching design wording */}
          <div className="mb-8 sm:mb-10">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E12C2C] shadow-[0_0_8px_#E12C2C]" />
              <span className="text-[11px] font-semibold text-[#5E8BB6] uppercase tracking-[0.22em] font-mono">
                OFFERINGS &amp; CAPABILITIES
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold tracking-[-0.02em] leading-[1.16] mb-3">
              <span className="text-white">{totalSolutions} Services. </span>
              <span className="text-[#18A4E0]">One</span> <br />
              <span className="text-[#18A4E0]">Partner</span>
            </h2>

            <p className="text-slate-300/80 text-xs sm:text-[13.5px] leading-[1.68] max-w-xl">
              From AI chatbots to anti-money laundering and zero-trust networks &mdash; everything{' '}
              <br className="hidden sm:inline" />
              you need to compete in a digital-first economy.
            </p>
          </div>

          {/* Practice Filter Pills (Supports API `?practice=<slug>`) */}
          <div className="flex flex-wrap items-center gap-2 mb-10">
            <button
              type="button"
              onClick={() => setActivePractice('all')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all border ${
                activePractice === 'all'
                  ? 'bg-[#18A4E0] text-white border-[#18A4E0] shadow-[0_0_16px_rgba(24,164,224,0.35)]'
                  : 'bg-[#0A1326] text-slate-300 border-white/10 hover:border-white/25 hover:text-white'
              }`}
            >
              All
            </button>
            {practices.map((pr) => {
              const isSelected = activePractice === pr.slug;
              return (
                <button
                  key={pr.id || pr.slug}
                  type="button"
                  onClick={() => setActivePractice(pr.slug)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all border ${
                    isSelected
                      ? 'bg-[#18A4E0] text-white border-[#18A4E0] shadow-[0_0_16px_rgba(24,164,224,0.35)]'
                      : 'bg-[#0A1326] text-slate-300 border-white/10 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {pr.name}
                </button>
              );
            })}
          </div>

          {/* 4-Column Service Cards Grid */}
          {servicesList.length > 0 ? (
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 transition-opacity duration-200 ${
                fetching ? 'opacity-60' : 'opacity-100'
              }`}
            >
              {servicesList.map((service) => (
                <div
                  key={service.id || service.slug}
                  onClick={() => {
                    if (onNavigate && service.slug) {
                      onNavigate('service-detail', null, service.slug);
                    } else {
                      setSelectedService(service);
                    }
                  }}
                  className="group relative rounded-2xl p-4 sm:p-5 bg-gradient-to-b from-[#0A1326] to-[#060C19] border border-white/[0.08] hover:border-[#18A4E0]/50 shadow-[0_12px_30px_rgba(0,0,0,0.45)] hover:shadow-[0_20px_44px_rgba(24,164,224,0.16)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between cursor-pointer overflow-hidden"
                >
                  {/* Top Glow Highlight Line on Hover */}
                  <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  <div>
                    <ServiceCardMedia service={service} />

                    <h3 className="text-base sm:text-[17px] font-bold text-white tracking-tight leading-snug mb-2 group-hover:text-sky-100 transition-colors line-clamp-2">
                      {service.name}
                    </h3>

                    <p className="text-[11.5px] sm:text-xs text-slate-400 leading-[1.6] line-clamp-3">
                      {service.subtitle || service.shortSummary}
                    </p>
                  </div>

                  <div className="mt-4 pt-1">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#18A4E0] group-hover:text-[#38BDF8] transition-colors">
                      <span>Explore Service</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-[#0A1326]/70 border border-white/10 p-12 text-center">
              <p className="text-base font-bold text-white mb-2">
                No matching services found
              </p>
              <p className="text-xs text-slate-400 mb-5">
                Try clearing your search keyword or switching back to &ldquo;All&rdquo; practices.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActivePractice('all');
                }}
                className="px-5 py-2 rounded-full bg-[#18A4E0] hover:bg-[#0284C7] text-white text-xs font-semibold transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================
          3. SERVICE DETAILS MODAL
         ========================================================= */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-[#070E20] text-white rounded-3xl p-6 sm:p-8 border border-white/15 shadow-2xl my-8">
            <button
              type="button"
              onClick={() => setSelectedService(null)}
              aria-label="Close service details"
              className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-5">
                <ServiceCardMedia service={selectedService} />
              </div>

              <div className="sm:col-span-7">
                {selectedService.practice?.name && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#18A4E0]/15 text-[#38BDF8] border border-[#18A4E0]/30 text-[11px] font-mono uppercase tracking-wider mb-3">
                    {selectedService.practice.code} · {selectedService.practice.name}
                  </span>
                )}

                <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 pr-6">
                  {selectedService.name}
                </h3>

                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  {selectedService.subtitle || selectedService.shortSummary}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedService.name;
                      setSelectedService(null);
                      onOpenQuote && onOpenQuote(`Service Inquiry: ${title}`);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E52822] hover:bg-[#CC1F1A] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
                  >
                    <span>Talk to an Expert</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedService(null)}
                    className="px-5 py-2.5 rounded-full border border-white/15 text-slate-300 hover:text-white hover:bg-white/5 text-xs sm:text-sm font-medium transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
