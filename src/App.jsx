import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, ArrowRight, ShieldCheck, CreditCard, Bot, Sparkles, Layers 
} from 'lucide-react';

import Navbar from './components/Navbar.jsx';
import HeroVisual from './components/HeroVisual.jsx';
import BankTicker from './components/BankTicker.jsx';
import EmpoweringBusiness from './components/EmpoweringBusiness.jsx';
import VisionMission from './components/VisionMission.jsx';
import PracticesSection from './components/PracticesSection.jsx';
import ExcellenceFramework from './components/ExcellenceFramework.jsx';
import RealOutcomes from './components/RealOutcomes.jsx';
import Testimonials from './components/Testimonials.jsx';
import NewsSection from './components/NewsSection.jsx';
import CtaBanner from './components/CtaBanner.jsx';
import AboutPage from './components/AboutPage.jsx';
import ServicesPage from './components/ServicesPage.jsx';
import ServiceDetailPage from './components/ServiceDetailPage.jsx';
import ContactPage from './components/ContactPage.jsx';
import CareerPage from './components/CareerPage.jsx';
import VendorRegisterPage from './components/VendorRegisterPage.jsx';
import VendorLoginPage from './components/VendorLoginPage.jsx';
import VendorDashboardPage from './components/VendorDashboardPage.jsx';
import AdminLoginPage from './components/AdminLoginPage.jsx';
import AdminWorkspaceOverlay from './components/AdminWorkspaceOverlay.jsx';
import Footer from './components/Footer.jsx';
import ContactModal from './components/ContactModal.jsx';

import {
  getHomeData,
  getAboutData,
  getSuccessStories,
  getContactData,
  getCareerData,
  getServicesData,
  getAdminProfile,
  getAdminHomeChanges,
  getAdminHomeSection,
  HOME_DEFAULT_DATA,
} from './services/api.js';

const ROUTE_PATHS = {
  home: '/',
  about: '/about',
  services: '/services',
  career: '/career',
  contact: '/contact',
  'vendor-register': '/vendor/register',
  'vendor-login': '/infytel/login',
  'vendor-dashboard': '/vendor/dashboard',
  'admin-login': '/admin/login',
};

function loadStoredJson(key) {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}

function getNormalizedSegment() {
  if (typeof window === 'undefined') return '/';
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  return path === '/' && hash ? `/${hash}` : path;
}

function getRouteFromLocation() {
  const segment = getNormalizedSegment();
  if (segment === '/about') return 'about';
  if (segment.startsWith('/services/') && segment.length > '/services/'.length) return 'service-detail';
  if (segment === '/services') return 'services';
  if (segment === '/career' || segment === '/careers') return 'career';
  if (segment === '/contact' || segment === '/contact-us') return 'contact';
  if (segment === '/vendor/register' || segment === '/vendor-register' || segment === '/vendor') {
    return 'vendor-register';
  }
  if (
    segment === '/infytel/login' ||
    segment === '/login' ||
    segment === '/vendor/login' ||
    segment === '/vendor-login'
  ) {
    return 'vendor-login';
  }
  if (segment === '/vendor/dashboard' || segment === '/vendor-dashboard') {
    return 'vendor-dashboard';
  }
  if (segment === '/admin' || segment === '/admin/login' || segment === '/admin-login') {
    return 'admin-login';
  }
  return 'home';
}

