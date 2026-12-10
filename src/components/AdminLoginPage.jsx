import React, { useState } from 'react';
import { ArrowRight, Eye, EyeOff, Lock, Mail, ShieldCheck } from 'lucide-react';
import InfytelLogo from './InfytelLogo.jsx';
import { adminLogin } from '../services/api.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AdminLoginPage({ onNavigate, onAdminLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [bannerError, setBannerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const errs = {};
    if (!EMAIL_REGEX.test(email.trim())) {
      errs.email = 'Enter a valid admin email, like admin1@infytel.com.';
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
    const res = await adminLogin({
      email: email.trim(),
      password,
    });
    setSubmitting(false);

    if (!res.ok || !res.data?.token) {
      setBannerError(res.message || 'Invalid admin email or password.');
      return;
    }

    const authSession = {
      token: res.data.token,
      tokenType: res.data.tokenType || 'Bearer',
      expiresAt: res.data.expiresAt || null,
      admin: res.data.admin,
    };

    if (onAdminLoginSuccess) {
      onAdminLoginSuccess(authSession);
    }
  };

  const inputBaseClass = (hasErr) =>
    `w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#0B1325]/95 border transition-colors ${
      hasErr
        ? 'border-rose-400/55 focus-within:border-rose-400'
        : 'border-white/[0.1] focus-within:border-[#38BDF8]/65'
    }`;

  return (
    <div className="min-h-screen w-full hero-cyber-bg text-white relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-6 sm:pt-8 pb-16 relative z-10">
        {/* Top-Left Infytel Logo */}
        <div className="mb-10 sm:mb-14 flex items-center justify-between">
          <InfytelLogo
            onClick={() => onNavigate && onNavigate('home')}
            className="h-8 sm:h-9 w-auto"
          />
          <button
            type="button"
            onClick={() => onNavigate && onNavigate('home')}
            className="text-xs text-slate-400 hover:text-white transition-colors"
          >
            View public website →
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Admin Login Card */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1A2F] border border-[#38BDF8]/25 text-[10.5px] font-mono uppercase tracking-[0.18em] text-[#38BDF8] mb-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>INFYTEL ADMIN PORTAL</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] mb-2.5">
              <span className="text-white">Content Control</span>
              <br />
              <span className="text-[#38BDF8]">&amp; Approvals.</span>
            </h1>
            <p className="text-xs sm:text-[13.5px] text-slate-400 mb-7 max-w-md">
              Sign in as Editor (Admin 1) to propose Home Vision &amp; Mission updates, or Approver (Admin 2) to review and publish changes.
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-4 max-w-md">
              {bannerError && (
                <div className="px-3.5 py-2.5 rounded-xl bg-rose-500/10 border border-rose-400/40 text-xs text-rose-300">
                  {bannerError}
                </div>
              )}

              <div>
                <label className="block text-[11.5px] font-semibold text-slate-200 mb-1.5">
                  Admin Email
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
                        const next = { ...prev };
                        delete next.email;
                        return next;
                      });
                    }}
                    placeholder="admin1@infytel.com"
                    className="w-full bg-transparent text-xs sm:text-[13px] text-white placeholder-slate-500 outline-none"
                  />
                </div>
                {fieldErrors.email && (
                  <p className="mt-1 text-[11px] font-medium text-rose-400">{fieldErrors.email}</p>
                )}
              </div>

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
                        const next = { ...prev };
                        delete next.password;
                        return next;
                      });
                    }}
                    placeholder="Enter admin password"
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

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-[#38C6F4] hover:bg-[#56D2FA] disabled:bg-[#1F6A8A] text-[#04101E] text-xs sm:text-[13.5px] font-semibold flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(56,198,244,0.28)] active:scale-[0.99] transition-all mt-2"
              >
                <span>{submitting ? 'Signing in...' : 'Sign in to Home CMS'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Right Column: Role Summary Visual */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="w-full max-w-md rounded-2xl bg-[#0B1325]/90 border border-white/[0.08] p-6 sm:p-8 shadow-2xl space-y-5">
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#38BDF8]">
                TWO-STEP GOVERNANCE FLOW
              </div>

              <div className="rounded-xl bg-[#101C36] border border-[#38BDF8]/25 p-4 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Admin 1 · Editor</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#38BDF8]/15 text-[#38BDF8] text-[10px] font-mono">
                    EDITOR
                  </span>
                </div>
                <p className="text-[11.5px] text-slate-400 leading-relaxed">
                  Opens directly on the Infytel Home page, edits the Vision &amp; Mission section, and submits changes for review.
                </p>
              </div>

              <div className="rounded-xl bg-[#101C36] border border-amber-400/25 p-4 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Admin 2 · Approver</span>
                  <span className="px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-300 text-[10px] font-mono">
                    APPROVER
                  </span>
                </div>
                <p className="text-[11.5px] text-slate-400 leading-relaxed">
                  Receives Admin 1&apos;s pending Vision &amp; Mission change requests, reviews old vs. new diffs, and approves or rejects with a reason.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
