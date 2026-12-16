import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Box,
  Building2,
  Calendar,
  CheckCircle2,
  Crown,
  Image as ImageIcon,
  LayoutGrid,
  LogOut,
  Menu,
  MessageSquare,
  Plus,
  Search,
  Settings,
  Sparkles,
  X,
} from 'lucide-react';
import InfytelLogo from './InfytelLogo.jsx';
import NotificationBell from './NotificationBell.jsx';
import MediaLibraryPanel from './MediaLibraryPanel.jsx';
import { SERVICES_DEFAULT_DATA } from '../services/api.js';

const TIER_THEMES = {
  platinum: {
    key: 'platinum',
    bannerLabel: 'Platinum partnership',
    partnerBadge: 'Platinum partner',
    caption: 'Highest contribution; strategic and highly valued',
    bannerGradient: 'linear-gradient(110deg, #271320 0%, #3E1C33 52%, #592649 100%)',
    pageBg: '#11080E',
    sidebarBg: '#170B13',
    cardBg: '#1D0F18',
    cardElevated: '#271421',
    borderColor: 'rgba(244, 114, 182, 0.24)',
    activeNavBg: 'rgba(244, 114, 182, 0.14)',
    accent: '#F9A8D4',
    accentMuted: '#F472B6',
    accentDarkText: '#1F0917',
    gemColors: { topLight: '#FCE7F3', topDark: '#EC4899', botLight: '#F9A8D4', botDark: '#BE185D', stroke: '#FFF1F7' },
  },
  gold: {
    key: 'gold',
    bannerLabel: 'Gold partnership',
    partnerBadge: 'Gold partner',
    caption: 'Significant and recurring business; preferred client',
    bannerGradient: 'linear-gradient(110deg, #1D1911 0%, #2E2517 52%, #463522 100%)',
    pageBg: '#0E0B07',
    sidebarBg: '#120E09',
    cardBg: '#17120C',
    cardElevated: '#1F1810',
    borderColor: 'rgba(180, 138, 68, 0.24)',
    activeNavBg: 'rgba(212, 168, 83, 0.14)',
    accent: '#F4CE78',
    accentMuted: '#C9A45C',
    accentDarkText: '#1A140B',
    gemColors: { topLight: '#F9E4A6', topDark: '#CFA24D', botLight: '#E5BC68', botDark: '#9A7228', stroke: '#FCEBB8' },
  },
  silver: {
    key: 'silver',
    bannerLabel: 'Silver partnership',
    partnerBadge: 'Silver partner',
    caption: 'Moderate business contribution; established client',
    bannerGradient: 'linear-gradient(110deg, #192026 0%, #243039 52%, #354650 100%)',
    pageBg: '#0B0F13',
    sidebarBg: '#0F141A',
    cardBg: '#141B22',
    cardElevated: '#1C252E',
    borderColor: 'rgba(148, 176, 194, 0.24)',
    activeNavBg: 'rgba(148, 176, 194, 0.14)',
    accent: '#D2E2EC',
    accentMuted: '#90AFC2',
    accentDarkText: '#0A1015',
    gemColors: { topLight: '#E8F1F6', topDark: '#8FA8B8', botLight: '#BFCFDB', botDark: '#475D6B', stroke: '#FFFFFF' },
  },
  bronze: {
    key: 'bronze',
    bannerLabel: 'Bronze partnership',
    partnerBadge: 'Bronze partner',
    caption: 'Emerging or developing business relationship',
    bannerGradient: 'linear-gradient(110deg, #241A16 0%, #38241C 52%, #4B3026 100%)',
    pageBg: '#100B09',
    sidebarBg: '#150E0C',
    cardBg: '#1B1310',
    cardElevated: '#251A15',
    borderColor: 'rgba(205, 133, 98, 0.24)',
    activeNavBg: 'rgba(205, 133, 98, 0.14)',
    accent: '#E8A888',
    accentMuted: '#C48162',
    accentDarkText: '#1A0F0A',
    gemColors: { topLight: '#F4C4AC', topDark: '#B87151', botLight: '#DE9A79', botDark: '#7C4732', stroke: '#FCE4D8' },
  },
  new: {
    key: 'new',
    bannerLabel: 'New partnership',
    partnerBadge: 'New partner',
    caption: 'Recently onboarded or limited-engagement client',
    bannerGradient: 'linear-gradient(110deg, #0D1E24 0%, #14323C 52%, #1C4A58 100%)',
    pageBg: '#071014',
    sidebarBg: '#0A161C',
    cardBg: '#0F1E25',
    cardElevated: '#152933',
    borderColor: 'rgba(94, 234, 212, 0.22)',
    activeNavBg: 'rgba(56, 189, 248, 0.14)',
    accent: '#5EEAD4',
    accentMuted: '#38BDF8',
    accentDarkText: '#061318',
    gemColors: { topLight: '#99F6E4', topDark: '#0EA5E9', botLight: '#5EEAD4', botDark: '#0F766E', stroke: '#E0F2FE' },
  },
};