function getServiceSlugFromLocation() {
  const segment = getNormalizedSegment();
  if (segment.startsWith('/services/') && segment.length > '/services/'.length) {
    return decodeURIComponent(segment.slice('/services/'.length));
  }
  return 'custom-service-development';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState(getRouteFromLocation); // 'home' | 'about' | 'services' | 'service-detail' | 'career' | 'contact'
  const [selectedServiceSlug, setSelectedServiceSlug] = useState(getServiceSlugFromLocation);
  const [homeData, setHomeData] = useState(null);
  const [aboutData, setAboutData] = useState(null);
  const [servicesData, setServicesData] = useState(null);
  const [servicesPractice, setServicesPractice] = useState('all');
  const [vendorUser, setVendorUser] = useState(() => loadStoredJson('infytel_vendor_user'));
  const [adminSession, setAdminSession] = useState(() => loadStoredJson('infytel_admin_session'));
  const [adminChanges, setAdminChanges] = useState([]);
  const [adminEditorOpen, setAdminEditorOpen] = useState(false);
  const [adminReviewOpen, setAdminReviewOpen] = useState(false);
  const [contactData, setContactData] = useState(null);
  const [careerData, setCareerData] = useState(null);
  const [isLiveApi, setIsLiveApi] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isDark, setIsDark] = useState(true);

  // Modal State
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [modalSubject, setModalSubject] = useState('');

  // Initial Hero Slide Index: 0 -> Why Infytel
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [heroCardsEntranceDone, setHeroCardsEntranceDone] = useState(false);

  // Entrance animation completes after initial load; prevent any re-triggers when switching cards
  useEffect(() => {
    const timer = setTimeout(() => {
      setHeroCardsEntranceDone(true);
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  // Fetch API data on mount
  useEffect(() => {
    async function loadAllData() {
      setLoading(true);
      const [hRes, aRes, sRes, cRes, crRes, svRes] = await Promise.all([
        getHomeData(),
        getAboutData(),
        getSuccessStories(),
        getContactData(),
        getCareerData('all'),
        getServicesData()
      ]);

      const rawSlides = (hRes.data?.heroSlides && hRes.data.heroSlides.length > 0)
        ? hRes.data.heroSlides
        : HOME_DEFAULT_DATA.heroSlides;
      const hasWhyInfytel = rawSlides.some(s => s.pillar === 'WHY_INFYTEL');
      const normalizedHeroSlides = hasWhyInfytel
        ? rawSlides
        : [HOME_DEFAULT_DATA.heroSlides[0], ...rawSlides];

      const mergedHomeData = {
        ...hRes.data,
        heroSlides: normalizedHeroSlides,
        realOutcomes: sRes?.data || hRes.data?.realOutcomes
      };
      setHomeData(mergedHomeData);
      setAboutData(aRes.data);
      setServicesData(svRes.data);
      setContactData(cRes.data);
      setCareerData(crRes.data);
      setIsLiveApi(hRes.isLive || aRes.isLive || sRes.isLive || cRes.isLive || crRes.isLive || svRes.isLive);
      setLoading(false);

      // Default to Why Infytel (displayOrder 1 or WHY_INFYTEL)
      const whyIdx = normalizedHeroSlides.findIndex(s => s.pillar === 'WHY_INFYTEL');
      if (whyIdx !== -1) setActiveSlideIdx(whyIdx);
      else setActiveSlideIdx(0);
    }
    loadAllData();
  }, []);

  const heroSlides = (homeData?.heroSlides && homeData.heroSlides.length > 0)
    ? homeData.heroSlides
    : HOME_DEFAULT_DATA.heroSlides;
  const currentSlide = heroSlides[activeSlideIdx] || heroSlides[0] || {};

  // Exact slide content dictionary matching the Figma design specifications line-by-line
  const slideConfig = {
    'WHY_INFYTEL': {
      badge: 'Welcome to Infytel',
      headlinePart1: 'Powering growth',
      headlinePart2: 'With technology.',
      descLines: [
        'Infytel Communications is a Lagos-based IT company',
        'delivering AI, fintech, cloud and cybersecurity solutions to',
        "global's leading banks, government bodies and enterprises."
      ],
      primaryCta: 'Explore Services',
      secondaryCta: 'Discover Infytel'
    },
    'AI_AUTOMATION': {
      badge: 'AI-Powered Automation',
      headlinePart1: 'Smarter service.',
      headlinePart2: 'Happier Customers.',
      descLines: [
        "Infytel's AI chatbots answer, route and resolve customer",
        'queries across WhatsApp, web and mobile — instantly, in any',
        'language.'
      ],
      primaryCta: 'Explore Services',
      secondaryCta: 'Explore AI Chatbot'
    },
    'FINANCIAL_TECH': {
      badge: 'Fintech Solutions',
      headlinePart1: 'Safer Payment.',
      headlinePart2: 'Faster Growth.',
      descLines: [
        'From card issuing to anti-money laundering and fraud risk',
        "management — trusted by Africa's leading banks to move",
        'money securely.'
      ],
      primaryCta: 'Explore Services',
      secondaryCta: 'Explore Cards and Payments'
    },
    'CYBERSECURITY': {
      badge: 'Cybersecurity',
      headlinePart1: 'Stronger defence.',
      headlinePart2: 'Zero downtime.',
      descLines: [
        'Unified threat management, privileged access and round-',
        'the-clock network monitoring that stop attacks before they',
        'reach you.'
      ],
      primaryCta: 'Get in touch',
      secondaryCta: 'Explore IT Security'
    }
  };

  // 4 Pillar tabs matching the exact design and user screenshot
  const pillarTabs = [
    {
      id: 'why-infytel',
      title: 'Why Infytel',
      descLine1: '31 solution one trusted',
      descLine2: 'technology partner',
      icon: Sparkles,
      slidePillar: 'WHY_INFYTEL'
    },
    {
      id: 'ai-chatbot',
      title: 'AI Chatbot',
      descLine1: '24/7 smart conversations on',
      descLine2: 'every channel.',
      icon: Bot,
      slidePillar: 'AI_AUTOMATION'
    },
    {
      id: 'card-payments',
      title: 'Card & Payments',
      descLine1: 'Secure card issuing, AML and',
      descLine2: 'fraud control.',
      icon: CreditCard,
      slidePillar: 'FINANCIAL_TECH'
    },
    {
      id: 'it-security',
      title: 'IT Security',
      descLine1: 'SASE, PAM and 24/7 threat',
      descLine2: 'monitoring.',
      icon: ShieldCheck,
      slidePillar: 'CYBERSECURITY'
    }
  ];

  // Helper to switch slide by pillar
  const selectPillar = (pillarName) => {
    setHeroCardsEntranceDone(true);
    const idx = heroSlides.findIndex(s => s.pillar === pillarName);
    if (idx !== -1) {
      setActiveSlideIdx(idx);
    } else if (pillarName === 'WHY_INFYTEL') {
      setActiveSlideIdx(0);
    }
  };

  // Keep React route synced with browser back/forward buttons
  useEffect(() => {
    const onPopState = () => {
      setCurrentRoute(getRouteFromLocation());
      setSelectedServiceSlug(getServiceSlugFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Navigation handler
  const handleNavigate = (route, sectionId = null, param = null) => {
    if (route === 'service-detail') {
      const slug = param || 'custom-service-development';
      const detailPath = `/services/${encodeURIComponent(slug)}`;
      if (window.location.pathname !== detailPath) {
        window.history.pushState({ route: 'service-detail', slug }, '', detailPath);
      }
      setSelectedServiceSlug(slug);
      setCurrentRoute('service-detail');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const nextRoute = ROUTE_PATHS[route] ? route : 'home';
    const nextPath = ROUTE_PATHS[nextRoute];
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ route: nextRoute }, '', nextPath);
    }

    if (nextRoute === 'services') {
      setServicesPractice(param || 'all');
    } else if (nextRoute === 'vendor-dashboard' && param && typeof param === 'object') {
      setVendorUser(param);
    }

    setCurrentRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: sectionId ? 'auto' : 'smooth' });

    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  };

  // Verify stored admin session & load pending changes when active
  useEffect(() => {
    let cancelled = false;
    async function syncAdminSession() {
      if (!adminSession?.token) return;
      const [profileRes, changesRes, vmRes] = await Promise.all([
        getAdminProfile(adminSession.token),
        getAdminHomeChanges(adminSession.token),
        getAdminHomeSection('vision-mission', adminSession.token),
      ]);
      if (cancelled) return;
      if (profileRes.status === 401) {
        if (typeof window !== 'undefined') window.localStorage.removeItem('infytel_admin_session');
        setAdminSession(null);
        setAdminChanges([]);
        return;
      }
      if (profileRes.ok && profileRes.data) {
        setAdminSession((prev) => (prev ? { ...prev, admin: profileRes.data } : prev));
      }
      if (changesRes.ok && Array.isArray(changesRes.data)) {
        setAdminChanges(changesRes.data);
      }
      const vmRec = Array.isArray(vmRes.data) ? vmRes.data[0] : vmRes.data;
      if (vmRes.ok && vmRec) {
        setHomeData((prev) => (prev ? { ...prev, visionMission: vmRec } : prev));
      }
    }
    syncAdminSession();
    return () => {
      cancelled = true;
    };
  }, [adminSession?.token]);

  const handleVendorLogout = () => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem('infytel_vendor_token');
        window.localStorage.removeItem('infytel_vendor_user');
        window.localStorage.removeItem('infytel_account_type');
      } catch (_) {
        // Ignore storage errors cleanly
      }
    }
    setVendorUser(null);
    handleNavigate('vendor-login');
  };

  const handleAdminLoginSuccess = async (session) => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem('infytel_admin_session', JSON.stringify(session));
      } catch (_) {
        // Ignore storage quota errors
      }
    }
    setAdminSession(session);
    const [changesRes, vmRes] = await Promise.all([
      getAdminHomeChanges(session.token),
      getAdminHomeSection('vision-mission', session.token),
    ]);
    if (changesRes.ok && Array.isArray(changesRes.data)) {
      setAdminChanges(changesRes.data);
    }
    const vmRec = Array.isArray(vmRes.data) ? vmRes.data[0] : vmRes.data;
    if (vmRes.ok && vmRec) {
      setHomeData((prev) => (prev ? { ...prev, visionMission: vmRec } : prev));
    }

    // Redirect straight to homepage (initial admin workspace page)
    if (session?.admin?.role === 'APPROVER') {
      setAdminReviewOpen(true);
      handleNavigate('home');
    } else {
      handleNavigate('home', 'vision-mission');
    }
  };

  const handleAdminLogout = () => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem('infytel_admin_session');
      } catch (_) {
        // Ignore storage errors cleanly
      }
    }
    setAdminSession(null);
    setAdminChanges([]);
    setAdminEditorOpen(false);
    setAdminReviewOpen(false);
    handleNavigate('admin-login');
  };

  const handleApprovedRefreshHome = async (updatedRecord) => {
    if (updatedRecord) {
      setHomeData((prev) => (prev ? { ...prev, visionMission: updatedRecord } : prev));
    }
    const hRes = await getHomeData();
    if (hRes?.data) {
      setHomeData((prev) => ({
        ...hRes.data,
        ...(updatedRecord ? { visionMission: updatedRecord } : {}),
        heroSlides: prev?.heroSlides || hRes.data.heroSlides,
      }));
    }
  };

  const handleOpenQuote = (subject = 'Get a quote') => {
    setModalSubject(subject);
    setQuoteModalOpen(true);
  };

  const currentPillar = currentSlide.pillar || 'WHY_INFYTEL';
  const slideText = slideConfig[currentPillar] || slideConfig['WHY_INFYTEL'];

  const pendingAdminChangesCount = adminChanges.filter((c) => c.status === 'PENDING').length;

  return (
    <div className={`min-h-screen bg-[#070D1D] text-slate-100 ${isDark ? 'dark' : ''}`}>
      {/* ADMIN BAR + EDITOR MODAL + APPROVER DRAWER */}
      {adminSession &&
        currentRoute !== 'admin-login' &&
        currentRoute !== 'vendor-dashboard' &&
        currentRoute !== 'vendor-login' &&
        currentRoute !== 'vendor-register' && (
          <AdminWorkspaceOverlay
            adminSession={adminSession}
            editorOpen={adminEditorOpen}
            setEditorOpen={setAdminEditorOpen}
            reviewOpen={adminReviewOpen}
            setReviewOpen={setAdminReviewOpen}
            changes={adminChanges}
            onChangesUpdated={setAdminChanges}
            onApprovedRefreshHome={handleApprovedRefreshHome}
            onAdminLogout={handleAdminLogout}
          />
        )}
      
      {currentRoute === 'home' ? (
        <>
          {/* INITIAL SCREEN HERO SECTION (100% viewport coverage on desktop) */}
          <section className="relative min-h-screen lg:h-screen lg:max-h-screen flex flex-col justify-between hero-cyber-bg overflow-hidden select-none">
            {/* 1. TOP NAVBAR */}
            <Navbar 
              currentRoute={currentRoute}
              onNavigate={handleNavigate}
              onOpenQuote={handleOpenQuote}
              isLiveApi={isLiveApi}
              isDark={isDark}
              onToggleTheme={() => setIsDark(!isDark)}
            />

            {/* 2. MIDDLE HERO CONTENT SPLIT */}
            <div className="flex-1 min-h-0 flex items-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full py-1 sm:py-2 lg:py-3 z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center w-full">
                
                {/* Left Column: Headline, Description & Dual CTA */}
                <div className="lg:col-span-6 z-10 max-w-2xl">
                  {/* Top Badge with glowing red dot */}
                  <div 
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1527]/90 border border-white/10 text-xs font-semibold text-slate-300 mb-3 sm:mb-4 shadow-sm animate-hero-fade-down"
                    style={{ animationDelay: '180ms' }}
                  >
                    <span className="w-2 h-2 rounded-full bg-[#E12C2C] shadow-[0_0_8px_#E12C2C]"></span>
                    <span>
                      {slideText.badge}
                    </span>
                  </div>

                  {/* Dynamic Headline with Dual Colored Text */}
                  <h1 
                    className="text-4xl sm:text-5xl lg:text-[46px] xl:text-[52px] font-extrabold text-white tracking-[-0.03em] leading-[1.1] mb-3 sm:mb-4 animate-hero-fade-up"
                    style={{ animationDelay: '320ms' }}
                  >
                    {slideText.headlinePart1} <br />
                    <span className="text-[#38BDF8]">{slideText.headlinePart2}</span>
                  </h1>

                  {/* Subtitle / Description with exact line formatting matching the design */}
                  <p 
                    className="text-slate-300 text-sm sm:text-[15px] lg:text-base leading-[1.65] font-normal mb-4 sm:mb-6 max-w-xl animate-hero-fade-up"
                    style={{ animationDelay: '460ms' }}
                  >
                    {slideText.descLines.map((line, idx) => (
                      <React.Fragment key={idx}>
                        {line}
                        {idx < slideText.descLines.length - 1 && <br className="hidden sm:inline" />}
                      </React.Fragment>
                    ))}
                  </p>

                  {/* Dual CTA Buttons */}
                  <div 
                    className="flex flex-wrap items-center gap-3 sm:gap-4 animate-hero-fade-up"
                    style={{ animationDelay: '600ms' }}
                  >
                    {/* Primary Glowing Red Button */}
                    <button 
                      onClick={() => handleOpenQuote(slideText.primaryCta)}
                      className="px-6 py-3 rounded-xl bg-[#DB2B30] text-white font-bold text-sm shadow-[0_4px_22px_rgba(239,68,68,0.5)] hover:shadow-[0_6px_28px_rgba(239,68,68,0.7)] active:scale-95 transition-all duration-200 flex items-center gap-2 group"
                    >
                      <span>{slideText.primaryCta}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>

                    {/* Secondary Dark Outline Button */}
                    <button 
                      onClick={() => handleNavigate('about')}
                      className="px-5 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-white/10 hover:border-slate-700 text-slate-200 hover:text-white font-medium text-sm transition-all duration-200 flex items-center gap-2 group"
                    >
                      <span>{slideText.secondaryCta}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>

                {/* Right Column: 3D Holographic Pedestal & Surrounding Floating HUD Cards */}
                <div className="lg:col-span-6 flex items-center justify-center">
                  <HeroVisual slide={currentSlide} />
                </div>
              </div>
            </div>

            {/* 3. BOTTOM 4 INTERACTIVE PILLAR CARDS (Horizontal Line to Card Transformation) */}
            <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full pb-2 sm:pb-3 relative z-20">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 xl:gap-4">
                {pillarTabs.map((tab, idx) => {
                  const Icon = tab.icon;
                  const isActive = currentSlide.pillar === tab.slidePillar;
                  const cardDelay = 750 + idx * 140;

                  return (
                    <div
                      key={tab.id}
                      style={!heroCardsEntranceDone ? { animationDelay: `${cardDelay}ms` } : undefined}
                      className={`relative ${!heroCardsEntranceDone ? 'animate-horizontal-line-card' : ''}`}
                    >
                      {/* Luminous horizontal laser beam across center of card - only during initial page load */}
                      {!heroCardsEntranceDone && (
                        <div 
                          className={`absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] pointer-events-none z-30 ${
                            idx === 0 ? 'bg-[#E12C2C] animate-laser-line-h-red' : 'bg-[#00D2FF] animate-laser-line-h'
                          }`}
                          style={{ animationDelay: `${cardDelay}ms` }}
                        />
                      )}

                      {/* Interactive Card Surface */}
                      <div
                        onClick={() => selectPillar(tab.slidePillar)}
                        className={`p-3.5 sm:p-4 rounded-2xl transition-all duration-200 cursor-pointer flex flex-col justify-between border h-full min-h-[125px] sm:min-h-[135px] group ${
                          isActive
                            ? 'bg-[#0E172F] border-[#E12C2C] shadow-[0_0_25px_rgba(239,68,68,0.35)] -translate-y-0.5'
                            : 'bg-[#0A1224]/90 hover:bg-[#0E1733] border-white/5 hover:border-white/15 hover:-translate-y-0.5'
                        }`}
                      >
                        {/* Top: Circular Category Icon */}
                        <div className={`mb-3 ${!heroCardsEntranceDone ? 'animate-card-content-h' : ''}`} style={!heroCardsEntranceDone ? { animationDelay: `${cardDelay}ms` } : undefined}>
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                            isActive 
                              ? 'bg-[#E12C2C] text-white shadow-[0_0_12px_#E12C2C]' 
                              : 'bg-[#15203A] text-slate-300 border border-white/5'
                          }`}>
                            <Icon className="w-4 h-4" />
                          </div>
                        </div>

                        {/* Bottom: Text on the left, Arrow Button in Bottom Right Corner */}
                        <div 
                          className={`flex items-end justify-between gap-2 mt-auto ${!heroCardsEntranceDone ? 'animate-card-content-h' : ''}`}
                          style={!heroCardsEntranceDone ? { animationDelay: `${cardDelay}ms` } : undefined}
                        >
                          <div>
                            <h4 className="text-sm lg:text-[15px] font-bold text-white mb-0.5 tracking-tight">
                              {tab.title}
                            </h4>
                            <p className="text-[11px] lg:text-xs text-slate-400 leading-snug">
                              {tab.descLine1} <br />
                              {tab.descLine2}
                            </p>
                          </div>

                          {/* Arrow indicator in bottom right corner */}
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                            isActive 
                              ? 'bg-[#E12C2C] text-white shadow-[0_0_10px_rgba(225,44,44,0.6)]' 
                              : 'bg-[#121B30] text-slate-400 border border-white/10 group-hover:text-white group-hover:border-white/20'
                          }`}>
                            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4. DOCKED RED CURVED ARCH SHELF WITH BANK TICKER */}
            <BankTicker partners={homeData?.partners} />
          </section>

          {/* REST OF HOMEPAGE CONTENT (Visible when scrolling down) */}
          <main>
            {/* VISION & MISSION */}
            <VisionMission
              data={homeData?.visionMission}
              adminRole={adminSession?.admin?.role || null}
              pendingChangesCount={pendingAdminChangesCount}
              onOpenAdminEditor={() => setAdminEditorOpen(true)}
              onOpenAdminReview={() => setAdminReviewOpen(true)}
            />

            {/* REAL OUTCOMES / SUCCESS STORIES */}
            <RealOutcomes data={homeData?.realOutcomes} />

            {/* EMPOWERING BUSINESS / ABOUT SECTION */}
            <EmpoweringBusiness 
              data={homeData?.empoweringBusiness} 
              onNavigate={handleNavigate}
            />

            {/* EXCELLENCE FRAMEWORK (5 Stages Delivery Model) */}
            <ExcellenceFramework 
              data={homeData?.excellenceFramework} 
              onOpenQuote={handleOpenQuote}
            />

            {/* PRACTICES & SOLUTIONS (41 Services Left-Slide Showcase) */}
            <PracticesSection 
              data={homeData?.practicesSection} 
              services={servicesData?.services}
              onNavigate={handleNavigate}
              onOpenQuote={handleOpenQuote}
            />

            {/* TESTIMONIALS */}
           

          
          </main>
        </>
      ) : currentRoute === 'about' ? (
        <>
          <Navbar 
            currentRoute={currentRoute}
            onNavigate={handleNavigate}
            onOpenQuote={handleOpenQuote}
            isLiveApi={isLiveApi}
            isDark={isDark}
            onToggleTheme={() => setIsDark(!isDark)}
          />
          <main>
            <AboutPage 
              data={aboutData} 
              onOpenQuote={handleOpenQuote} 
            />
          </main>
        </>
      ) : currentRoute === 'services' ? (
        <>
          <Navbar 
            currentRoute={currentRoute}
            onNavigate={handleNavigate}
            onOpenQuote={handleOpenQuote}
            isLiveApi={isLiveApi}
            isDark={isDark}
            onToggleTheme={() => setIsDark(!isDark)}
          />
          <main>
            <ServicesPage 
              data={servicesData} 
              initialPractice={servicesPractice}
              onNavigate={handleNavigate}
              onOpenQuote={handleOpenQuote} 
            />
          </main>
        </>
      ) : currentRoute === 'service-detail' ? (
        <>
          <Navbar 
            currentRoute={currentRoute}
            onNavigate={handleNavigate}
            onOpenQuote={handleOpenQuote}
            isLiveApi={isLiveApi}
            isDark={isDark}
            onToggleTheme={() => setIsDark(!isDark)}
          />
          <main>
            <ServiceDetailPage 
              slugOrId={selectedServiceSlug}
              onNavigate={handleNavigate}
              onOpenQuote={handleOpenQuote} 
            />
          </main>
        </>
      ) : currentRoute === 'career' ? (
        <>
          <Navbar 
            currentRoute={currentRoute}
            onNavigate={handleNavigate}
            onOpenQuote={handleOpenQuote}
            isLiveApi={isLiveApi}
            isDark={isDark}
            onToggleTheme={() => setIsDark(!isDark)}
          />
          <main>
            <CareerPage data={careerData} />
          </main>
        </>
      ) : currentRoute === 'vendor-register' ? (
        <main>
          <VendorRegisterPage onNavigate={handleNavigate} />
        </main>
      ) : currentRoute === 'vendor-login' ? (
        <main>
          <VendorLoginPage
            onNavigate={handleNavigate}
            onAdminLoginSuccess={handleAdminLoginSuccess}
          />
        </main>
      ) : currentRoute === 'vendor-dashboard' ? (
        <main>
          <VendorDashboardPage
            vendor={vendorUser}
            onNavigate={handleNavigate}
            onLogout={handleVendorLogout}
          />
        </main>
      ) : currentRoute === 'admin-login' ? (
        <main>
          <AdminLoginPage
            onNavigate={handleNavigate}
            onAdminLoginSuccess={handleAdminLoginSuccess}
          />
        </main>
      ) : (
        <>
          <Navbar 
            currentRoute={currentRoute}
            onNavigate={handleNavigate}
            onOpenQuote={handleOpenQuote}
            isLiveApi={isLiveApi}
            isDark={isDark}
            onToggleTheme={() => setIsDark(!isDark)}
          />
          <main>
            <ContactPage data={contactData} />
          </main>
        </>
      )}

      {/* FOOTER (omitted on standalone Vendor/Admin auth & workspace screens) */}
      {currentRoute !== 'vendor-register' &&
        currentRoute !== 'vendor-login' &&
        currentRoute !== 'vendor-dashboard' &&
        currentRoute !== 'admin-login' && (
        <Footer 
          onNavigate={handleNavigate} 
          onOpenQuote={handleOpenQuote} 
        />
      )}

      {/* Persistent Back to Dashboard shortcut across content pages (hidden on auth & dashboard screens) */}
      {currentRoute !== 'vendor-dashboard' &&
        currentRoute !== 'vendor-login' &&
        currentRoute !== 'vendor-register' &&
        currentRoute !== 'admin-login' && (
        <button
          type="button"
          onClick={() => handleNavigate('vendor-dashboard')}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#091224]/90 backdrop-blur-md border border-[#38BDF8]/40 hover:border-[#38BDF8] text-slate-100 hover:text-white text-xs font-semibold shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_12px_34px_rgba(56,189,248,0.28)] active:scale-95 transition-all group"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-[#38BDF8] transition-transform group-hover:-translate-x-0.5" />
          <span>Back to Dashboard</span>
        </button>
      )}

      {/* CONTACT / GET A QUOTE MODAL */}
      <ContactModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        initialSubject={modalSubject}
      />
    </div>
  );
}
