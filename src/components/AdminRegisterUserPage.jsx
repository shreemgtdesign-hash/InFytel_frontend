import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Check,
  ChevronDown,
  Eye,
  EyeOff,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  User,
  UserPlus,
} from 'lucide-react';
import InfytelLogo from './InfytelLogo.jsx';
import vendorRegisterFormImg from '../assets/Vendor RegisterForm-image.png';
import {
  VENDOR_REGISTER_DEFAULT_CONFIG,
  createAdminUser,
  getVendorLocations,
  getVendorRegisterConfig,
} from '../services/api.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const USER_TYPE_OPTIONS = [
  { value: 'partner', label: 'Partner' },
  { value: 'vendor', label: 'Vendor' },
  { value: 'customer', label: 'Customer' },
  { value: 'Infytel_admin', label: 'Infytel Admin' },
  { value: 'Infytel_user', label: 'Infytel User' },
  { value: 'Infytel_super_user', label: 'Infytel Super User' },
];

const PARTNERSHIP_OPTIONS = [
  { value: 'PLATINUM', label: 'Platinum' },
  { value: 'GOLD', label: 'Gold' },
  { value: 'SILVER', label: 'Silver' },
  { value: 'BRONZE', label: 'Bronze' },
  { value: 'NEW', label: 'New Partnership' },
];

const INITIAL_FORM = {
  title: '',
  fullName: '',
  companyName: '',
  email: '',
  mobileNumber: '',
  password: '',
  confirmPassword: '',
  country: '',
  state: '',
  pincode: '',
  city: '',
  userType: 'vendor',
  partnership: 'GOLD',
};

function normalizeOptionLabel(opt) {
  if (!opt) return '';
  if (typeof opt === 'string') return opt;
  return opt.name || opt.label || opt.code || '';
}

function normalizeErrorMap(errors) {
  if (!errors) return {};
  if (Array.isArray(errors)) {
    return errors.reduce((acc, item) => {
      const key = item?.field || item?.path || item?.name;
      const msg = item?.message || item?.msg;
      if (key && msg) acc[key] = msg;
      return acc;
    }, {});
  }
  if (typeof errors === 'object') {
    return { ...errors };
  }
  return {};
}