const SIDEBAR_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
  { id: 'my-services', label: 'My services', icon: Box },
  { id: 'explore-services', label: 'Explore services', icon: Search },
  { id: 'events', label: 'Events & meetings', icon: Calendar },
  { id: 'support', label: 'Live support', icon: MessageSquare },
  { id: 'profile', label: 'Business profile', icon: Building2 },
  { id: 'media', label: 'Media library', icon: ImageIcon },
  { id: 'partnership', label: 'Partnership', icon: Crown },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const INITIAL_EVENTS = [
  { id: 1, day: '08', month: 'DEC', type: 'WORKSHOP', title: 'Digital growth workshop', time: '08 Dec · 10:00–11:00 WAT' },
  { id: 2, day: '10', month: 'DEC', type: 'SEMINAR', title: 'Building with AI', time: '10 Dec · 14:00–15:00 WAT' },
  { id: 3, day: '12', month: 'DEC', type: 'MEETING', title: 'Quarterly service review', time: '12 Dec · 11:00–11:30 WAT' },
];

const ACTIVE_SERVICES_LIST = [
  { name: 'AI-Powered Chatbot', practice: 'AI & Automation', status: 'Active' },
  { name: 'Cloud & Data', practice: 'Cloud & Data', status: 'Active' },
  { name: 'IT Security', practice: 'Cybersecurity', status: 'Active' },
  { name: 'Custom Service Development', practice: 'Digital & Engineering', status: 'Active' },
  { name: 'Website Development', practice: 'Digital & Engineering', status: 'Active' },
  { name: 'Mobile App Development', practice: 'Digital & Engineering', status: 'Active' },
  { name: 'Cloud Backup & Recovery', practice: 'Cloud & Data', status: 'Active' },
  { name: 'Next-Gen SIEM', practice: 'Cybersecurity', status: 'Active' },
];

