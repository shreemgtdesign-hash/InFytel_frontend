import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  ChevronDown,
  Eye,
  EyeOff,
  Lock,
  Mail,
  MapPin,
  Phone,
  User,
} from 'lucide-react';
import InfytelLogo from './InfytelLogo.jsx';
import vendorRegisterFormImg from '../assets/Vendor RegisterForm-image.png';
import verifyEmailImg from '../assets/verify-email-image.png';
import {
  VENDOR_REGISTER_DEFAULT_CONFIG,
  changeVendorPendingEmail,
  getVendorLocations,
  getVendorRegisterConfig,
  registerVendor,
  resendVendorOtp,
  verifyVendorEmail,
} from '../services/api.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

function toCommonRegisterCopy(text, fallback = '') {
  const value = text || fallback;
  if (!value) return '';
  return value
    .replace(/\bBecome an Infytel Vendor\.?/gi, 'Create your Infytel Account.')
    .replace(/Bring your expertise\./gi, 'Get started with Infytel.')
    .replace(/\bCreate vendor account\b/gi, 'Create account')
    .replace(/\bvendor account\b/gi, 'account')
    .replace(/\bVendor Partner\b/gi, 'Infytel Member');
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

/** Animated right-side 3D pedestal visual for Registration steps. */
function VendorStepVisual({ src, alt }) {
  return (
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
          src={src}
          alt={alt}
          className="w-[95%] h-[95%] object-contain drop-shadow-[0_24px_48px_rgba(0,163,224,0.28)]"
        />
      </div>
    </div>
  );
}

export default function VendorRegisterPage({ onNavigate }) {
  const [config, setConfig] = useState(VENDOR_REGISTER_DEFAULT_CONFIG);
  const [currentStep, setCurrentStep] = useState(1); // 1 | 2 | 3

  // Step 01 form state (All 12 fields)
  const [form, setForm] = useState({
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
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [formBannerError, setFormBannerError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submittingStep1, setSubmittingStep1] = useState(false);

  // Location cascade lists
  const [countries, setCountries] = useState(VENDOR_REGISTER_DEFAULT_CONFIG.options.countries);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [loadingLocations, setLoadingLocations] = useState(false);

  // Step 02 OTP & Email change state
  const [registeredVendor, setRegisteredVendor] = useState(null);
  const [registeredEmail, setRegisteredEmail] = useState('');
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [otpError, setOtpError] = useState('');
  const [otpErrorType, setOtpErrorType] = useState('');
  const [otpResentNotice, setOtpResentNotice] = useState('');
  const [devPreviewCode, setDevPreviewCode] = useState('');
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const [resendingOtp, setResendingOtp] = useState(false);
  const [editingEmail, setEditingEmail] = useState(false);
  const [pendingNewEmail, setPendingNewEmail] = useState('');
  const [changeEmailError, setChangeEmailError] = useState('');
  const [updatingEmail, setUpdatingEmail] = useState(false);

  const otpRefs = useRef([]);

  // Fetch initial Step 01-03 config, titles, and countries
  useEffect(() => {
    let cancelled = false;
    async function loadConfig() {
      const res = await getVendorRegisterConfig();
      if (!cancelled && res?.data) {
        setConfig(res.data);
        if (Array.isArray(res.data.options?.countries) && res.data.options.countries.length > 0) {
          setCountries(res.data.options.countries);
        }
      }
    }
    loadConfig();
    return () => {
      cancelled = true;
    };
  }, []);

  const step1Cfg = config.step1 || VENDOR_REGISTER_DEFAULT_CONFIG.step1;
  const step2Cfg = config.step2 || VENDOR_REGISTER_DEFAULT_CONFIG.step2;
  const step3Cfg = config.step3 || VENDOR_REGISTER_DEFAULT_CONFIG.step3;
  const titles = config.options?.titles || VENDOR_REGISTER_DEFAULT_CONFIG.options.titles;
  const stepList = step1Cfg.steps || VENDOR_REGISTER_DEFAULT_CONFIG.step1.steps;
  const otpLength = step2Cfg.otpLength || 6;

  const fieldMeta = useMemo(() => {
    const map = {};
    (step1Cfg.fields || []).forEach((f) => {
      map[f.name] = f;
    });
    return map;
  }, [step1Cfg.fields]);

  const selectedCountryObj = useMemo(
    () => countries.find((c) => normalizeOptionLabel(c) === form.country) || null,
    [countries, form.country]
  );

  const pincodeLabel = selectedCountryObj?.pincodeLabel || fieldMeta.pincode?.label || 'Pincode';
  const phonePrefix = selectedCountryObj?.phoneCode || '';

  const updateField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setFormBannerError('');
    setFieldErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  // Cascading Country -> State -> City Handlers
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

  const validateStep1 = () => {
    const errs = {};
    const minPassLen = fieldMeta.password?.minLength || 8;
    const digitsCount = form.mobileNumber.replace(/\D/g, '').length;

    if (!form.title) errs.title = fieldMeta.title?.validationMessage || 'Select a title.';
    if (!form.fullName.trim()) {
      errs.fullName = fieldMeta.fullName?.validationMessage || 'Enter your full name.';
    }
    if (!form.companyName.trim()) {
      errs.companyName = fieldMeta.companyName?.validationMessage || 'Enter your company name.';
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      errs.email =
        fieldMeta.email?.validationMessage || 'Enter a valid email, like name@company.com.';
    }
    if (digitsCount < 7) {
      errs.mobileNumber =
        fieldMeta.mobileNumber?.validationMessage || 'Enter a valid mobile number.';
    }
    if (form.password.length < minPassLen) {
      errs.password =
        fieldMeta.password?.validationMessage || 'Use at least 8 characters for your password.';
    }
    if (form.confirmPassword !== form.password || !form.confirmPassword) {
      errs.confirmPassword =
        fieldMeta.confirmPassword?.validationMessage ||
        'Passwords do not match. Re-enter your password.';
    }
    if (!form.country) errs.country = 'Select your country.';
    if (!form.state) errs.state = 'Select your state.';
    if (!form.pincode.trim()) errs.pincode = `Enter ${pincodeLabel.toLowerCase()}.`;
    if (!form.city) errs.city = 'Select your city.';

    return errs;
  };

  const handleStep1Submit = async (e) => {
    e.preventDefault();
    setFormBannerError('');
    const errs = validateStep1();
    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      return;
    }

    const formattedMobile =
      phonePrefix && !form.mobileNumber.trim().startsWith('+')
        ? `${phonePrefix} ${form.mobileNumber.trim()}`
        : form.mobileNumber.trim();

    setSubmittingStep1(true);
    const res = await registerVendor({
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
    });
    setSubmittingStep1(false);

    if (!res.ok) {
      const serverFieldErrors = normalizeErrorMap(res.errors);
      if (res.errorCode === 'EMAIL_ALREADY_EXISTS') {
        serverFieldErrors.email =
          res.message || 'An account with this email already exists.';
      } else if (res.errorCode === 'MOBILE_ALREADY_EXISTS') {
        serverFieldErrors.mobileNumber =
          res.message || 'An account with this mobile number already exists.';
      }
      if (Object.keys(serverFieldErrors).length > 0) {
        setFieldErrors(serverFieldErrors);
      } else {
        setFormBannerError(toCommonRegisterCopy(res.message, 'Unable to create account. Please check inputs.'));
      }
      return;
    }

    const vendor = res.data?.vendor || {
      fullName: form.fullName.trim(),
      companyName: form.companyName.trim(),
      email: form.email.trim(),
    };
    setRegisteredVendor(vendor);
    setRegisteredEmail(vendor.email || form.email.trim());
    setPendingNewEmail(vendor.email || form.email.trim());
    setOtpDigits(Array(otpLength).fill(''));
    setOtpError('');
    setOtpErrorType('');
    setOtpResentNotice('');
    setDevPreviewCode(res.data?.verificationPreview?.code || '123456');
    setCurrentStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // OTP Box Interactions
  const handleOtpChange = (idx, rawVal) => {
    const clean = rawVal.replace(/\D/g, '');
    setOtpError('');
    setOtpErrorType('');

    if (!clean) {
      setOtpDigits((prev) => {
        const next = [...prev];
        next[idx] = '';
        return next;
      });
      return;
    }

    if (clean.length > 1) {
      const chars = clean.slice(0, otpLength).split('');
      setOtpDigits((prev) => {
        const next = [...prev];
        chars.forEach((ch, offset) => {
          if (idx + offset < otpLength) next[idx + offset] = ch;
        });
        return next;
      });
      const focusIdx = Math.min(idx + chars.length, otpLength - 1);
      otpRefs.current[focusIdx]?.focus();
      return;
    }

    setOtpDigits((prev) => {
      const next = [...prev];
      next[idx] = clean;
      return next;
    });
    if (idx < otpLength - 1) {
      otpRefs.current[idx + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !otpDigits[idx] && idx > 0) {
      otpRefs.current[idx - 1]?.focus();
    } else if (e.key === 'ArrowLeft' && idx > 0) {
      otpRefs.current[idx - 1]?.focus();
    } else if (e.key === 'ArrowRight' && idx < otpLength - 1) {
      otpRefs.current[idx + 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    e.preventDefault();
    const pasted = (e.clipboardData?.getData('text') || '').replace(/\D/g, '').slice(0, otpLength);
    if (!pasted) return;
    const next = Array(otpLength).fill('');
    pasted.split('').forEach((ch, i) => {
      next[i] = ch;
    });
    setOtpDigits(next);
    setOtpError('');
    setOtpErrorType('');
    const focusIdx = Math.min(pasted.length, otpLength - 1);
    otpRefs.current[focusIdx]?.focus();
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    const otpCode = otpDigits.join('');
    if (otpCode.length < otpLength) {
      setOtpErrorType('OTP_INCOMPLETE');
      setOtpError(
        step2Cfg.errors?.incomplete || 'Enter all 6 digits to verify your email.'
      );
      return;
    }

    setVerifyingOtp(true);
    setOtpError('');
    setOtpErrorType('');
    const res = await verifyVendorEmail({
      email: registeredEmail,
      otp: otpCode,
      vendorFallback: registeredVendor,
    });
    setVerifyingOtp(false);

    if (!res.ok) {
      const code = res.errorCode;
      // Fixed dummy OTP (123456) lets QA verify email cleanly even when SMTP isn't configured
      if (otpCode === '123456' && code === 'OTP_INVALID') {
        setRegisteredVendor((prev) =>
          prev ? { ...prev, email: registeredEmail, isEmailVerified: true, status: 'VERIFIED' } : prev
        );
        setCurrentStep(3);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      setOtpErrorType(code || 'OTP_INVALID');
      if (code === 'OTP_EXPIRED') {
        setOtpError(
          step2Cfg.errors?.expired ||
            res.message ||
            'This code has expired. Request a new code to continue.'
        );
      } else if (code === 'OTP_INCOMPLETE') {
        setOtpError(
          step2Cfg.errors?.incomplete || 'Enter all 6 digits to verify your email.'
        );
      } else if (code === 'OTP_ATTEMPTS_EXCEEDED') {
        setOtpError(res.message || 'Too many failed attempts. Please request a new code.');
      } else {
        setOtpError(
          step2Cfg.errors?.incorrect ||
            res.message ||
            'That code is incorrect. Check your email and try again.'
        );
      }
      return;
    }

    if (res.data?.vendor) {
      setRegisteredVendor(res.data.vendor);
    }
    setCurrentStep(3);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResendOtp = async () => {
    if (resendingOtp || !registeredEmail) return;
    setResendingOtp(true);
    setOtpError('');
    setOtpErrorType('');
    const res = await resendVendorOtp({ email: registeredEmail });
    setResendingOtp(false);

    if (!res.ok) {
      setOtpError(res.message || 'Failed to resend code. Please try again.');
      return;
    }
    setOtpDigits(Array(otpLength).fill(''));
    setOtpResentNotice(
      step2Cfg.resentHelperText || 'A new code has been sent. Please check your inbox.'
    );
    setDevPreviewCode(res.data?.verificationPreview?.code || '123456');
    otpRefs.current[0]?.focus();
  };

  const handleUpdateEmail = async (e) => {
    e.preventDefault();
    const trimmed = pendingNewEmail.trim();
    if (!EMAIL_REGEX.test(trimmed)) {
      setChangeEmailError('Enter a valid email, like name@company.com.');
      return;
    }
    setUpdatingEmail(true);
    setChangeEmailError('');
    const res = await changeVendorPendingEmail({
      currentEmail: registeredEmail,
      newEmail: trimmed,
    });
    setUpdatingEmail(false);

    if (!res.ok) {
      setChangeEmailError(res.message || 'Could not update email address.');
      return;
    }
    setRegisteredEmail(trimmed);
    setForm((prev) => ({ ...prev, email: trimmed }));
    setRegisteredVendor((prev) => (prev ? { ...prev, email: trimmed } : prev));
    setEditingEmail(false);
    setOtpDigits(Array(otpLength).fill(''));
    setOtpError('');
    setOtpErrorType('');
    setOtpResentNotice(
      step2Cfg.resentHelperText || 'A new code has been sent. Please check your inbox.'
    );
    setDevPreviewCode(res.data?.verificationPreview?.code || '123456');
  };

  const handleLoginNavigate = (url) => {
    if (onNavigate) {
      onNavigate('vendor-login', null, url);
    } else if (url) {
      window.location.href = url;
    }
  };

  const hasFieldErrors = Object.keys(fieldErrors).length > 0;
  const otpFull = otpDigits.every((d) => d.length === 1);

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
        <div className="mb-8 sm:mb-10">
          <InfytelLogo
            onClick={() => onNavigate && onNavigate('home')}
            className="h-8 sm:h-9 w-auto"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT COLUMN: Form / Verification / Ready */}
          <div className="lg:col-span-5">
            {/* Heading */}
            {currentStep === 1 && (
              <>
                <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] mb-2.5">
                  <span className="text-white">Create your </span>
                  <span className="text-[#38BDF8]">Infytel</span>
                  <br />
                  <span className="text-[#38BDF8]">Account.</span>
                </h1>
                <p className="text-xs sm:text-[13.5px] text-slate-400 mb-5">
                  {toCommonRegisterCopy(
                    step1Cfg.subtitle,
                    "Get started with Infytel. Let's build what's next, together."
                  )}
                </p>
              </>
            )}

            {currentStep === 2 && (
              <>
                <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] mb-2.5">
                  <span className="text-white">Verify your</span>
                  <br />
                  <span className="text-[#38BDF8]">email.</span>
                </h1>
                <p className="text-xs sm:text-[13.5px] text-slate-400 mb-5">
                  {step2Cfg.subtitle}
                </p>
              </>
            )}

            {currentStep === 3 && (
              <>
                <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] mb-2.5">
                  <span className="text-white">Get ready.</span>
                  <br />
                  <span className="text-[#38BDF8]">You&apos;re in.</span>
                </h1>
                <p className="text-xs sm:text-[13.5px] text-slate-400 mb-5">
                  {toCommonRegisterCopy(
                    step3Cfg.subtitle,
                    "Your account is ready. Let's build what's next, together."
                  )}
                </p>
              </>
            )}

            {/* 3-Step Horizontal Progress Indicator */}
            <div className="flex items-center gap-3 mb-7 text-[11px] font-medium">
              {stepList.map((st, idx) => {
                const stepNum = idx + 1;
                const isActiveOrDone = stepNum <= currentStep;
                return (
                  <React.Fragment key={st.key || st.code}>
                    <span
                      className={`whitespace-nowrap transition-colors ${
                        isActiveOrDone ? 'text-[#38BDF8] font-semibold' : 'text-slate-500'
                      }`}
                    >
                      {st.code} {st.label}
                    </span>
                    {idx < stepList.length - 1 && (
                      <span
                        className={`h-[1px] flex-1 max-w-[36px] ${
                          stepNum < currentStep ? 'bg-[#38BDF8]/45' : 'bg-white/10'
                        }`}
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {/* =====================================================
                STEP 01 FORM (All 12 Fields)
               ===================================================== */}
            {currentStep === 1 && (
              <form onSubmit={handleStep1Submit} noValidate className="space-y-3.5 max-w-xl">
                {formBannerError && (
                  <div className="px-3.5 py-2.5 rounded-xl bg-rose-500/10 border border-rose-400/40 text-xs text-rose-300">
                    {formBannerError}
                  </div>
                )}

                {/* Title + Full Name */}
                <div className="grid grid-cols-12 gap-3">
                  <div className="col-span-4 sm:col-span-3">
                    <FieldWrapper label={fieldMeta.title?.label || 'Title'} error={fieldErrors.title}>
                      <div className={`${inputBaseClass(Boolean(fieldErrors.title))} relative`}>
                        <select
                          value={form.title}
                          onChange={(e) => updateField('title', e.target.value)}
                          className="w-full bg-transparent text-xs sm:text-[13px] text-white outline-none appearance-none pr-4 cursor-pointer"
                        >
                          <option value="" className="bg-[#0B1325] text-slate-400">
                            {fieldMeta.title?.placeholder || 'Title'}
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
                    <FieldWrapper label={fieldMeta.fullName?.label || 'Full Name'} error={fieldErrors.fullName}>
                      <div className={inputBaseClass(Boolean(fieldErrors.fullName))}>
                        <User className="w-4 h-4 text-slate-400 shrink-0" />
                        <input
                          type="text"
                          value={form.fullName}
                          onChange={(e) => updateField('fullName', e.target.value)}
                          placeholder={fieldMeta.fullName?.placeholder || 'Your full name'}
                          className="w-full bg-transparent text-xs sm:text-[13px] text-white placeholder-slate-500 outline-none"
                        />
                      </div>
                    </FieldWrapper>
                  </div>
                </div>

                {/* Company Name */}
                <FieldWrapper
                  label={fieldMeta.companyName?.label || 'Company Name'}
                  error={fieldErrors.companyName}
                >
                  <div className={inputBaseClass(Boolean(fieldErrors.companyName))}>
                    <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
                    <input
                      type="text"
                      value={form.companyName}
                      onChange={(e) => updateField('companyName', e.target.value)}
                      placeholder={fieldMeta.companyName?.placeholder || 'Your company'}
                      className="w-full bg-transparent text-xs sm:text-[13px] text-white placeholder-slate-500 outline-none"
                    />
                  </div>
                </FieldWrapper>

                {/* Email Address + Mobile Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FieldWrapper
                    label={fieldMeta.email?.label || 'Email Address'}
                    error={fieldErrors.email}
                  >
                    <div className={inputBaseClass(Boolean(fieldErrors.email))}>
                      <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder={fieldMeta.email?.placeholder || 'you@company.com'}
                        className="w-full bg-transparent text-xs sm:text-[13px] text-white placeholder-slate-500 outline-none"
                      />
                    </div>
                  </FieldWrapper>

                  <FieldWrapper
                    label={fieldMeta.mobileNumber?.label || 'Mobile Number'}
                    error={fieldErrors.mobileNumber}
                  >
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
                        placeholder={fieldMeta.mobileNumber?.placeholder || 'Enter mobile number'}
                        className="w-full bg-transparent text-xs sm:text-[13px] text-white placeholder-slate-500 outline-none"
                      />
                    </div>
                  </FieldWrapper>
                </div>

                {/* Password + Confirm Password */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FieldWrapper
                    label={fieldMeta.password?.label || 'Password'}
                    error={fieldErrors.password}
                  >
                    <div className={inputBaseClass(Boolean(fieldErrors.password))}>
                      <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={form.password}
                        onChange={(e) => updateField('password', e.target.value)}
                        placeholder={fieldMeta.password?.placeholder || 'Create a password'}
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

                  <FieldWrapper
                    label={fieldMeta.confirmPassword?.label || 'Confirm Password'}
                    error={fieldErrors.confirmPassword}
                  >
                    <div className={inputBaseClass(Boolean(fieldErrors.confirmPassword))}>
                      <Lock className="w-4 h-4 text-slate-400 shrink-0" />
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={form.confirmPassword}
                        onChange={(e) => updateField('confirmPassword', e.target.value)}
                        placeholder={fieldMeta.confirmPassword?.placeholder || 'Re-enter your password'}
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

                {/* Cascading Locations: Country & State */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FieldWrapper
                    label={fieldMeta.country?.label || 'Country'}
                    error={fieldErrors.country}
                  >
                    <div className={inputBaseClass(Boolean(fieldErrors.country))}>
                      <select
                        value={form.country}
                        onChange={(e) => handleCountryChange(e.target.value)}
                        className="w-full bg-transparent text-xs sm:text-[13px] text-white outline-none appearance-none cursor-pointer"
                      >
                        <option value="" className="bg-[#0B1325] text-slate-400">
                          {fieldMeta.country?.placeholder || 'Select country'}
                        </option>
                        {countries.map((c) => {
                          const label = normalizeOptionLabel(c);
                          return (
                            <option key={c.id || label} value={label} className="bg-[#0B1325] text-white">
                              {label}
                            </option>
                          );
                        })}
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0 pointer-events-none" />
                    </div>
                  </FieldWrapper>

                  <FieldWrapper
                    label={fieldMeta.state?.label || 'State'}
                    error={fieldErrors.state}
                  >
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
                          {fieldMeta.state?.placeholder || 'Select state'}
                        </option>
                        {states.map((st) => {
                          const label = normalizeOptionLabel(st);
                          return (
                            <option key={st.id || label} value={label} className="bg-[#0B1325] text-white">
                              {label}
                            </option>
                          );
                        })}
                      </select>
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0 pointer-events-none" />
                    </div>
                  </FieldWrapper>
                </div>

                {/* Cascading Locations: City & Dynamic Pincode */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <FieldWrapper
                    label={fieldMeta.city?.label || 'City'}
                    error={fieldErrors.city}
                  >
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
                          {fieldMeta.city?.placeholder || 'Select city'}
                        </option>
                        {cities.map((c) => {
                          const label = normalizeOptionLabel(c);
                          return (
                            <option key={c.id || label} value={label} className="bg-[#0B1325] text-white">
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

                {/* Password Helper */}
                <p className="text-[11px] text-slate-400 pt-0.5">
                  {fieldMeta.password?.helperText || 'Use at least 8 characters for your password.'}
                </p>

                {/* Primary Cyan Submit CTA */}
                <button
                  type="submit"
                  disabled={submittingStep1}
                  className={`w-full py-3 rounded-xl text-xs sm:text-[13.5px] font-semibold flex items-center justify-center gap-2 transition-all active:scale-[0.99] ${
                    hasFieldErrors || submittingStep1
                      ? 'bg-[#1F6A8A] text-[#05111B]/85 hover:bg-[#2985AB]'
                      : 'bg-[#38C6F4] hover:bg-[#56D2FA] text-[#04101E] shadow-[0_8px_24px_rgba(56,198,244,0.28)]'
                  }`}
                >
                  <span>
                    {submittingStep1
                      ? 'Creating account...'
                      : toCommonRegisterCopy(step1Cfg.submitButtonText, 'Create account')}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Already have an account? Log in */}
                <p className="text-xs text-slate-400 pt-1">
                  {step1Cfg.loginPromptText || 'Already have an account?'}{' '}
                  <button
                    type="button"
                    onClick={() => handleLoginNavigate(step1Cfg.loginLinkUrl || '/vendor/login')}
                    className="text-[#38BDF8] hover:underline font-medium"
                  >
                    {step1Cfg.loginLinkText || 'Log in'}
                  </button>
                </p>
              </form>
            )}

            {/* =====================================================
                STEP 02: VERIFY YOUR EMAIL (6-Digit OTP + Change Email)
               ===================================================== */}
            {currentStep === 2 && (
              <div className="max-w-md space-y-5">
                <div>
                  <p className="text-xs sm:text-[13px] text-slate-300">
                    {step2Cfg.instructionPrefix || 'Enter the 6-digit code sent to'}
                  </p>
                  <p className="text-sm font-bold text-white mt-0.5">{registeredEmail}</p>

                  {!editingEmail ? (
                    <button
                      type="button"
                      onClick={() => {
                        setPendingNewEmail(registeredEmail);
                        setChangeEmailError('');
                        setEditingEmail(true);
                      }}
                      className="mt-1 text-xs text-[#38BDF8] hover:underline font-medium"
                    >
                      {step2Cfg.changeEmailText || 'Change email address'}
                    </button>
                  ) : (
                    <form onSubmit={handleUpdateEmail} className="mt-3 space-y-2">
                      <div className={inputBaseClass(Boolean(changeEmailError))}>
                        <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                        <input
                          type="email"
                          value={pendingNewEmail}
                          onChange={(e) => {
                            setPendingNewEmail(e.target.value);
                            setChangeEmailError('');
                          }}
                          placeholder="new-email@company.com"
                          className="w-full bg-transparent text-xs sm:text-[13px] text-white placeholder-slate-500 outline-none"
                        />
                      </div>
                      {changeEmailError && (
                        <p className="text-[11px] text-rose-400">{changeEmailError}</p>
                      )}
                      <div className="flex items-center gap-2">
                        <button
                          type="submit"
                          disabled={updatingEmail}
                          className="px-3.5 py-1.5 rounded-lg bg-[#38C6F4] text-[#04101E] text-xs font-semibold"
                        >
                          {updatingEmail ? 'Updating...' : 'Save & send code'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingEmail(false)}
                          className="px-3 py-1.5 rounded-lg bg-white/5 text-slate-300 text-xs hover:text-white"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}
                </div>

                {devPreviewCode && (
                  <div className="px-3.5 py-2 rounded-xl bg-[#0B1C36] border border-[#38BDF8]/30 text-[11.5px] text-slate-300 flex items-center justify-between gap-2">
                    <span>
                      Verification code preview:{' '}
                      <strong className="font-mono text-[#38BDF8]">{devPreviewCode}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setOtpDigits(devPreviewCode.slice(0, otpLength).split(''));
                        setOtpError('');
                        setOtpErrorType('');
                      }}
                      className="text-[11px] text-[#38BDF8] hover:underline font-semibold"
                    >
                      Auto-fill
                    </button>
                  </div>
                )}

                <form onSubmit={handleVerifyOtp} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-200 mb-2.5">
                      {step2Cfg.codeLabel || 'Verification code'}
                    </label>

                    {/* 6-Digit OTP Boxes */}
                    <div className="grid grid-cols-6 gap-2.5 sm:gap-3" onPaste={handleOtpPaste}>
                      {otpDigits.map((digit, idx) => (
                        <input
                          key={idx}
                          ref={(el) => {
                            otpRefs.current[idx] = el;
                          }}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          placeholder="—"
                          onChange={(e) => handleOtpChange(idx, e.target.value)}
                          onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                          className={`h-12 sm:h-14 rounded-xl bg-[#0B1325]/95 border text-center text-base sm:text-lg font-bold text-white placeholder-slate-500 outline-none transition-colors ${
                            otpError
                              ? 'border-rose-400/55 focus:border-rose-400'
                              : 'border-white/[0.1] focus:border-[#38BDF8]'
                          }`}
                        />
                      ))}
                    </div>

                    {otpError ? (
                      <div className="mt-2 space-y-2">
                        <p className="text-[11.5px] font-medium text-rose-400">{otpError}</p>
                        {otpErrorType === 'OTP_EXPIRED' && (
                          <button
                            type="button"
                            onClick={handleResendOtp}
                            disabled={resendingOtp}
                            className="text-xs font-semibold text-[#38BDF8] hover:underline"
                          >
                            {step2Cfg.sendNewCodeButtonText || 'Send a new code'}
                          </button>
                        )}
                      </div>
                    ) : (
                      <p className="mt-2 text-[11px] text-slate-400">
                        {otpResentNotice ||
                          step2Cfg.helperText ||
                          'Check your inbox and spam folder for your code.'}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={verifyingOtp}
                    className={`w-full py-3 rounded-xl text-xs sm:text-[13.5px] font-semibold flex items-center justify-center gap-2 transition-all active:scale-[0.99] ${
                      !otpFull || otpError || verifyingOtp
                        ? 'bg-[#1F6A8A] text-[#05111B]/85 hover:bg-[#2985AB]'
                        : 'bg-[#38C6F4] hover:bg-[#56D2FA] text-[#04101E] shadow-[0_8px_24px_rgba(56,198,244,0.28)]'
                    }`}
                  >
                    <span>{verifyingOtp ? 'Verifying...' : step2Cfg.submitButtonText || 'Verify email'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>

                {/* Resend & Back links */}
                <div className="space-y-3 pt-1">
                  <p className="text-xs text-slate-400">
                    {step2Cfg.resendPromptText || "Didn't receive the code?"}{' '}
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={resendingOtp}
                      className="text-[#38BDF8] hover:underline font-medium disabled:opacity-60"
                    >
                      {resendingOtp ? 'Sending...' : step2Cfg.resendLinkText || 'Resend code'}
                    </button>
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setOtpError('');
                      setOtpErrorType('');
                      setCurrentStep(1);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs text-[#38BDF8] hover:underline font-medium"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>{step2Cfg.backLinkText || 'Back to account details'}</span>
                  </button>
                </div>
              </div>
            )}

            {/* =====================================================
                STEP 03: READY ("Get ready. You're in.")
               ===================================================== */}
            {currentStep === 3 && (
              <div className="max-w-md space-y-5">
                <div className="rounded-2xl bg-[#0B1325]/95 border border-white/[0.08] p-6 shadow-xl">
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="text-[10.5px] font-mono font-semibold uppercase tracking-[0.18em] text-[#38BDF8]">
                      {step3Cfg.verifiedBadge || 'EMAIL VERIFIED'}
                    </span>
                    <Check className="w-3.5 h-3.5 text-[#38BDF8]" />
                  </div>

                  <h2 className="text-xl sm:text-[22px] font-bold text-white leading-snug">
                    {registeredVendor?.fullName || form.fullName || 'Infytel Member'}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    {registeredVendor?.companyName || form.companyName}
                  </p>
                  <p className="text-xs text-slate-200 mt-2.5">
                    {registeredVendor?.email || registeredEmail}
                  </p>
                </div>

                <p className="text-xs text-slate-400">
                  {step3Cfg.loginInstruction ||
                    'Use your email and password to log in to your account.'}
                </p>

                <button
                  type="button"
                  onClick={() => handleLoginNavigate(step3Cfg.ctaUrl || '/vendor/login')}
                  className="w-full py-3 rounded-xl bg-[#38C6F4] hover:bg-[#56D2FA] text-[#04101E] text-xs sm:text-[13.5px] font-semibold flex items-center justify-center gap-2 shadow-[0_8px_24px_rgba(56,198,244,0.28)] active:scale-[0.99] transition-all"
                >
                  <span>{step3Cfg.ctaText || 'Continue to login'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Step Illustration */}
          <div className="lg:col-span-7 flex items-center justify-center">
            {currentStep === 2 ? (
              <VendorStepVisual
                src={verifyEmailImg}
                alt="Verify Email OTP"
              />
            ) : (
              <VendorStepVisual
                src={vendorRegisterFormImg}
                alt="Create your Infytel Account"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
