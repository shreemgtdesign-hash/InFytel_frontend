import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, ArrowRight, BellRing, CheckCircle2, ShieldCheck, CreditCard, Bot, Sparkles, Layers, X, AlertCircle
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
import GalleryPage from './components/GalleryPage.jsx';
import AdminRegisterUserPage from './components/AdminRegisterUserPage.jsx';
import VendorLoginPage from './components/VendorLoginPage.jsx';
import VendorDashboardPage from './components/VendorDashboardPage.jsx';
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
  getAdminHomeChangeById,
  getAdminHomeSection,
  getNotifications,
  clickNotification,
  markNotificationRead,
  markAllNotificationsRead,
  HOME_DEFAULT_DATA,
} from './services/api.js';
import {
  getNotificationPermissionState,
  requestAndRegisterFcmToken,
  subscribeForegroundMessages,
  unregisterCurrentFcmToken,
} from './services/firebaseNotifications.js';

const ROUTE_PATHS = {
  home: '/',
  about: '/about',
  services: '/services',
  career: '/career',
  gallery: '/gallery',
  contact: '/contact',
  'admin-register-user': '/admin/register-user',
  'vendor-login': '/infytel/login',
  'vendor-dashboard': '/vendor/dashboard',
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

function getAdminChangeIdFromLocation() {
  const segment = getNormalizedSegment();
  if (segment === '/admin/home/changes') {
    return { isChangesUrl: true, changeId: '' };
  }
  if (segment.startsWith('/admin/home/changes/') && segment.length > '/admin/home/changes/'.length) {
    return {
      isChangesUrl: true,
      changeId: decodeURIComponent(segment.slice('/admin/home/changes/'.length)),
    };
  }
  return { isChangesUrl: false, changeId: '' };
}

function getRouteFromLocation() {
  const segment = getNormalizedSegment();
  if (segment === '/admin/home/changes' || segment.startsWith('/admin/home/changes/')) {
    return 'home';
  }
  if (segment === '/about') return 'about';
  if (segment.startsWith('/services/') && segment.length > '/services/'.length) return 'service-detail';
  if (segment === '/services') return 'services';
  if (segment === '/career' || segment === '/careers') return 'career';
  if (segment === '/gallery') return 'gallery';
  if (segment === '/contact' || segment === '/contact-us') return 'contact';
  if (segment === '/admin/register-user' || segment === '/admin/users') {
    return 'admin-register-user';
  }
  if (
    segment === '/vendor/register' ||
    segment === '/vendor-register' ||
    segment === '/vendor' ||
    segment === '/infytel/login' ||
    segment === '/login' ||
    segment === '/vendor/login' ||
    segment === '/vendor-login' ||
    segment === '/admin' ||
    segment === '/admin/login' ||
    segment === '/admin-login'
  ) {
    return 'vendor-login';
  }
  if (segment === '/vendor/dashboard' || segment === '/vendor-dashboard') {
    return 'vendor-dashboard';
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
  const [vendorToken, setVendorToken] = useState(() =>
    typeof window !== 'undefined' ? window.localStorage.getItem('infytel_vendor_token') || '' : ''
  );
  const [adminSession, setAdminSession] = useState(() => loadStoredJson('infytel_admin_session'));
  const [notifications, setNotifications] = useState([]);
  const [unreadNotificationsCount, setUnreadNotificationsCount] = useState(0);
  const [loadingNotifications, setLoadingNotifications] = useState(false);
  const [pushPermission, setPushPermission] = useState(getNotificationPermissionState);
  const [foregroundToast, setForegroundToast] = useState(null);
  const toastTimerRef = useRef(null);
  const [adminChanges, setAdminChanges] = useState([]);
  const [adminEditorOpen, setAdminEditorOpen] = useState(false);
  const [adminEditorTab, setAdminEditorTab] = useState('vision-mission');
  const [adminReviewOpen, setAdminReviewOpen] = useState(
    () => Boolean(getAdminChangeIdFromLocation().isChangesUrl && loadStoredJson('infytel_admin_session'))
  );
  const [focusChangeId, setFocusChangeId] = useState(() => getAdminChangeIdFromLocation().changeId);
  const [galleryRefreshKey, setGalleryRefreshKey] = useState(0);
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
      if (typeof window !== 'undefined') {
        const tok = window.localStorage.getItem('infytel_vendor_token') || '';
        if (tok) setVendorToken(tok);
      }
    }

    setCurrentRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });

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
      if (focusChangeId) {
        const hasMatch =
          Array.isArray(changesRes.data) && changesRes.data.some((c) => c.id === focusChangeId);
        if (!hasMatch) {
          const singleRes = await getAdminHomeChangeById(focusChangeId, adminSession.token);
          if (!cancelled && singleRes.ok && singleRes.data) {
            setAdminChanges((prev) =>
              prev.some((c) => c.id === singleRes.data.id) ? prev : [singleRes.data, ...prev]
            );
          }
        }
        if (!cancelled) setAdminReviewOpen(true);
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

  const activeAuthToken = adminSession?.token || vendorToken || '';

  const refreshNotifications = async (tokenOverride = activeAuthToken) => {
    if (!tokenOverride) return;
    setLoadingNotifications(true);
    const res = await getNotifications({ page: 1, limit: 20 }, tokenOverride);
    setLoadingNotifications(false);
    if (res.ok && Array.isArray(res.data)) {
      setNotifications(res.data);
      const fallbackUnread = res.data.filter((n) => !n.isRead).length;
      setUnreadNotificationsCount(
        typeof res.unreadCount === 'number' ? res.unreadCount : fallbackUnread
      );
    }
  };

  const handleEnablePushNotifications = async () => {
    if (!activeAuthToken) return;
    await requestAndRegisterFcmToken(activeAuthToken, {
      requestPermissionIfDefault: true,
      forceRefresh: true,
    });
    setPushPermission(getNotificationPermissionState());
  };

  const handleMarkNotificationRead = async (notificationId) => {
    if (!activeAuthToken || !notificationId) return;
    let decremented = false;
    setNotifications((prev) =>
      prev.map((n) => {
        if (n.id === notificationId && !n.isRead) {
          decremented = true;
          return { ...n, isRead: true };
        }
        return n;
      })
    );
    if (decremented) {
      setUnreadNotificationsCount((c) => Math.max(0, c - 1));
    }
    const res = await markNotificationRead(notificationId, activeAuthToken);
    if (!res.ok) {
      refreshNotifications(activeAuthToken);
    }
  };

  const handleMarkAllNotificationsRead = async () => {
    if (!activeAuthToken) return;
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    setUnreadNotificationsCount(0);
    const res = await markAllNotificationsRead(activeAuthToken);
    if (!res.ok) {
      refreshNotifications(activeAuthToken);
    }
  };

  const openChangeTargetFromNotification = async ({ changeRequest = null, redirectUrl = '', requestId = '' }) => {
    let targetId = changeRequest?.id || requestId || '';
    if (!targetId && redirectUrl && redirectUrl.includes('/admin/home/changes/')) {
      targetId = decodeURIComponent(redirectUrl.split('/admin/home/changes/')[1].split('?')[0]);
    }

    if (changeRequest?.id) {
      setAdminChanges((prev) => {
        const exists = prev.some((c) => c.id === changeRequest.id);
        return exists
          ? prev.map((c) => (c.id === changeRequest.id ? changeRequest : c))
          : [changeRequest, ...prev];
      });
    } else if (targetId && adminSession?.token) {
      const singleRes = await getAdminHomeChangeById(targetId, adminSession.token);
      if (singleRes.ok && singleRes.data) {
        setAdminChanges((prev) =>
          prev.some((c) => c.id === singleRes.data.id) ? prev : [singleRes.data, ...prev]
        );
      }
    }

    if (adminSession?.token && (changeRequest || targetId || (redirectUrl || '').includes('/admin/home/changes'))) {
      setFocusChangeId(targetId);
      if (currentRoute !== 'home') {
        handleNavigate('home');
      }
      setAdminReviewOpen(true);
      return true;
    }
    return false;
  };

  const handleClickNotification = async (notification) => {
    if (!activeAuthToken || !notification?.id) return;

    if (!notification.isRead) {
      setNotifications((prev) =>
        prev.map((n) => (n.id === notification.id ? { ...n, isRead: true } : n))
      );
      setUnreadNotificationsCount((c) => Math.max(0, c - 1));
    }

    const res = await clickNotification(notification.id, activeAuthToken);
    const redirectUrl =
      res.redirectUrl || notification.redirectUrl || notification.data?.redirectUrl || '';
    const changeRequest = res.changeRequest || null;
    const requestId = notification.data?.requestId || '';

    const openedAdminReview = await openChangeTargetFromNotification({
      changeRequest,
      redirectUrl,
      requestId,
    });
    if (openedAdminReview) return;

    if (redirectUrl && typeof redirectUrl === 'string' && redirectUrl.startsWith('/')) {
      if (redirectUrl.startsWith('/services/')) {
        handleNavigate('service-detail', null, redirectUrl.slice('/services/'.length));
      } else if (redirectUrl === '/services') {
        handleNavigate('services');
      } else if (redirectUrl === '/about') {
        handleNavigate('about');
      } else if (redirectUrl === '/vendor/dashboard') {
        handleNavigate('vendor-dashboard');
      }
    }
  };

  const showTopPopup = ({ title, body = '', variant = 'info', data = {}, duration = 5500 }) => {
    if (!title && !body) return;
    setForegroundToast({
      id: Date.now(),
      title: title || 'Notification',
      body,
      variant,
      data,
    });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setForegroundToast(null), duration);
  };

  // Sync FCM token registration, foreground push messages & in-app notifications list when signed in
  useEffect(() => {
    if (!activeAuthToken) {
      setNotifications([]);
      setUnreadNotificationsCount(0);
      return undefined;
    }

    let cancelled = false;
    let unsubscribeForeground = () => {};

    async function initNotifications() {
      await requestAndRegisterFcmToken(activeAuthToken, { requestPermissionIfDefault: true });
      if (!cancelled) {
        setPushPermission(getNotificationPermissionState());
        refreshNotifications(activeAuthToken);
      }

      unsubscribeForeground = await subscribeForegroundMessages((payload) => {
        if (cancelled) return;
        const title = payload?.notification?.title || payload?.data?.title || 'New Notification';
        const body = payload?.notification?.body || payload?.data?.body || '';
        showTopPopup({
          title,
          body,
          variant: 'info',
          data: payload?.data || {},
          duration: 6500,
        });
        refreshNotifications(activeAuthToken);
        if (adminSession?.token && payload?.data?.requestId) {
          getAdminHomeChanges(adminSession.token).then((cRes) => {
            if (!cancelled && cRes.ok && Array.isArray(cRes.data)) {
              setAdminChanges(cRes.data);
            }
          });
        }
      });
    }

    initNotifications();
    const pollId = setInterval(() => {
      refreshNotifications(activeAuthToken);
    }, 30000);

    return () => {
      cancelled = true;
      clearInterval(pollId);
      if (typeof unsubscribeForeground === 'function') unsubscribeForeground();
    };
  }, [activeAuthToken]);

  const handleVendorLogout = () => {
    const tokenToUnregister =
      vendorToken ||
      (typeof window !== 'undefined' ? window.localStorage.getItem('infytel_vendor_token') || '' : '');

    if (typeof window !== 'undefined') {
      try {
        window.localStorage.removeItem('infytel_vendor_token');
        window.localStorage.removeItem('infytel_vendor_user');
        window.localStorage.removeItem('infytel_account_type');
      } catch (_) {
        // Ignore storage errors cleanly
      }
    }
    setVendorToken('');
    setVendorUser(null);
    setNotifications([]);
    setUnreadNotificationsCount(0);
    handleNavigate('vendor-login');

    if (tokenToUnregister) {
      unregisterCurrentFcmToken(tokenToUnregister).catch(() => {});
    }
  };

  const handleAdminLoginSuccess = (session) => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem('infytel_admin_session', JSON.stringify(session));
      } catch (_) {
        // Ignore storage quota errors
      }
    }
    setAdminSession(session);
    const adminEmail = session?.admin?.email || 'Admin';
    const adminRole = session?.admin?.role || 'ADMIN';
    showTopPopup({
      title: "You're Logged In",
      body: `Welcome back, ${adminEmail}. You've logged into Infytel as ${adminRole}.`,
      variant: 'success',
      duration: 4500,
    });
    // Navigate immediately to the common website homepage while syncAdminSession loads CMS data in background
    handleNavigate('home');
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
    handleNavigate('home');
  };

  const handleApprovedRefreshHome = async (updatedRecord, targetModel = 'vision-mission') => {
    const isVisionMission = !targetModel || targetModel === 'vision-mission';
    if (updatedRecord && isVisionMission) {
      setHomeData((prev) => (prev ? { ...prev, visionMission: updatedRecord } : prev));
    }
    setGalleryRefreshKey((k) => k + 1);
    const [hRes, sRes] = await Promise.all([getHomeData(), getSuccessStories()]);
    setHomeData((prev) => ({
      ...(prev || {}),
      ...(hRes?.data || {}),
      ...(updatedRecord && isVisionMission ? { visionMission: updatedRecord } : {}),
      heroSlides: prev?.heroSlides || hRes?.data?.heroSlides,
      realOutcomes: sRes?.data || hRes?.data?.realOutcomes || prev?.realOutcomes,
    }));
  };

  const handleOpenQuote = (subject = 'Get a quote') => {
    setModalSubject(subject);
    setQuoteModalOpen(true);
  };

  const currentPillar = currentSlide.pillar || 'WHY_INFYTEL';
  const slideText = slideConfig[currentPillar] || slideConfig['WHY_INFYTEL'];

  const pendingAdminChangesCount = adminChanges.filter((c) => c.status === 'PENDING').length;

  const sharedNotificationProps = {
    notifications,
    unreadCount: unreadNotificationsCount,
    loading: loadingNotifications,
    pushPermission,
    onEnablePush: handleEnablePushNotifications,
    onRefresh: () => refreshNotifications(activeAuthToken),
    onMarkAsRead: handleMarkNotificationRead,
    onMarkAllAsRead: handleMarkAllNotificationsRead,
    onClickNotification: handleClickNotification,
  };

  const navbarProps = {
    currentRoute,
    onNavigate: handleNavigate,
    onOpenQuote: handleOpenQuote,
    isLiveApi,
    isDark,
    onToggleTheme: () => setIsDark(!isDark),
    isAdmin: Boolean(adminSession),
    onRegisterUser: () => handleNavigate('admin-register-user'),
  };

  return (
    <div className={`min-h-screen bg-[#070D1D] text-slate-100 ${isDark ? 'dark' : ''}`}>
      {/* ADMIN BAR + EDITOR MODAL + APPROVER DRAWER */}
      {adminSession &&
        currentRoute !== 'admin-register-user' &&
        currentRoute !== 'vendor-dashboard' &&
        currentRoute !== 'vendor-login' && (
          <AdminWorkspaceOverlay
            adminSession={adminSession}
            editorOpen={adminEditorOpen}
            setEditorOpen={setAdminEditorOpen}
            editorTab={adminEditorTab}
            setEditorTab={setAdminEditorTab}
            reviewOpen={adminReviewOpen}
            setReviewOpen={setAdminReviewOpen}
            focusChangeId={focusChangeId}
            onClearFocusChange={() => setFocusChangeId('')}
            changes={adminChanges}
            onChangesUpdated={setAdminChanges}
            onApprovedRefreshHome={handleApprovedRefreshHome}
            onAdminLogout={handleAdminLogout}
            onShowToast={showTopPopup}
            notificationProps={sharedNotificationProps}
          />
        )}
      
      {currentRoute === 'home' ? (
        <>
          {/* INITIAL SCREEN HERO SECTION (100% viewport coverage on desktop) */}
          <section className="relative min-h-screen lg:h-screen lg:max-h-screen flex flex-col justify-between hero-cyber-bg overflow-hidden select-none">
            {/* 1. TOP NAVBAR */}
            <Navbar {...navbarProps} />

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
              onOpenAdminEditor={() => {
                setAdminEditorTab('vision-mission');
                setAdminEditorOpen(true);
              }}
              onOpenAdminReview={() => setAdminReviewOpen(true)}
            />

            {/* REAL OUTCOMES / SUCCESS STORIES */}
            <RealOutcomes
              data={homeData?.realOutcomes}
              adminRole={adminSession?.admin?.role || null}
              pendingChangesCount={pendingAdminChangesCount}
              onOpenAdminEditor={() => {
                setAdminEditorTab('success-stories');
                setAdminEditorOpen(true);
              }}
              onOpenAdminReview={() => setAdminReviewOpen(true)}
            />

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
          <Navbar {...navbarProps} />
          <main>
            <AboutPage 
              data={aboutData} 
              onOpenQuote={handleOpenQuote} 
            />
          </main>
        </>
      ) : currentRoute === 'services' ? (
        <>
          <Navbar {...navbarProps} />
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
          <Navbar {...navbarProps} />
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
          <Navbar {...navbarProps} />
          <main>
            <CareerPage data={careerData} />
          </main>
        </>
      ) : currentRoute === 'gallery' ? (
        <>
          <Navbar {...navbarProps} />
          <main>
            <GalleryPage
              isAdmin={Boolean(adminSession)}
              adminToken={adminSession?.token || ''}
              refreshTrigger={galleryRefreshKey}
              onAdminMutation={() => {
                if (!adminSession?.token) return;
                getAdminHomeChanges(adminSession.token).then((cRes) => {
                  if (cRes.ok && Array.isArray(cRes.data)) setAdminChanges(cRes.data);
                });
                refreshNotifications(adminSession.token);
              }}
              onShowToast={showTopPopup}
            />
          </main>
        </>
      ) : currentRoute === 'admin-register-user' ? (
        <main>
          {adminSession ? (
            <AdminRegisterUserPage
              adminSession={adminSession}
              onNavigate={handleNavigate}
              onAdminLogout={handleAdminLogout}
            />
          ) : (
            <VendorLoginPage
              onNavigate={handleNavigate}
              onAdminLoginSuccess={handleAdminLoginSuccess}
              onShowToast={showTopPopup}
            />
          )}
        </main>
      ) : currentRoute === 'vendor-login' ? (
        <main>
          <VendorLoginPage
            onNavigate={handleNavigate}
            onAdminLoginSuccess={handleAdminLoginSuccess}
            onShowToast={showTopPopup}
          />
        </main>
      ) : currentRoute === 'vendor-dashboard' ? (
        <main>
          <VendorDashboardPage
            vendor={vendorUser}
            authToken={vendorToken}
            onNavigate={handleNavigate}
            onLogout={handleVendorLogout}
            onShowToast={showTopPopup}
            notificationProps={sharedNotificationProps}
          />
        </main>
      ) : (
        <>
          <Navbar {...navbarProps} />
          <main>
            <ContactPage data={contactData} />
          </main>
        </>
      )}

      {/* FOOTER (omitted on standalone User/Admin auth & workspace screens) */}
      {currentRoute !== 'admin-register-user' &&
        currentRoute !== 'vendor-login' &&
        currentRoute !== 'vendor-dashboard' && (
        <Footer 
          onNavigate={handleNavigate} 
          onOpenQuote={handleOpenQuote} 
        />
      )}

      {/* Persistent Back to Dashboard shortcut across sub-pages (hidden on home, auth, admin & dashboard screens) */}
      {!adminSession &&
        currentRoute !== 'home' &&
        currentRoute !== 'vendor-dashboard' &&
        currentRoute !== 'vendor-login' &&
        currentRoute !== 'admin-register-user' && (
        <button
          type="button"
          onClick={() => handleNavigate('vendor-dashboard')}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#091224]/90 backdrop-blur-md border border-[#38BDF8]/40 hover:border-[#38BDF8] text-slate-100 hover:text-white text-xs font-semibold shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:shadow-[0_12px_34px_rgba(56,189,248,0.28)] active:scale-95 transition-all group"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-[#38BDF8] transition-transform group-hover:-translate-x-0.5" />
          <span>Back to Dashboard</span>
        </button>
      )}

      {/* TOP-CENTER PUSH & STATUS POPUP */}
      {foregroundToast && (
        <div
          onClick={() => {
            const toastData = foregroundToast.data || {};
            setForegroundToast(null);
            if (toastData.requestId || toastData.redirectUrl) {
              openChangeTargetFromNotification({
                redirectUrl: toastData.redirectUrl || '',
                requestId: toastData.requestId || '',
              });
            }
          }}
          className={`fixed top-4 left-1/2 -translate-x-1/2 z-[10000] w-[min(25rem,calc(100vw-2rem))] rounded-2xl p-4 shadow-[0_24px_60px_rgba(0,0,0,0.85)] flex items-start gap-3 animate-hero-fade-down border ${
            foregroundToast.variant === 'success'
              ? 'bg-[#09221F] border-emerald-400/55'
              : foregroundToast.variant === 'error'
                ? 'bg-[#260D17] border-rose-400/55'
                : 'bg-[#0A152B] border-[#38BDF8]/55'
          } ${
            foregroundToast.data?.requestId || foregroundToast.data?.redirectUrl
              ? 'cursor-pointer hover:brightness-110'
              : ''
          }`}
        >
          <div
            className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${
              foregroundToast.variant === 'success'
                ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300'
                : foregroundToast.variant === 'error'
                  ? 'bg-rose-500/20 border-rose-400/40 text-rose-300'
                  : 'bg-[#0C4A6E] border-[#38BDF8]/45 text-[#38BDF8]'
            }`}
          >
            {foregroundToast.variant === 'success' ? (
              <CheckCircle2 className="w-4 h-4" />
            ) : foregroundToast.variant === 'error' ? (
              <AlertCircle className="w-4 h-4" />
            ) : (
              <BellRing className="w-4 h-4" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-white truncate">{foregroundToast.title}</p>
            {foregroundToast.body && (
              <p className="text-[11px] text-slate-200 mt-0.5 leading-snug">
                {foregroundToast.body}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setForegroundToast(null);
            }}
            className="text-slate-300 hover:text-white transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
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