function TierGemEmblem({ colors }) {
  return (
    <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center shrink-0">
      <svg viewBox="0 0 180 180" className="w-full h-full" fill="none">
        {/* Orbital Ellipses & Grid Lines */}
        <ellipse cx="90" cy="90" rx="76" ry="32" transform="rotate(-12 90 90)" stroke={colors.accent || colors.stroke} strokeOpacity="0.22" strokeWidth="1" />
        <ellipse cx="90" cy="90" rx="54" ry="22" transform="rotate(14 90 90)" stroke={colors.stroke} strokeOpacity="0.16" strokeWidth="1" />
        <line x1="12" y1="90" x2="168" y2="90" stroke={colors.stroke} strokeOpacity="0.12" strokeWidth="1" />
        <line x1="90" y1="12" x2="90" y2="168" stroke={colors.stroke} strokeOpacity="0.12" strokeWidth="1" />

        {/* Subtle Sparkles */}
        <circle cx="28" cy="112" r="2.2" fill={colors.topLight} fillOpacity="0.85" />
        <path d="M150 112 L152 117 L157 119 L152 121 L150 126 L148 121 L143 119 L148 117 Z" fill={colors.topLight} fillOpacity="0.8" />

        {/* Outer Circle Ring */}
        <circle cx="90" cy="90" r="46" stroke={colors.topLight} strokeOpacity="0.32" strokeWidth="1" fill={colors.topDark} fillOpacity="0.12" />

        {/* Faceted Diamond */}
        <g className="animate-floating">
          <polygon points="90,46 62,90 90,90" fill={colors.topLight} />
          <polygon points="90,46 118,90 90,90" fill={colors.topDark} />
          <polygon points="62,90 90,134 90,90" fill={colors.botLight} />
          <polygon points="118,90 90,134 90,90" fill={colors.botDark} />
          <polygon points="90,46 118,90 90,134 62,90" stroke={colors.stroke} strokeOpacity="0.55" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
}

function ServiceActivityChart({ accent }) {
  const months = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return (
    <div className="w-full pt-2">
      <svg viewBox="0 0 640 165" className="w-full h-32 overflow-visible">
        <defs>
          <linearGradient id="vendorActivityArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.28" />
            <stop offset="100%" stopColor={accent} stopOpacity="0.0" />
          </linearGradient>
        </defs>
        {[24, 60, 96, 132].map((y) => (
          <line key={y} x1="0" y1={y} x2="640" y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        ))}
        <path
          d="M 10 130 C 70 128, 100 120, 145 96 C 185 75, 225 104, 270 96 C 325 86, 355 44, 405 56 C 455 68, 480 28, 535 38 C 575 45, 605 32, 632 22 L 632 142 L 10 142 Z"
          fill="url(#vendorActivityArea)"
        />
        <path
          d="M 10 130 C 70 128, 100 120, 145 96 C 185 75, 225 104, 270 96 C 325 86, 355 44, 405 56 C 455 68, 480 28, 535 38 C 575 45, 605 32, 632 22"
          fill="none"
          stroke={accent}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      <div className="flex items-center justify-between text-[11px] text-slate-400 px-1 pt-2">
        {months.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
    </div>
  );
}

export default function VendorDashboardPage({
  vendor,
  authToken = '',
  onNavigate,
  onLogout,
  onShowToast,
  notificationProps = {},
}) {
  const [activeNav, setActiveNav] = useState('dashboard');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [createEventOpen, setCreateEventOpen] = useState(false);
  const [newEventForm, setNewEventForm] = useState({ title: '', type: 'MEETING', date: '18', month: 'DEC', time: '18 Dec · 10:00–11:00 WAT' });
  const [catalogSearch, setCatalogSearch] = useState('');

  const profile = vendor || {
    fullName: 'Alex Morgan',
    companyName: 'Nexora Technologies',
    email: 'vendor@nexora.com',
    partnershipTier: 'gold',
    city: 'Chennai',
    state: 'Tamil Nadu',
    country: 'India',
  };

  const tierKey = String(profile.partnershipTier || profile.partnership || 'new')
    .toLowerCase()
    .split(/\s+/)[0];
  const theme = TIER_THEMES[tierKey] || TIER_THEMES.new;

  const firstName = (profile.fullName || 'Partner').trim().split(/\s+/)[0];
  const companyName = profile.companyName || 'Acme Technologies';
  const activeNavLabel = SIDEBAR_ITEMS.find((i) => i.id === activeNav)?.label || 'Dashboard';

  const totalCatalogCount = SERVICES_DEFAULT_DATA.services.length || 41;
  const filteredCatalog = useMemo(() => {
    const q = catalogSearch.trim().toLowerCase();
    if (!q) return SERVICES_DEFAULT_DATA.services;
    return SERVICES_DEFAULT_DATA.services.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        (s.shortSummary || '').toLowerCase().includes(q) ||
        (s.practice?.name || '').toLowerCase().includes(q)
    );
  }, [catalogSearch]);

  const handleCreateEvent = (e) => {
    e.preventDefault();
    if (!newEventForm.title.trim()) return;
    setEvents((prev) => [
      {
        id: Date.now(),
        day: newEventForm.date || '18',
        month: (newEventForm.month || 'DEC').toUpperCase(),
        type: newEventForm.type,
        title: newEventForm.title.trim(),
        time: newEventForm.time || '18 Dec · 10:00–11:00 WAT',
      },
      ...prev,
    ]);
    setNewEventForm({ title: '', type: 'MEETING', date: '18', month: 'DEC', time: '18 Dec · 10:00–11:00 WAT' });
    setCreateEventOpen(false);
  };

  const handleLogoutClick = () => {
    if (onLogout) {
      onLogout();
    } else if (onNavigate) {
      onNavigate('vendor-login');
    }
  };

  return (
    <div
      className="min-h-screen w-full text-white flex select-none"
      style={{ backgroundColor: theme.pageBg }}
    >
      {/* Mobile Sidebar Backdrop */}
      {mobileNavOpen && (
        <div
          onClick={() => setMobileNavOpen(false)}
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
        />
      )}

      {/* =========================================================
          LEFT WORKSPACE SIDEBAR
         ========================================================= */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen flex flex-col justify-between border-r transition-all duration-200 ${
          sidebarCollapsed ? 'lg:w-16' : 'w-52'
        } ${mobileNavOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        style={{
          backgroundColor: theme.sidebarBg,
          borderColor: theme.borderColor,
        }}
      >
        <div>
          {/* Top Logo + Collapse Toggle */}
          <div className="h-12 px-3.5 flex items-center justify-between border-b" style={{ borderColor: theme.borderColor }}>
            {!sidebarCollapsed && (
              <InfytelLogo
                onClick={() => onNavigate && onNavigate('home')}
                className="h-6 w-auto"
              />
            )}
            <button
              type="button"
              onClick={() => setSidebarCollapsed((c) => !c)}
              aria-label="Toggle sidebar"
              className="hidden lg:flex w-7 h-7 rounded-lg items-center justify-center border transition-colors hover:bg-white/5"
              style={{ borderColor: theme.borderColor, color: theme.accent }}
            >
              <Menu className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileNavOpen(false)}
              className="lg:hidden p-1.5 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Nav Group Header */}
          {!sidebarCollapsed && (
            <div className="px-3.5 pt-4 pb-1.5 text-[9.5px] font-mono font-semibold uppercase tracking-[0.18em] text-slate-500">
              BUSINESS WORKSPACE
            </div>
          )}

          {/* Sidebar Nav Items */}
          <nav className="px-2 space-y-0.5">
            {SIDEBAR_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveNav(item.id);
                    setMobileNavOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[11.5px] font-medium transition-all text-left"
                  style={{
                    backgroundColor: isActive ? theme.activeNavBg : 'transparent',
                    color: isActive ? theme.accent : '#94A3B8',
                  }}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {!sidebarCollapsed && <span>{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Partnership Card & Log out */}
        <div className="p-3 space-y-2 border-t" style={{ borderColor: theme.borderColor }}>
          {!sidebarCollapsed && (
            <div
              onClick={() => setActiveNav('partnership')}
              className="rounded-xl p-3 border cursor-pointer transition-colors hover:brightness-110"
              style={{
                backgroundColor: theme.cardElevated,
                borderColor: theme.borderColor,
              }}
            >
              <div className="flex items-center gap-2.5">
                <Crown className="w-4 h-4 shrink-0" style={{ color: theme.accent }} />
                <div>
                  <span className="block text-[9px] font-mono uppercase tracking-[0.16em] text-slate-400">
                    YOUR PARTNERSHIP
                  </span>
                  <span className="text-xs font-semibold" style={{ color: theme.accent }}>
                    {theme.partnerBadge}
                  </span>
                </div>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={handleLogoutClick}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!sidebarCollapsed && <span>Log out</span>}
          </button>
        </div>
      </aside>

      {/* =========================================================
          MAIN WORKSPACE CONTENT
         ========================================================= */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Header Bar */}
        <header
          className="h-12 px-4 sm:px-5 lg:px-6 border-b flex items-center justify-between gap-4 sticky top-0 z-30 backdrop-blur-md"
          style={{
            backgroundColor: `${theme.pageBg}E6`,
            borderColor: theme.borderColor,
          }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden p-1.5 rounded-lg border text-slate-300"
              style={{ borderColor: theme.borderColor }}
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 text-xs truncate">
              <button
                type="button"
                onClick={() => setActiveNav('dashboard')}
                className="text-slate-400 hover:text-white transition-colors truncate"
              >
                {companyName}
              </button>
              <span className="text-slate-600">/</span>
              <span className="text-white font-semibold">{activeNavLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate && onNavigate('home')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[11px] font-medium text-slate-200 hover:bg-white/5 transition-colors"
              style={{ borderColor: theme.borderColor }}
            >
              <span>Admin preview</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>

            <NotificationBell
              {...notificationProps}
              borderColor={theme.borderColor}
            />

            <div className="text-right leading-tight hidden sm:block">
              <div className="text-xs font-semibold text-white">{profile.fullName}</div>
              <div className="text-[10px] text-slate-400">Business owner</div>
            </div>
          </div>
        </header>

        {/* Scrollable Content Body */}
        <main className="flex-1 p-4 sm:p-5 lg:p-6 max-w-6xl w-full mx-auto space-y-4">
          {/* Welcome Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                Welcome , {firstName}
              </h1>
              <p className="text-[11.5px] sm:text-xs text-slate-400 mt-0.5">
                Your business, connected. Here&apos;s what&apos;s happening today.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setCreateEventOpen(true)}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg text-[11.5px] font-semibold shadow-lg transition-transform active:scale-95 shrink-0"
              style={{
                backgroundColor: theme.accent,
                color: theme.accentDarkText,
              }}
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Create event</span>
            </button>
          </div>

          {activeNav === 'dashboard' && (
            <>
              {/* Partnership Tier Hero Banner (#1D1911 -> #2E2517 -> #463522 for Gold) */}
              <div
                className="rounded-xl border px-5 py-4 sm:px-6 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative overflow-hidden"
                style={{
                  background: theme.bannerGradient,
                  borderColor: theme.borderColor,
                }}
              >
                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span
                      className="w-1.5 h-1.5 rotate-45 inline-block"
                      style={{ backgroundColor: theme.accent }}
                    />
                    <span
                      className="text-[9.5px] font-mono font-semibold uppercase tracking-[0.2em]"
                      style={{ color: theme.accentMuted }}
                    >
                      CURRENT SERVICE TIER
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                    {theme.bannerLabel}
                  </h2>
                  <p className="text-[11.5px] sm:text-xs text-slate-300/80 mt-1">
                    {theme.caption}
                  </p>
                </div>

                <TierGemEmblem colors={{ ...theme.gemColors, accent: theme.accent }} />
              </div>

              {/* Row 1 (3 Cards): Service Offerings -> About Infytel | Explore services | Active services */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {/* 1. Service offerings (About Infytel -> navigates to About page) */}
                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate('about')}
                  className="rounded-xl border p-4 text-left transition-colors hover:brightness-110 group"
                  style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11.5px] text-slate-400">Service offerings</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: theme.accentMuted }}
                    />
                  </div>
                  <div className="text-lg sm:text-xl font-bold text-white leading-tight mb-1.5">
                    About Infytel
                  </div>
                  <p className="text-[10.5px]" style={{ color: theme.accentMuted }}>
                    Learn who we are &amp; what we build →
                  </p>
                </button>

                {/* 2. Explore services -> Navigates to website All Services page */}
                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate('services')}
                  className="rounded-xl border p-4 text-left transition-colors hover:brightness-110 group"
                  style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11.5px] text-slate-400">Explore services</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: theme.accentMuted }}
                    />
                  </div>
                  <div className="text-lg sm:text-xl font-bold text-white leading-tight mb-1.5">
                    {totalCatalogCount} Services
                  </div>
                  <p className="text-[10.5px]" style={{ color: theme.accentMuted }}>
                    View all website services →
                  </p>
                </button>

                {/* 3. Active services */}
                <button
                  type="button"
                  onClick={() => setActiveNav('my-services')}
                  className="rounded-xl border p-4 text-left transition-colors hover:brightness-110"
                  style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11.5px] text-slate-400">Active services</span>
                    <Box className="w-3.5 h-3.5" style={{ color: theme.accentMuted }} />
                  </div>
                  <div className="text-lg sm:text-xl font-bold text-white leading-tight mb-1.5">
                    8 / {totalCatalogCount}
                  </div>
                  <p className="text-[10.5px] text-slate-400">All services running smoothly</p>
                </button>
              </div>

              {/* Row 2 (3 Cards): Media library | Live support | Value added services */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {/* 4. Media library */}
                <button
                  type="button"
                  onClick={() => setActiveNav('media')}
                  className="rounded-xl border p-4 text-left transition-colors hover:brightness-110 flex flex-col justify-between"
                  style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11.5px] text-slate-400">Media library</span>
                      <ImageIcon className="w-3.5 h-3.5" style={{ color: theme.accentMuted }} />
                    </div>
                    <div className="text-base sm:text-[17px] font-bold text-white leading-snug mb-1">
                      Workspace files &amp; media
                    </div>
                  </div>
                  <p className="text-[10.5px] text-slate-400 mt-1">
                    Access brand kits, documents and assets
                  </p>
                </button>

                {/* 5. Live support */}
                <button
                  type="button"
                  onClick={() => setActiveNav('support')}
                  className="rounded-xl border p-4 text-left transition-colors hover:brightness-110 flex flex-col justify-between"
                  style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11.5px] text-slate-400">Live support</span>
                      <MessageSquare className="w-3.5 h-3.5" style={{ color: theme.accentMuted }} />
                    </div>
                    <div className="text-lg sm:text-xl font-bold text-white leading-tight mb-1">
                      Interactive sessions- chat and video activated
                    </div>
                  </div>
                  <p className="text-[10.5px] text-slate-400 mt-1">Your team is here to help</p>
                </button>

                {/* 6. Value added services (with 3 small bullet points - non-clickable) */}
                <div
                  className="rounded-xl border p-4 text-left"
                  style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11.5px] font-semibold text-white">Value added services</span>
                    <Sparkles className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                  </div>
                  <ul className="space-y-1 text-[10.5px] text-slate-300/90">
                    <li className="flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: theme.accent }} />
                      <span>AI chat-bot support</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: theme.accent }} />
                      <span>Priority cloud &amp; SLA monitoring</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full shrink-0" style={{ backgroundColor: theme.accent }} />
                      <span>Dedicated technical onboarding</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Activity Chart + Upcoming Events Row */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
                <div
                  className="lg:col-span-8 rounded-xl border p-4 sm:p-5"
                  style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-[13px] font-bold text-white">Your service activity</h3>
                      <p className="text-[10.5px] text-slate-400 mt-0.5">
                        Interactions across your active services
                      </p>
                    </div>
                    <span
                      className="px-2 py-0.5 rounded-md border text-[10px] font-medium"
                      style={{
                        backgroundColor: theme.cardElevated,
                        borderColor: theme.borderColor,
                        color: theme.accent,
                      }}
                    >
                      Jul – Dec
                    </span>
                  </div>

                  <ServiceActivityChart accent={theme.accent} />
                </div>

                <div
                  className="lg:col-span-4 rounded-xl border p-4 sm:p-5"
                  style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-[13px] font-bold text-white">Events &amp; meetings</h3>
                    <span className="text-[9.5px] font-mono uppercase tracking-[0.16em] text-slate-400">
                      UP NEXT
                    </span>
                  </div>

                  <div className="space-y-3">
                    {events.slice(0, 3).map((ev) => (
                      <div key={ev.id} className="flex items-start gap-2.5">
                        <div
                          className="w-9 h-10 rounded-lg border flex flex-col items-center justify-center shrink-0"
                          style={{ backgroundColor: theme.cardElevated, borderColor: theme.borderColor }}
                        >
                          <span className="text-[11px] font-bold text-white leading-none">{ev.day}</span>
                          <span className="text-[8.5px] font-mono text-slate-400 mt-0.5">{ev.month}</span>
                        </div>
                        <div className="min-w-0">
                          <span
                            className="block text-[9px] font-mono uppercase tracking-wider"
                            style={{ color: theme.accentMuted }}
                          >
                            {ev.type}
                          </span>
                          <div className="text-[11.5px] font-semibold text-white truncate">{ev.title}</div>
                          <div className="text-[10px] text-slate-400 mt-0.5">{ev.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* My Services Row */}
              <div
                className="rounded-xl border p-4 sm:p-5"
                style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h3 className="text-[13px] font-bold text-white">My services</h3>
                    <p className="text-[10.5px] text-slate-400 mt-0.5">
                      Your active services at a glance
                    </p>
                  </div>
                  <span
                    className="px-2 py-0.5 rounded-md border text-[10px] font-medium"
                    style={{
                      backgroundColor: theme.cardElevated,
                      borderColor: theme.borderColor,
                      color: theme.accent,
                    }}
                  >
                    {ACTIVE_SERVICES_LIST.length} active
                  </span>
                </div>

                <div className="space-y-2">
                  {ACTIVE_SERVICES_LIST.slice(0, 3).map((svc) => (
                    <div
                      key={svc.name}
                      className="rounded-lg border px-3.5 py-2 flex items-center justify-between gap-3"
                      style={{ backgroundColor: theme.cardElevated, borderColor: theme.borderColor }}
                    >
                      <div className="flex items-center gap-2">
                        <Box className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                        <span className="text-[11.5px] font-medium text-white">{svc.name}</span>
                      </div>
                      <span
                        className="px-2 py-0.5 rounded-full border text-[9.5px] font-medium"
                        style={{
                          borderColor: theme.borderColor,
                          color: theme.accent,
                          backgroundColor: theme.activeNavBg,
                        }}
                      >
                        • {svc.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* =====================================================
              SECONDARY SIDEBAR TABS (Interactive Sub-Views)
             ===================================================== */}
          {activeNav !== 'dashboard' && (
            <div>
              <button
                type="button"
                onClick={() => setActiveNav('dashboard')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors hover:brightness-125"
                style={{
                  backgroundColor: theme.cardBg,
                  borderColor: theme.borderColor,
                  color: theme.accent,
                }}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Dashboard</span>
              </button>
            </div>
          )}

          {activeNav === 'my-services' && (
            <div className="rounded-xl border p-6 space-y-4" style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-white">Active Service Offerings</h2>
                <span className="text-xs font-mono" style={{ color: theme.accent }}>{ACTIVE_SERVICES_LIST.length} Active</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {ACTIVE_SERVICES_LIST.map((svc) => (
                  <div
                    key={svc.name}
                    className="rounded-xl border p-4 flex items-center justify-between"
                    style={{ backgroundColor: theme.cardElevated, borderColor: theme.borderColor }}
                  >
                    <div>
                      <div className="text-sm font-semibold text-white">{svc.name}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{svc.practice}</div>
                    </div>
                    <span className="text-xs font-medium flex items-center gap-1.5" style={{ color: theme.accent }}>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {svc.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeNav === 'explore-services' && (
            <div className="rounded-xl border p-6 space-y-4" style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-white">Explore Infytel Services</h2>
                  <p className="text-xs text-slate-400">Browse all {totalCatalogCount} enterprise ICT solutions.</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg border" style={{ backgroundColor: theme.cardElevated, borderColor: theme.borderColor }}>
                  <Search className="w-3.5 h-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={catalogSearch}
                    onChange={(e) => setCatalogSearch(e.target.value)}
                    placeholder="Filter catalog..."
                    className="bg-transparent text-xs text-white placeholder-slate-500 outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredCatalog.slice(0, 12).map((svc) => (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => onNavigate && onNavigate('service-detail', null, svc.slug)}
                    className="rounded-xl border p-4 text-left hover:brightness-110 transition-all"
                    style={{ backgroundColor: theme.cardElevated, borderColor: theme.borderColor }}
                  >
                    <div className="text-[10px] font-mono uppercase tracking-wider mb-1" style={{ color: theme.accentMuted }}>
                      {svc.practice?.name || 'Service'}
                    </div>
                    <div className="text-xs font-bold text-white mb-1">{svc.name}</div>
                    <p className="text-[11px] text-slate-400 line-clamp-2">{svc.shortSummary}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeNav === 'profile' && (
            <div className="rounded-xl border p-6 space-y-4" style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}>
              <h2 className="text-lg font-bold text-white">Business Profile</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {[
                  { label: 'Full Name', value: profile.fullName },
                  { label: 'Company', value: companyName },
                  { label: 'Email', value: profile.email },
                  { label: 'Mobile', value: profile.mobileNumber || 'On file' },
                  { label: 'Location', value: [profile.city, profile.state, profile.country].filter(Boolean).join(', ') || 'Registered' },
                  { label: 'Partnership Tier', value: theme.bannerLabel },
                ].map((row) => (
                  <div key={row.label} className="rounded-lg border p-3.5" style={{ backgroundColor: theme.cardElevated, borderColor: theme.borderColor }}>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">{row.label}</div>
                    <div className="text-sm font-semibold text-white">{row.value}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeNav === 'media' && (
            <MediaLibraryPanel
              authToken={authToken}
              theme={theme}
              isAdmin={false}
              onShowToast={onShowToast}
            />
          )}

          {['events', 'support', 'partnership', 'settings'].includes(activeNav) && (
            <div className="rounded-xl border p-6 space-y-4" style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}>
              <h2 className="text-lg font-bold text-white">{activeNavLabel}</h2>
              {activeNav === 'events' ? (
                <div className="space-y-3">
                  {events.map((ev) => (
                    <div key={ev.id} className="rounded-xl border p-4 flex items-center justify-between" style={{ backgroundColor: theme.cardElevated, borderColor: theme.borderColor }}>
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider" style={{ color: theme.accentMuted }}>{ev.type}</span>
                        <div className="text-sm font-semibold text-white">{ev.title}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{ev.time}</div>
                      </div>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-md border" style={{ borderColor: theme.borderColor, color: theme.accent }}>
                        {ev.day} {ev.month}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs sm:text-sm text-slate-400">
                  {companyName} workspace module for {activeNavLabel.toLowerCase()} is active under your <strong style={{ color: theme.accent }}>{theme.bannerLabel}</strong> plan.
                </p>
              )}
            </div>
          )}
        </main>

        {/* Subtle Bottom Bar */}
        <footer className="px-4 sm:px-6 lg:px-8 py-4 max-w-7xl w-full mx-auto flex items-center justify-between text-[11px] text-slate-500">
          <span>© 2026 Infytel · Connected for what&apos;s next</span>
          <span>Sample data</span>
        </footer>
      </div>

      {/* Create Event Modal */}
      {createEventOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div
            className="w-full max-w-md rounded-2xl border p-6 space-y-4"
            style={{ backgroundColor: theme.cardBg, borderColor: theme.borderColor }}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Schedule Event or Meeting</h3>
              <button type="button" onClick={() => setCreateEventOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateEvent} className="space-y-3">
              <input
                type="text"
                required
                value={newEventForm.title}
                onChange={(e) => setNewEventForm((p) => ({ ...p, title: e.target.value }))}
                placeholder="Event title"
                className="w-full px-3.5 py-2.5 rounded-lg border bg-black/30 text-xs text-white outline-none"
                style={{ borderColor: theme.borderColor }}
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={newEventForm.type}
                  onChange={(e) => setNewEventForm((p) => ({ ...p, type: e.target.value }))}
                  className="px-3 py-2.5 rounded-lg border bg-black/40 text-xs text-white outline-none"
                  style={{ borderColor: theme.borderColor }}
                >
                  <option value="MEETING">MEETING</option>
                  <option value="WORKSHOP">WORKSHOP</option>
                  <option value="SEMINAR">SEMINAR</option>
                </select>
                <input
                  type="text"
                  value={newEventForm.date}
                  onChange={(e) => setNewEventForm((p) => ({ ...p, date: e.target.value }))}
                  placeholder="Day (e.g. 18)"
                  className="px-3.5 py-2.5 rounded-lg border bg-black/30 text-xs text-white outline-none"
                  style={{ borderColor: theme.borderColor }}
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-lg text-xs font-semibold"
                style={{ backgroundColor: theme.accent, color: theme.accentDarkText }}
              >
                Add to schedule
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
