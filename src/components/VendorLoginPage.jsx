import React, { useState } from 'react';
import { ArrowRight, Check, Eye, EyeOff, Lock, Mail } from 'lucide-react';
import InfytelLogo from './InfytelLogo.jsx';
import loginVaultImg from '../assets/login-image.png';
import { commonLogin } from '../services/api.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function parseJwtClaims(token) {
  try {
    const parts = String(token || '').split('.');
    if (parts.length !== 3) return null;
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const json = window.atob(base64);
    return JSON.parse(json);
  } catch (_) {
    return null;
  }
}

function VendorLoginVaultVisual() {
  return (
    <div className="relative w-full max-w-[440px] sm:max-w-[480px] lg:max-w-[530px] xl:max-w-[560px] aspect-square flex items-center justify-center animate-hero-scale-in">
      <div
        className="absolute inset-6 rounded-full blur-3xl opacity-55 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(56, 189, 248, 0.34) 0%, rgba(225, 44, 44, 0.14) 65%, transparent 80%)',
        }}
      />
      <div className="relative w-full h-full flex items-center justify-center animate-floating">
        <img
          src={loginVaultImg}
          alt="Infytel Account Security Vault"
          className="w-[95%] h-[95%] object-contain drop-shadow-[0_24px_48px_rgba(0,163,224,0.28)]"
        />
      </div>
    </div>
  );
}