function FieldWrapper({ label, error, children }) {
  return (
    <div>
      {label && (
        <label className="block text-[11.5px] font-semibold text-slate-200 mb-1.5">
          {label}
        </label>
      )}
      {children}
      {error && (
        <p className="mt-1 text-[11px] font-medium text-rose-400 leading-snug">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Admin-only user registration page submitting directly to POST /api/admin/users.
 */
export default function AdminRegisterUserPage({ adminSession, onNavigate, onAdminLogout }) {
  const [titles, setTitles] = useState(VENDOR_REGISTER_DEFAULT_CONFIG.options.titles);
  const [countries, setCountries] = useState(VENDOR_REGISTER_DEFAULT_CONFIG.options.countries);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [loadingLocations, setLoadingLocations] = useState(false);

  const [form, setForm] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [bannerError, setBannerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [createdUser, setCreatedUser] = useState(null);
  const [createdMessage, setCreatedMessage] = useState('');

  useEffect(() => {
    let cancelled = false;
    async function loadOptions() {
      const res = await getVendorRegisterConfig();
      if (!cancelled && res?.data?.options) {
        if (Array.isArray(res.data.options.titles) && res.data.options.titles.length > 0) {
          setTitles(res.data.options.titles);
        }
        if (Array.isArray(res.data.options.countries) && res.data.options.countries.length > 0) {
          setCountries(res.data.options.countries);
        }
      }
    }
    loadOptions();
    return () => {
      cancelled = true;
    };
  }, []);

  const selectedCountryObj = useMemo(
    () => countries.find((c) => normalizeOptionLabel(c) === form.country) || null,
    [countries, form.country]
  );

  const pincodeLabel = selectedCountryObj?.pincodeLabel || 'Pincode';
  const phonePrefix = selectedCountryObj?.phoneCode || '';

  const updateField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setBannerError('');
    setFieldErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const handleCountryChange = async (countryName) => {
    setForm((prev) => ({
      ...prev,
      country: countryName,
      state: '',
      city: '',
    }));
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.country;
      delete next.state;
      delete next.city;
      return next;
    });
    setCities([]);
    if (!countryName) {
      setStates([]);
      return;
    }
    setLoadingLocations(true);
    const res = await getVendorLocations({ country: countryName });
    setStates(res?.data?.states || []);
    setLoadingLocations(false);
  };

  const handleStateChange = async (stateName) => {
    setForm((prev) => ({
      ...prev,
      state: stateName,
      city: '',
    }));
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.state;
      delete next.city;
      return next;
    });
    if (!stateName) {
      setCities([]);
      return;
    }
    setLoadingLocations(true);
    const res = await getVendorLocations({ country: form.country, state: stateName });
    setCities(res?.data?.cities || []);
    setLoadingLocations(false);
  };

  const validate = () => {
    const errs = {};
    const digitsCount = form.mobileNumber.replace(/\D/g, '').length;

    if (!form.title) errs.title = 'Select a title.';
    if (!form.fullName.trim()) errs.fullName = 'Enter full name.';
    if (!form.companyName.trim()) errs.companyName = 'Enter company name.';
    if (!EMAIL_REGEX.test(form.email.trim())) {
      errs.email = 'Enter a valid email, like alex.morgan@nexora.com.';
    }
    if (digitsCount < 7) errs.mobileNumber = 'Enter a valid mobile number.';
    if (!form.userType) errs.userType = 'Select user type.';
    if (!form.partnership) errs.partnership = 'Select partnership tier.';
    if (form.password.length < 8) {
      errs.password = 'Use at least 8 characters for the password.';
    }
    if (form.confirmPassword !== form.password || !form.confirmPassword) {
      errs.confirmPassword = 'Passwords do not match. Re-enter password.';
    }
    if (!form.country) errs.country = 'Select a country.';
    if (!form.state) errs.state = 'Select a state.';
    if (!form.city) errs.city = 'Select a city.';
    if (!form.pincode.trim()) errs.pincode = `Enter ${pincodeLabel.toLowerCase()}.`;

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

    const compactPhone = form.mobileNumber.trim().replace(/\s+/g, '');
    const formattedMobile =
      phonePrefix && !compactPhone.startsWith('+')
        ? `${phonePrefix}${compactPhone}`
        : compactPhone;

    setSubmitting(true);
    const res = await createAdminUser(
      {
        title: form.title,
        fullName: form.fullName.trim(),
        companyName: form.companyName.trim(),
        email: form.email.trim(),
        mobileNumber: formattedMobile,
        password: form.password,
        confirmPassword: form.confirmPassword,
        country: form.country,
        state: form.state,
        pincode: form.pincode.trim(),
        city: form.city,
        userType: form.userType,
        partnership: form.partnership,
      },
      adminSession?.token
    );
    setSubmitting(false);

    if (!res.ok) {
      if (res.status === 401) {
        setBannerError('Your admin session has expired. Please sign in again.');
        return;
      }
      const serverErrs = normalizeErrorMap(res.errors);
      if (Object.keys(serverErrs).length > 0) {
        setFieldErrors(serverErrs);
      } else {
        setBannerError(res.message || 'Unable to register user. Please review the form.');
      }
      return;
    }

    setCreatedUser(res.data || null);
    setCreatedMessage(res.message || 'User created successfully');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setStates([]);
    setCities([]);
    setFieldErrors({});
    setBannerError('');
    setCreatedUser(null);
    setCreatedMessage('');
  };

  const hasFieldErrors = Object.keys(fieldErrors).length > 0;
  const inputBaseClass = (hasErr) =>
    `w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#0B1325]/95 border transition-colors ${
      hasErr
        ? 'border-rose-400/55 focus-within:border-rose-400'
        : 'border-white/[0.1] focus-within:border-[#38BDF8]/65'
    }`;

  return (
    <div className="min-h-screen w-full hero-cyber-bg text-white relative overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-6 sm:pt-8 pb-16 relative z-10">
        {/* Top Bar: Logo, Admin Role Indicator & Back to Home */}
        <div className="mb-8 sm:mb-10 flex flex-wrap items-center justify-between gap-4">
          <InfytelLogo
            onClick={() => onNavigate && onNavigate('home')}
            className="h-8 sm:h-9 w-auto"
          />

          <div className="flex items-center gap-3">
            {adminSession?.admin?.email && (
              <div className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0D1A2F]/90 border border-[#38BDF8]/25 text-[11px]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span className="font-mono uppercase tracking-wider text-[#38BDF8]">
                  {adminSession.admin.role || 'ADMIN'}
                </span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-200">{adminSession.admin.email}</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => onNavigate && onNavigate('home')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-slate-200 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Back to Home</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT COLUMN: Form or Created User Summary */}
          <div className="lg:col-span-6">
            {!createdUser ? (
              <>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D1A2F] border border-[#38BDF8]/25 text-[10.5px] font-mono uppercase tracking-[0.18em] text-[#38BDF8] mb-3.5">
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>ADMIN USER PROVISIONING</span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] mb-2.5">
                  <span className="text-white">Register </span>
                  <span className="text-[#38BDF8]">New User.</span>
                </h1>
                <p className="text-xs sm:text-[13.5px] text-slate-400 mb-6 max-w-lg">
                  Create an active vendor, partner, or client account and assign their partnership tier.
                </p>

                <form onSubmit={handleSubmit} noValidate className="space-y-3.5 max-w-xl">
                  {bannerError && (
                    <div className="px-3.5 py-2.5 rounded-xl bg-rose-500/10 border border-rose-400/40 text-xs text-rose-300 flex items-center justify-between gap-3">
                      <span>{bannerError}</span>
                      {bannerError.toLowerCase().includes('session') && onAdminLogout && (
                        <button
                          type="button"
                          onClick={onAdminLogout}
                          className="shrink-0 underline font-semibold text-rose-200 hover:text-white"
                        >
                          Sign in again
                        </button>
                      )}
                    </div>
                  )}

                  {/* Title + Full Name */}
                  <div className="grid grid-cols-12 gap-3">
                    <div className="col-span-4 sm:col-span-3">
                      <FieldWrapper label="Title" error={fieldErrors.title}>
                        <div className={`${inputBaseClass(Boolean(fieldErrors.title))} relative`}>
                          <select
                            value={form.title}
                            onChange={(e) => updateField('title', e.target.value)}
                            className="w-full bg-transparent text-xs sm:text-[13px] text-white outline-none appearance-none pr-4 cursor-pointer"
                          >
                            <option value="" className="bg-[#0B1325] text-slate-400">
                              Select
                            </option>
                            {titles.map((t) => (
                              <option
                                key={t.id || t.label}
                                value={t.label}
                                className="bg-[#0B1325] text-white"
                              >
                                {t.label}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0 pointer-events-none" />
                        </div>
                      </FieldWrapper>
                    </div>

                    <div className="col-span-8 sm:col-span-9">
                      <FieldWrapper label="Full Name" error={fieldErrors.fullName}>
                        <div className={inputBaseClass(Boolean(fieldErrors.fullName))}>
                          <User className="w-4 h-4 text-slate-400 shrink-0" />
                          <input
                            type="text"
                            value={form.fullName}
                            onChange={(e) => updateField('fullName', e.target.value)}
                            placeholder="Alex Morgan"
                            className="w-full bg-transparent text-xs sm:text-[13px] text-white placeholder-slate-500 outline-none"
                          />
                        </div>
                      </FieldWrapper>
                    </div>
                  </div>

                  {/* Company Name */}
                  <FieldWrapper label="Company Name" error={fieldErrors.companyName}>
                    <div className={inputBaseClass(Boolean(fieldErrors.companyName))}>
                      <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
                      <input
                        type="text"
                        value={form.companyName}
                        onChange={(e) => updateField('companyName', e.target.value)}
                        placeholder="Nexora Technologies"
                        className="w-full bg-transparent text-xs sm:text-[13px] text-white placeholder-slate-500 outline-none"
                      />
                    </div>
                  </FieldWrapper>

                  {/* Email Address + Mobile Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FieldWrapper label="Email Address" error={fieldErrors.email}>
                      <div className={inputBaseClass(Boolean(fieldErrors.email))}>
                        <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          placeholder="alex.morgan@nexora.com"
                          className="w-full bg-transparent text-xs sm:text-[13px] text-white placeholder-slate-500 outline-none"
                        />
                      </div>
                    </FieldWrapper>

                    <FieldWrapper label="Mobile Number" error={fieldErrors.mobileNumber}>
                      <div className={inputBaseClass(Boolean(fieldErrors.mobileNumber))}>
                        <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                        {phonePrefix && (
                          <span className="text-[11px] font-mono text-[#38BDF8] shrink-0">
                            {phonePrefix}
                          </span>
                        )}
                        <input
                          type="tel"
                          value={form.mobileNumber}
                          onChange={(e) => updateField('mobileNumber', e.target.value)}
                          placeholder="9876543210"
                          className="w-full bg-transparent text-xs sm:text-[13px] text-white placeholder-slate-500 outline-none"
                        />
                      </div>
                    </FieldWrapper>
                  </div>

                  {/* User Type + Partnership Tier */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FieldWrapper label="User Type" error={fieldErrors.userType}>
                      <div className={inputBaseClass(Boolean(fieldErrors.userType))}>
                        <Briefcase className="w-4 h-4 text-slate-400 shrink-0" />
                        <select
                          value={form.userType}
                          onChange={(e) => updateField('userType', e.target.value)}
                          className="w-full bg-transparent text-xs sm:text-[13px] text-white outline-none appearance-none cursor-pointer"
                        >
                          {USER_TYPE_OPTIONS.map((opt) => (
                            <option
                              key={opt.value}
                              value={opt.value}
                              className="bg-[#0B1325] text-white"
                            >
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0 pointer-events-none" />
                      </div>
                    </FieldWrapper>

                    <FieldWrapper label="Partnership Tier" error={fieldErrors.partnership}>
                      <div className={inputBaseClass(Boolean(fieldErrors.partnership))}>
                        <Award className="w-4 h-4 text-slate-400 shrink-0" />
                        <select
                          value={form.partnership}
                          onChange={(e) => updateField('partnership', e.target.value)}
                          className="w-full bg-transparent text-xs sm:text-[13px] text-white outline-none appearance-none cursor-pointer"
                        >
                          {PARTNERSHIP_OPTIONS.map((opt) => (
                            <option
                              key={opt.value}
                              value={opt.value}
                              className="bg-[#0B1325] text-white"
                            >
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0 pointer-events-none" />
                      </div>
                    </FieldWrapper>
                  </div>

                  {/* Password + Confirm Password */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FieldWrapper label="Password" error={fieldErrors.password}>
                      <div className={inputBaseClass(Boolean(fieldErrors.password))}>
                        <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={form.password}
                          onChange={(e) => updateField('password', e.target.value)}
                          placeholder="Create a password"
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
                    </FieldWrapper>

                    <FieldWrapper label="Confirm Password" error={fieldErrors.confirmPassword}>
                      <div className={inputBaseClass(Boolean(fieldErrors.confirmPassword))}>
                        <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          value={form.confirmPassword}
                          onChange={(e) => updateField('confirmPassword', e.target.value)}
                          placeholder="Re-enter password"
                          className="w-full bg-transparent text-xs sm:text-[13px] text-white placeholder-slate-500 outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword((p) => !p)}
                          aria-label="Toggle confirm password visibility"
                          className="text-slate-400 hover:text-white transition-colors"
                        >
                          {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </FieldWrapper>
                  </div>

                  {/* Country & State */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FieldWrapper label="Country" error={fieldErrors.country}>
                      <div className={inputBaseClass(Boolean(fieldErrors.country))}>
                        <select
                          value={form.country}
                          onChange={(e) => handleCountryChange(e.target.value)}
                          className="w-full bg-transparent text-xs sm:text-[13px] text-white outline-none appearance-none cursor-pointer"
                        >
                          <option value="" className="bg-[#0B1325] text-slate-400">
                            Select country
                          </option>
                          {countries.map((c) => {
                            const label = normalizeOptionLabel(c);
                            return (
                              <option
                                key={c.id || label}
                                value={label}
                                className="bg-[#0B1325] text-white"
                              >
                                {label}
                              </option>
                            );
                          })}
                        </select>
                        <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0 pointer-events-none" />
                      </div>
                    </FieldWrapper>

                    <FieldWrapper label="State" error={fieldErrors.state}>
                      <div
                        className={`${inputBaseClass(Boolean(fieldErrors.state))} ${
                          !form.country ? 'opacity-55' : ''
                        }`}
                      >
                        <select
                          value={form.state}
                          disabled={!form.country || loadingLocations}
                          onChange={(e) => handleStateChange(e.target.value)}
                          className="w-full bg-transparent text-xs sm:text-[13px] text-white outline-none appearance-none cursor-pointer disabled:cursor-not-allowed"
                        >
                          <option value="" className="bg-[#0B1325] text-slate-400">
                            Select state
                          </option>
                          {states.map((st) => {
                            const label = normalizeOptionLabel(st);
                            return (
                              <option
                                key={st.id || label}
                                value={label}
                                className="bg-[#0B1325] text-white"
                              >
                                {label}
                              </option>
                            );
                          })}
                        </select>
                        <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0 pointer-events-none" />
                      </div>
                    </FieldWrapper>
                  </div>

                  {/* City & Pincode */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <FieldWrapper label="City" error={fieldErrors.city}>
                      <div
                        className={`${inputBaseClass(Boolean(fieldErrors.city))} ${
                          !form.state ? 'opacity-55' : ''
                        }`}
                      >
                        <select
                          value={form.city}
                          disabled={!form.state || loadingLocations}
                          onChange={(e) => updateField('city', e.target.value)}
                          className="w-full bg-transparent text-xs sm:text-[13px] text-white outline-none appearance-none cursor-pointer disabled:cursor-not-allowed"
                        >
                          <option value="" className="bg-[#0B1325] text-slate-400">
                            Select city
                          </option>
                          {cities.map((c) => {
                            const label = normalizeOptionLabel(c);
                            return (
                              <option
                                key={c.id || label}
                                value={label}
                                className="bg-[#0B1325] text-white"
                              >
                                {label}
                              </option>
                            );
                          })}
                        </select>
                        <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0 pointer-events-none" />
                      </div>
                    </FieldWrapper>

                    <FieldWrapper label={pincodeLabel} error={fieldErrors.pincode}>
                      <div className={inputBaseClass(Boolean(fieldErrors.pincode))}>
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <input
                          type="text"
                          value={form.pincode}
                          onChange={(e) => updateField('pincode', e.target.value)}
                          placeholder={`Enter ${pincodeLabel.toLowerCase()}`}
                          className="w-full bg-transparent text-xs sm:text-[13px] text-white placeholder-slate-500 outline-none"
                        />
                      </div>
                    </FieldWrapper>
                  </div>

                  <p className="text-[11px] text-slate-400 pt-0.5">
                    Use at least 8 characters for the user&apos;s password.
                  </p>

                  <button
                    type="submit"
                    disabled={submitting}
                    className={`w-full py-3 rounded-xl text-xs sm:text-[13.5px] font-semibold flex items-center justify-center gap-2 transition-all active:scale-[0.99] ${
                      hasFieldErrors || submitting
                        ? 'bg-[#1F6A8A] text-[#05111B]/85 hover:bg-[#2985AB]'
                        : 'bg-[#38C6F4] hover:bg-[#56D2FA] text-[#04101E] shadow-[0_8px_24px_rgba(56,198,244,0.28)]'
                    }`}
                  >
                    <span>{submitting ? 'Registering user...' : 'Register user'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </>
            ) : (
              <div className="max-w-md space-y-5">
                <div>
                  <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] mb-2.5">
                    <span className="text-white">User </span>
                    <span className="text-[#38BDF8]">Created.</span>
                  </h1>
                  <p className="text-xs sm:text-[13.5px] text-slate-400">
                    {createdMessage}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#0B1325]/95 border border-white/[0.08] p-6 shadow-xl space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.18em] text-[#38BDF8]">
                        ACCOUNT ACTIVE
                      </span>
                      <Check className="w-3.5 h-3.5 text-[#38BDF8]" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      {createdUser.userType && (
                        <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] font-mono uppercase tracking-wider text-slate-200">
                          {createdUser.userType}
                        </span>
                      )}
                      {createdUser.partnership && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#38BDF8]/15 border border-[#38BDF8]/30 text-[10px] font-mono uppercase tracking-wider text-[#38BDF8]">
                          {createdUser.partnership}
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <h2 className="text-xl sm:text-[22px] font-bold text-white leading-snug">
                      {createdUser.title ? `${createdUser.title} ` : ''}
                      {createdUser.fullName}
                    </h2>
                    <p className="text-xs text-slate-400 mt-1">{createdUser.companyName}</p>
                  </div>

                  <div className="pt-2 border-t border-white/[0.06] space-y-1 text-xs text-slate-300">
                    <p>{createdUser.email}</p>
                    <p className="text-slate-400">{createdUser.mobileNumber}</p>
                    <p className="text-slate-400">
                      {[createdUser.city, createdUser.state, createdUser.country]
                        .filter(Boolean)
                        .join(', ')}
                      {createdUser.pincode ? ` - ${createdUser.pincode}` : ''}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex-1 py-3 px-5 rounded-xl bg-[#38C6F4] hover:bg-[#56D2FA] text-[#04101E] text-xs sm:text-[13.5px] font-semibold flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(56,198,244,0.28)] active:scale-[0.99] transition-all"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Register another user</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate && onNavigate('home')}
                    className="py-3 px-5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs sm:text-[13px] font-medium transition-all"
                  >
                    Back to Home
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Animated 3D Pedestal Visual */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-full max-w-[440px] sm:max-w-[480px] lg:max-w-[530px] xl:max-w-[560px] aspect-square flex items-center justify-center animate-hero-scale-in">
              <div
                className="absolute inset-6 rounded-full blur-3xl opacity-55 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 50% 48%, rgba(56, 189, 248, 0.34) 0%, rgba(225, 44, 44, 0.12) 65%, transparent 80%)',
                }}
              />
              <div className="relative w-full h-full flex items-center justify-center animate-floating">
                <img
                  src={vendorRegisterFormImg}
                  alt="Register New Infytel User"
                  className="w-[95%] h-[95%] object-contain drop-shadow-[0_24px_48px_rgba(0,163,224,0.28)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
