import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, MessageCircle } from 'lucide-react';
import {
  CUSTOM_SERVICE_DETAILS_DATA,
  getServiceDetailOverride,
  getServiceDetails,
} from '../services/api.js';

export default function ServiceDetailPage({ slugOrId, onNavigate, onOpenQuote }) {
  const override = getServiceDetailOverride(slugOrId);

  const [detail, setDetail] = useState(override || null);
  const [loading, setLoading] = useState(!override);
  const [imgError, setImgError] = useState(false);
  const [openFaqs, setOpenFaqs] = useState({ 0: true, 1: true, 2: true, 3: true });

  useEffect(() => {
    let cancelled = false;
    setImgError(false);
    if (override) {
      setDetail(override);
      setLoading(false);
    }
    async function loadDetail() {
      if (!slugOrId) return;
      if (!override) setLoading(true);
      const res = await getServiceDetails(slugOrId);
      if (!cancelled && res?.data) {
        setDetail(res.data);
        setLoading(false);
      }
    }
    loadDetail();
    return () => {
      cancelled = true;
    };
  }, [slugOrId]);

  const toggleFaq = (idx) => {
    setOpenFaqs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  if (!detail && loading) {
    return (
      <div className="min-h-[60vh] bg-[#020610] flex items-center justify-center text-slate-400 text-sm">
        Loading service details...
      </div>
    );
  }

  const data = detail || override || CUSTOM_SERVICE_DETAILS_DATA;
  const serviceName = override?.name || data.name || 'Custom Service Development';
  const heroImageUrl = data.heroImageUrl || override?.heroImageUrl || null;

  // Preserve exact design wording & sentence formation when an override exists
  const heroSubtitle = override?.subtitle || data.subtitle || data.shortSummary;

  const whatYouGet = data.whatYouGet || CUSTOM_SERVICE_DETAILS_DATA.whatYouGet;
  const whatYouGetParagraphs =
    override?.whatYouGet?.paragraphs ||
    whatYouGet.paragraphs ||
    [whatYouGet.description || data.fullDescription || data.subtitle].filter(Boolean);

  const deliverables =
    override?.whatYouGet?.deliverables ||
    whatYouGet.deliverables ||
    CUSTOM_SERVICE_DETAILS_DATA.whatYouGet.deliverables;

  const deliverSteps =
    override?.whatYouGet?.howWeDeliver ||
    whatYouGet.howWeDeliver ||
    CUSTOM_SERVICE_DETAILS_DATA.whatYouGet.howWeDeliver;

  const understanding =
    override?.understanding || data.understanding || CUSTOM_SERVICE_DETAILS_DATA.understanding;
  const understandingItems =
    understanding.items || CUSTOM_SERVICE_DETAILS_DATA.understanding.items;

  const atAGlance = override?.atAGlance || data.atAGlance || CUSTOM_SERVICE_DETAILS_DATA.atAGlance;
  const glanceRows =
    atAGlance.rows ||
    [
      atAGlance.practiceArea && { label: 'SOLUTION FAMILY', value: atAGlance.practiceArea },
      atAGlance.includes && { label: 'INCLUDES', value: atAGlance.includes },
      atAGlance.suitableFor && { label: 'SUITABLE FOR', value: atAGlance.suitableFor },
      atAGlance.targetIndustries && { label: 'TYPICAL SECTORS', value: atAGlance.targetIndustries },
      atAGlance.keyCapabilities && { label: 'WORKS WITH', value: atAGlance.keyCapabilities },
    ].filter(Boolean);

  const goodFit = override?.goodFit || data.goodFit || CUSTOM_SERVICE_DETAILS_DATA.goodFit;
  const faqs = override?.faqs || data.faqs || CUSTOM_SERVICE_DETAILS_DATA.faqs;

  const cta = CUSTOM_SERVICE_DETAILS_DATA.cta;
  const whatsappNum = data.cta?.whatsappNumber || cta.whatsappNumber || '2348144033103';

  const renderHeroTitle = () => {
    const lines = override?.heroTitleLines;
    if (lines && lines.length > 0) {
      return lines.map((line, idx) => (
        <React.Fragment key={line}>
          {idx > 0 && <br />}
          {line}
        </React.Fragment>
      ));
    }
    return serviceName;
  };

  const renderUnderstandingHeading = () => {
    const accentLines = understanding.headlineAccentLines;
    if (accentLines && accentLines.length > 0) {
      return (
        <>
          <span className="text-white">{understanding.headlinePrefix || 'Understanding'} </span>
          <span className="text-[#18A4E0]">{accentLines[0]}</span>
          {accentLines[1] && (
            <>
              {' '}
              <br />
              <span className="text-[#18A4E0]">{accentLines[1]}</span>
            </>
          )}
        </>
      );
    }
    const raw = understanding.headline || `Understanding ${serviceName}`;
    const rest = raw.replace(/^Understanding\s+/i, '');
    return (
      <>
        <span className="text-white">Understanding </span>
        <span className="text-[#18A4E0]">{rest}</span>
      </>
    );
  };

  return (
    <div className="w-full select-none bg-[#020610] text-white">
      {/* =========================================================
          1. DARK CYBER GRID HERO SECTION
         ========================================================= */}
      <section className="relative hero-cyber-bg border-b border-white/[0.06] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 lg:py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Column: Breadcrumb, Heading, Subtitle & CTAs */}
            <div className="lg:col-span-7">
              {/* Breadcrumb Eyebrow */}
              <div className="flex flex-wrap items-center gap-2 text-[10.5px] sm:text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#0079BD] mb-5 animate-hero-fade-down">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E12C2C] shadow-[0_0_8px_#E12C2C]" />
                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate('home')}
                  className="hover:text-white transition-colors"
                >
                  HOME
                </button>
                <span className="text-slate-600">&gt;</span>
                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate('services')}
                  className="hover:text-white transition-colors"
                >
                  SERVICES
                </button>
                <span className="text-slate-600">&gt;</span>
                <span className="text-[#0079BD]">{serviceName.toUpperCase()}</span>
              </div>

              {/* Main H1 */}
              <h1 className="text-4xl sm:text-5xl lg:text-[48px] font-extrabold text-white tracking-[-0.025em] leading-[1.1] mb-5 animate-hero-fade-up">
                {renderHeroTitle()}
              </h1>

              {/* Hero Subtitle */}
              <p
                className="text-slate-300/80 text-xs sm:text-[14.5px] leading-[1.68] max-w-xl mb-8 animate-hero-fade-up"
                style={{ animationDelay: '120ms' }}
              >
                {heroSubtitle}
              </p>

              {/* Dual Pill CTA Buttons */}
              <div
                className="flex flex-wrap items-center gap-3.5 animate-hero-fade-up"
                style={{ animationDelay: '200ms' }}
              >
                <button
                  type="button"
                  onClick={() => onOpenQuote && onOpenQuote(`Demo Request: ${serviceName}`)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E52822] hover:bg-[#CC1F1A] text-white text-xs sm:text-[13px] font-semibold shadow-[0_8px_24px_rgba(229,40,34,0.45)] hover:shadow-[0_10px_30px_rgba(229,40,34,0.65)] active:scale-95 transition-all group"
                >
                  <span>
                    {override?.heroActions?.primaryButtonText ||
                      data.heroActions?.primaryButtonText ||
                      'Request a demo'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate('services')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#091122]/85 hover:bg-white/10 border border-white/15 text-slate-200 hover:text-white text-xs sm:text-[13px] font-medium transition-all group"
                >
                  <span>
                    {override?.heroActions?.secondaryButtonText ||
                      data.heroActions?.secondaryButtonText ||
                      'Explore all services'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>

            {/* Right Column: Concentric Rings + Animated Service Artwork */}
            <div className="lg:col-span-5 relative flex items-center justify-center min-h-[260px] sm:min-h-[320px]">
              {/* Outer Concentric Ring */}
              <div className="absolute w-[310px] h-[310px] sm:w-[365px] sm:h-[365px] rounded-full border border-amber-400/[0.14] animate-career-orbit-pulse pointer-events-none" />
              {/* Rotating Dashed Orbital Ring */}
              <div className="absolute w-[265px] h-[265px] sm:w-[315px] sm:h-[315px] rounded-full border border-dashed border-[#18A4E0]/25 animate-spin-slow pointer-events-none" />
              {/* Ambient Glow */}
              <div className="absolute w-[230px] h-[230px] sm:w-[270px] sm:h-[270px] rounded-full bg-[#00A3E0]/20 blur-[56px] pointer-events-none" />

              {heroImageUrl && !imgError && (
                <div
                  className="relative z-10 w-[230px] h-[230px] sm:w-[270px] sm:h-[270px] lg:w-[285px] lg:h-[285px] animate-hero-scale-in"
                  style={{ animationDelay: '160ms' }}
                >
                  <div className="w-full h-full rounded-3xl p-[1px] bg-gradient-to-br from-[#38BDF8]/50 via-white/15 to-[#E52822]/30 shadow-[0_24px_60px_rgba(0,163,224,0.28)] animate-service-pedestal-float">
                    <div className="relative w-full h-full rounded-3xl overflow-hidden bg-[#020817] group">
                      <img
                        src={heroImageUrl}
                        alt={serviceName}
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover scale-[1.03] group-hover:scale-110 transition-transform duration-700 ease-out"
                      />
                      {/* Edge Blend Vignette into Cyber Grid Hero */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#020610]/70 via-transparent to-[#38BDF8]/10 pointer-events-none" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. WHAT YOU GET (Deliverables & Capabilities + How We Deliver)
         ========================================================= */}
      <section className="relative py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#020610]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: What you get + 3 Paragraphs */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E12C2C] shadow-[0_0_8px_#E12C2C]" />
              <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#0079BD]">
                {override?.whatYouGet?.badge || whatYouGet.badge || 'OFFERINGS & CAPABILITIES'}
              </span>
            </div>

            <h2 className="text-3xl sm:text-[34px] font-extrabold tracking-tight mb-6">
              <span className="text-white">What you </span>
              <span className="text-[#18A4E0]">get</span>
            </h2>

            <div className="space-y-5 text-slate-300/85 text-xs sm:text-[13.5px] leading-[1.72]">
              {whatYouGetParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          {/* Right Column: 4 Deliverable Cards + How We Deliver Bar */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {deliverables.map((item) => (
                <div
                  key={item.code || item.title}
                  className="rounded-2xl bg-[#0A1326]/95 border border-white/[0.08] hover:border-[#18A4E0]/40 p-6 transition-colors shadow-[0_10px_28px_rgba(0,0,0,0.35)]"
                >
                  <span className="block text-[11px] font-mono font-bold text-[#E12C2C] mb-3">
                    {item.code}
                  </span>
                  <h3 className="text-sm sm:text-[15px] font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[11.5px] sm:text-xs text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* HOW WE DELIVER Horizontal Strip Card */}
            <div className="mt-4 rounded-2xl bg-gradient-to-b from-[#07162A] to-[#010611] border border-white/[0.08] p-5 sm:p-6">
              <span className="block text-[10.5px] font-mono font-semibold uppercase tracking-[0.2em] text-[#0079BD] mb-4">
                {whatYouGet.howWeDeliverTitle || 'HOW WE DELIVER'}
              </span>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                {deliverSteps.map((st, idx) => (
                  <div key={st.step || idx} className="flex flex-col items-start">
                    <div className="w-5 h-5 rounded-full border border-[#18A4E0]/75 text-[#18A4E0] flex items-center justify-center mb-2">
                      <Check className="w-3 h-3 stroke-[2.5]" />
                    </div>
                    <span className="text-xs font-semibold text-white leading-snug">
                      {st.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          3. IN DEPTH: UNDERSTANDING + AT A GLANCE SIDEBAR CARD
         ========================================================= */}
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#020610]">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-10 sm:mb-12">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E12C2C] shadow-[0_0_8px_#E12C2C]" />
              <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#0079BD]">
                {understanding.badge || 'IN DEPTH'}
              </span>
            </div>

            <h2 className="text-3xl sm:text-[36px] font-extrabold tracking-[-0.02em] leading-[1.16] mb-3">
              {renderUnderstandingHeading()}
            </h2>

            <p className="text-xs sm:text-[13.5px] text-slate-400">
              {understanding.subtitle ||
                'A plain-language explanation of what it is, how it works and why it matters.'}
            </p>
          </div>

          {/* Split: 01/02/03 Steps Left + At a Glance Card Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: 01, 02, 03 */}
            <div className="lg:col-span-7 space-y-8">
              {understandingItems.map((item) => {
                const descList = Array.isArray(item.descriptions)
                  ? item.descriptions
                  : [item.description].filter(Boolean);
                return (
                  <div key={item.step || item.title} className="flex items-start gap-4 sm:gap-5">
                    <div className="w-9 h-9 rounded-lg bg-[#00A3E0] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 shadow-[0_0_16px_rgba(0,163,224,0.4)] mt-0.5">
                      {item.step}
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                        {item.title}
                      </h3>
                      <div className="space-y-3">
                        {descList.map((desc, dIdx) => (
                          <p
                            key={dIdx}
                            className="text-xs sm:text-[13.5px] text-slate-300/80 leading-[1.7]"
                          >
                            {desc}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right: At a glance Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-gradient-to-b from-[#131C33] to-[#0C1224] border border-white/[0.1] p-6 sm:p-8 shadow-2xl">
                <h3 className="text-lg font-bold text-white mb-6">
                  {atAGlance.title || 'At a glance'}
                </h3>

                <div className="space-y-4">
                  {glanceRows.map((row, idx) => (
                    <div key={idx}>
                      <span className="block text-[10px] font-mono font-semibold uppercase tracking-[0.18em] text-[#0079BD] mb-1">
                        {row.label}
                      </span>
                      <p className="text-xs sm:text-[13px] font-medium text-white leading-relaxed">
                        {row.value}
                      </p>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onOpenQuote && onOpenQuote(`Proposal Request: ${serviceName}`)}
                  className="w-full mt-7 py-3 rounded-full bg-[#00A3E0] hover:bg-[#0284C7] text-white text-xs sm:text-[13px] font-semibold shadow-[0_6px_22px_rgba(0,163,224,0.35)] active:scale-[0.99] transition-all"
                >
                  {atAGlance.quoteButtonText || 'Get a tailored proposal'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          4. QUALIFICATION ("IS IT FOR YOU" / "A good fit if...")
         ========================================================= */}
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#060E21] border-y border-white/[0.06]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E12C2C] shadow-[0_0_8px_#E12C2C]" />
              <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#0079BD]">
                {goodFit.badge || 'IS IT FOR YOU'}
              </span>
            </div>

            <h2 className="text-3xl sm:text-[34px] font-extrabold text-white tracking-tight mb-3">
              {goodFit.headline || 'A good fit if...'}
            </h2>

            <p className="text-xs sm:text-[13px] text-slate-400 leading-relaxed max-w-sm">
              {goodFit.subtitle ||
                'If several of these sound familiar, a short conversation will quickly show whether this solution is right for you.'}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3.5">
            {(goodFit.items || []).map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-[#0D172E]/85 border border-white/[0.08] px-5 py-4 flex items-center gap-3.5 shadow-sm"
              >
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-xs sm:text-[13.5px] font-medium text-white">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          5. FREQUENTLY ASKED QUESTIONS ("Answers before you ask.")
         ========================================================= */}
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#020610]">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2.5 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E12C2C] shadow-[0_0_8px_#E12C2C]" />
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#0079BD]">
              {faqs.badge || 'FREQUENTLY ASKED QUESTIONS'}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white text-center tracking-tight mb-10">
            {faqs.headline || 'Answers before you ask.'}
          </h2>

          <div className="space-y-4">
            {(faqs.items || []).map((faq, idx) => {
              const isOpen = Boolean(openFaqs[idx]);
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#081024]/90 border border-[#1E3A8A]/75 overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="text-xs sm:text-sm font-bold text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#18A4E0]' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-0 text-xs sm:text-[13px] text-slate-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          6. LET'S BUILD TOGETHER CTA BANNER
         ========================================================= */}
      <section className="relative pb-20 pt-4 px-4 sm:px-6 lg:px-8 bg-[#020610]">
        <div className="max-w-5xl mx-auto">
          <div className="relative rounded-3xl border border-white/[0.08] bg-[#060E1F] p-8 sm:p-12 lg:p-14 overflow-hidden shadow-2xl">
            {/* Bottom-Left Crimson Glow + Top-Right Cyan Glow matching design */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse 45% 75% at 15% 100%, rgba(185, 28, 28, 0.25) 0%, transparent 72%), radial-gradient(ellipse 45% 85% at 88% 20%, rgba(14, 116, 144, 0.35) 0%, transparent 75%)',
              }}
            />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-lg">
                <span className="block text-[10.5px] font-mono font-semibold uppercase tracking-[0.22em] text-[#0079BD] mb-3">
                  {cta.badge}
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-white tracking-tight leading-[1.14] mb-3">
                  Start your dream <br />
                  project with Infytel
                </h2>
                <p className="text-xs sm:text-[13.5px] text-slate-300/80 leading-relaxed">
                  {cta.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenQuote && onOpenQuote(`Project Inquiry: ${serviceName}`)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#DF2B2B] hover:bg-[#C62020] text-white text-xs sm:text-[13px] font-semibold shadow-[0_8px_24px_rgba(223,43,43,0.45)] active:scale-95 transition-all group"
                >
                  <span>{cta.primaryButtonText}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <a
                  href={`https://wa.me/${whatsappNum}?text=${encodeURIComponent(
                    `Hello Infytel team, I would like to learn more about ${serviceName}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#091224] hover:bg-white/10 border border-white/15 text-white text-xs sm:text-[13px] font-medium transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-slate-300" />
                  <span>{cta.whatsappButtonText}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