export default function VendorLoginPage({ onNavigate, onAdminLoginSuccess, onShowToast }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [bannerError, setBannerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [loginResult, setLoginResult] = useState(null);

  const validate = () => {
    const errs = {};
    if (!EMAIL_REGEX.test(email.trim())) {
      errs.email = 'Enter a valid email, like name@company.com.';
    }
    if (!password) {
      errs.password = 'Enter your password to continue.';
    }
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBannerError('');
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      return;
    }

    setSubmitting(true);
    const res = await commonLogin({
      email: email.trim(),
      password,
    });
    setSubmitting(false);

    if (!res.ok) {
      if (res.errors && typeof res.errors === 'object' && !Array.isArray(res.errors)) {
        setFieldErrors(res.errors);
      }
      setBannerError(
        res.message || 'Invalid email or password. Please check your credentials and try again.'
      );
      return;
    }

    const payload = res.data || {};
    const token = payload.accessToken || payload.token || payload.jwt || '';
    const jwtClaims = parseJwtClaims(token) || {};
    const accountProfile =
      payload.admin || payload.vendor || payload.user || payload.account || null;
    const resolvedAccountType = String(
      payload.accountType ||
        payload.userType ||
        payload.role ||
        accountProfile?.accountType ||
        accountProfile?.userType ||
        accountProfile?.role ||
        jwtClaims.role ||
        jwtClaims.accountType ||
        jwtClaims.userType ||
        ''
    ).toUpperCase();
    const isAdminAccount =
      Boolean(payload.admin) ||
      Boolean(payload.isAdmin) ||
      Boolean(jwtClaims.isAdmin) ||
      [
        'ADMIN',
        'EDITOR',
        'APPROVER',
        'ADMIN_EDITOR',
        'ADMIN_APPROVER',
        'SUPER_ADMIN',
        'INFYTEL ADMIN',
        'INFYTEL_ADMIN',
        'INFYTEL SUPER USER',
        'INFYTEL_SUPER_USER',
      ].includes(resolvedAccountType) ||
      (!payload.vendor && String(email || '').trim().toLowerCase().endsWith('@infytel.com'));

    if (isAdminAccount) {
      if (!token) {
        setBannerError('Admin authentication succeeded without a session token. Please try again.');
        return;
      }
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.removeItem('infytel_vendor_token');
          window.localStorage.removeItem('infytel_vendor_user');
          window.localStorage.removeItem('infytel_account_type');
        } catch (_) {
          // Ignore storage errors cleanly
        }
      }
      if (onAdminLoginSuccess) {
        onAdminLoginSuccess({
          token,
          tokenType: payload.tokenType || 'Bearer',
          expiresAt: payload.expiresAt || null,
          admin:
            payload.admin ||
            accountProfile || {
              email: email.trim(),
              role:
                resolvedAccountType === 'EDITOR' || resolvedAccountType === 'APPROVER'
                  ? resolvedAccountType
                  : 'EDITOR',
            },
        });
      }
      return;
    }

    if (typeof window !== 'undefined' && token) {
      try {
        window.localStorage.setItem('infytel_vendor_token', token);
        if (accountProfile) {
          window.localStorage.setItem('infytel_vendor_user', JSON.stringify(accountProfile));
        }
        if (payload.accountType || payload.userType) {
          window.localStorage.setItem(
            'infytel_account_type',
            String(payload.accountType || payload.userType)
          );
        }
      } catch (_) {
        // Ignore storage quota errors cleanly
      }
    }
    setLoginResult(payload);
    const displayName = accountProfile?.fullName || email.trim();
    const roleOrTier =
      accountProfile?.partnershipTier ||
      accountProfile?.partnership ||
      payload.userType ||
      '';
    onShowToast?.({
      title: "You're Logged In",
      body:
        payload.welcomeMessage ||
        `Welcome back, ${displayName}. You've logged into your Infytel workspace${
          roleOrTier ? ` (${roleOrTier})` : ''
        }.`,
      variant: 'success',
      duration: 4500,
    });
    if (onNavigate) {
      onNavigate('vendor-dashboard', null, accountProfile);
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetToLogin = () => {
    setLoginResult(null);
    setPassword('');
    setFieldErrors({});
    setBannerError('');
  };

  const hasFieldErrors = Object.keys(fieldErrors).length > 0;
  const inputBaseClass = (hasErr) =>
    `w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#0B1325]/95 border transition-colors ${
      hasErr
        ? 'border-rose-400/55 focus-within:border-rose-400'
        : 'border-white/[0.1] focus-within:border-[#38BDF8]/65'
    }`;

  const vendor = loginResult?.vendor || loginResult?.user || loginResult?.admin || loginResult?.account;
  const locationParts = [vendor?.city, vendor?.state, vendor?.country].filter(Boolean);

  return (
    <div className="min-h-screen w-full hero-cyber-bg text-white relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-6 sm:pt-8 pb-16 relative z-10">
        {/* Top-Left Infytel Logo */}
        <div className="mb-10 sm:mb-14">
          <InfytelLogo
            onClick={() => onNavigate && onNavigate('home')}
            className="h-8 sm:h-9 w-auto"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT COLUMN: Login Form or Signed-In Summary */}
          <div className="lg:col-span-5">
            {!loginResult ? (
              <>
                <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] mb-2.5">
                  <span className="text-white">Welcome </span>
                  <br />
                  <span className="text-[#38BDF8]">to Infytel</span>
                </h1>
                <p className="text-xs sm:text-[13.5px] text-slate-400 mb-7">
                  Log in to your Infytel account.
                </p>

                <form onSubmit={handleSubmit} noValidate className="space-y-4 max-w-md">
                  {bannerError && (
                    <div className="px-3.5 py-2.5 rounded-xl bg-rose-500/10 border border-rose-400/40 text-xs text-rose-300">
                      {bannerError}
                    </div>
                  )}

                  {/* Email Address */}
                  <div>
                    <label className="block text-[11.5px] font-semibold text-slate-200 mb-1.5">
                      Email address
                    </label>
                    <div className={inputBaseClass(Boolean(fieldErrors.email))}>
                      <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setBannerError('');
                          setFieldErrors((prev) => {
                            if (!prev.email) return prev;
                            const next = { ...prev };
                            delete next.email;
                            return next;
                          });
                        }}
                        placeholder="you@company.com"
                        className="w-full bg-transparent text-xs sm:text-[13px] text-white placeholder-slate-500 outline-none"
                      />
                    </div>
                    {fieldErrors.email && (
                      <p className="mt-1 text-[11px] font-medium text-rose-400">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-[11.5px] font-semibold text-slate-200 mb-1.5">
                      Password
                    </label>
                    <div className={inputBaseClass(Boolean(fieldErrors.password))}>
                      <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          setBannerError('');
                          setFieldErrors((prev) => {
                            if (!prev.password) return prev;
                            const next = { ...prev };
                            delete next.password;
                            return next;
                          });
                        }}
                        placeholder="Enter your password"
                        className="w-full bg-transparent text-xs sm:text-[13px] text-white placeholder-slate-500 outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((p) => !p)}
                        aria-label="Toggle password visibility"
                        className="text-slate-400 hover:text-white transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {fieldErrors.password && (
                      <p className="mt-1 text-[11px] font-medium text-rose-400">
                        {fieldErrors.password}
                      </p>
                    )}
                  </div>

                  {/* Primary Log in Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className={`w-full py-3 rounded-xl text-xs sm:text-[13.5px] font-semibold flex items-center justify-center gap-2 transition-all active:scale-[0.99] mt-2 ${
                      hasFieldErrors || submitting
                        ? 'bg-[#1F6A8A] text-[#05111B]/85 hover:bg-[#2985AB]'
                        : 'bg-[#38C6F4] hover:bg-[#56D2FA] text-[#04101E] shadow-[0_8px_24px_rgba(56,198,244,0.28)]'
                    }`}
                  >
                    <span>{submitting ? 'Logging in...' : 'Log in'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </>
            ) : (
              <div className="max-w-md space-y-5">
                <div>
                  <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] mb-2.5">
                    <span className="text-white">You&apos;re </span>
                    <span className="text-[#38BDF8]">signed in.</span>
                  </h1>
                  <p className="text-xs sm:text-[13.5px] text-slate-400">
                    {loginResult.welcomeMessage || "Welcome. You've successfully logged in."}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#0B1325]/95 border border-white/[0.08] p-6 shadow-xl">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.18em] text-[#38BDF8]">
                        {loginResult.badge || 'LOGIN SUCCESSFUL'}
                      </span>
                      <Check className="w-3.5 h-3.5 text-[#38BDF8]" />
                    </div>
                    {vendor?.partnershipTier && (
                      <span className="px-2.5 py-0.5 rounded-full bg-[#38BDF8]/15 border border-[#38BDF8]/30 text-[10px] font-mono uppercase tracking-wider text-[#38BDF8]">
                        {vendor.partnershipTier}
                      </span>
                    )}
                  </div>

                  <h2 className="text-xl sm:text-[22px] font-bold text-white leading-snug">
                    {vendor?.fullName || 'Infytel Member'}
                  </h2>
                  {vendor?.companyName && (
                    <p className="text-xs text-slate-400 mt-1">{vendor.companyName}</p>
                  )}
                  <p className="text-xs text-slate-200 mt-2.5">{vendor?.email || email}</p>
                  {locationParts.length > 0 && (
                    <p className="text-[11px] text-slate-400 mt-1.5">
                      {locationParts.join(', ')}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleResetToLogin}
                    className="flex-1 py-3 px-5 rounded-xl bg-[#38C6F4] hover:bg-[#56D2FA] text-[#04101E] text-xs sm:text-[13.5px] font-semibold flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(56,198,244,0.28)] active:scale-[0.99] transition-all"
                  >
                    <span>{loginResult.nextAction?.label || 'Back to login'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate && onNavigate('home')}
                    className="py-3 px-5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs sm:text-[13px] font-medium transition-all"
                  >
                    Home
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Vault & Key Showcase */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <VendorLoginVaultVisual />
          </div>
        </div>
      </div>
    </div>
  );
}
