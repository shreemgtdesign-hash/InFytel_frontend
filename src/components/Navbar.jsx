import React, { useState } from 'react';
import { 
  Menu, X, ChevronDown, Sun, Moon, ArrowUpRight, UserPlus,
  Bot, CreditCard, Cloud, ShieldCheck, Users, Server, Code, Phone, Mail
} from 'lucide-react';
import InfytelLogo from './InfytelLogo.jsx';

export default function Navbar({ 
  currentRoute = 'home', 
  onNavigate, 
  onOpenQuote,
  isLiveApi = false,
  isDark = true,
  onToggleTheme,
  isAdmin = false,
  onRegisterUser,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);

  const practiceItems = [
    { name: 'AI & Automation', slug: 'ai-automation', icon: Bot, desc: 'Conversational chatbots & RPA workflows' },
    { name: 'Financial Technology', slug: 'financial-technology', icon: CreditCard, desc: 'Core banking & Feitian Smart POS' },
    { name: 'Cloud & Data', slug: 'cloud-data', icon: Cloud, desc: 'Enterprise migration & high availability' },
    { name: 'Cybersecurity', slug: 'cybersecurity', icon: ShieldCheck, desc: 'Zero-trust defense & HSM authentication' },
    { name: 'Enterprise Collaboration', slug: 'enterprise-collaboration', icon: Users, desc: 'ITSM & Freshservice helpdesk' },
    { name: 'Infrastructure & Hardware', slug: 'infrastructure-hardware', icon: Server, desc: 'Cisco networking & Dell PowerEdge' },
    { name: 'Digital & Engineering', slug: 'digital-engineering', icon: Code, desc: 'Custom React & Node applications' },
  ];

  const handleNav = (route, sectionId = null, practiceSlug = null) => {
    setMobileMenuOpen(false);
    setServicesDropdown(false);
    if (onNavigate) onNavigate(route, sectionId, practiceSlug);
  };

  return (
    <header 
      className="sticky top-0 z-50 w-full bg-[#030712]/60 backdrop-blur-md border-b border-white/[0.04] transition-all duration-200 animate-hero-fade-down"
      style={{ animationDelay: '50ms' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between">
        
        {/* Brand Logo matching the uploaded design */}
        <div className="flex items-center gap-3">
          <InfytelLogo 
            onClick={() => handleNav('home')}
            className="h-8 sm:h-9 w-auto" 
          />
          
          {/* Live API indicator pill */}
    
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-8 text-sm font-medium">
          {/* Home */}
          <button 
            onClick={() => handleNav('home')}
            className={`relative py-1 transition-colors ${
              currentRoute === 'home' ? 'text-white font-semibold' : 'text-slate-300 hover:text-white'
            }`}
          >
            Home
            {currentRoute === 'home' && (
              <span className="absolute -bottom-1.5 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-[#E12C2C] rounded-full shadow-[0_0_8px_#E12C2C]"></span>
            )}
          </button>

          {/* About */}
          <button 
            onClick={() => handleNav('about')}
            className={`relative py-1 transition-colors ${
              currentRoute === 'about' ? 'text-white font-semibold' : 'text-slate-300 hover:text-white'
            }`}
          >
            About
            {currentRoute === 'about' && (
              <span className="absolute -bottom-1.5 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-[#E12C2C] rounded-full shadow-[0_0_8px_#E12C2C]"></span>
            )}
          </button>

          {/* Services with Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => setServicesDropdown(true)}
            onMouseLeave={() => setServicesDropdown(false)}
          >
            <button 
              onClick={() => handleNav('services')}
              className={`relative flex items-center gap-1 py-1 transition-colors ${
                currentRoute === 'services' || currentRoute === 'service-detail'
                  ? 'text-white font-semibold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Services
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${servicesDropdown ? 'rotate-180 text-[#38BDF8]' : ''}`} />
              {(currentRoute === 'services' || currentRoute === 'service-detail') && (
                <span className="absolute -bottom-1.5 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-[#E12C2C] rounded-full shadow-[0_0_8px_#E12C2C]"></span>
              )}
            </button>

            {/* Dropdown Menu */}
            {servicesDropdown && (
              <div className="absolute top-full -left-20 w-80 mt-1 py-2 bg-[#0B132B]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl animate-in fade-in slide-in-from-top-2 duration-150 z-50">
                <div className="px-4 py-2 border-b border-white/5 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Our 7 Core Practices
                </div>
                <div className="p-1 space-y-0.5">
                  {practiceItems.map((p) => {
                    const Icon = p.icon;
                    return (
                      <button
                        key={p.slug}
                        onClick={() => handleNav('services', null, p.slug)}
                        className="w-full flex items-start gap-3 p-2.5 rounded-xl text-left hover:bg-white/5 transition-colors group"
                      >
                        <div className="p-2 rounded-lg bg-slate-800 text-slate-300 group-hover:bg-[#E12C2C]/20 group-hover:text-[#E12C2C] transition-colors mt-0.5">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-white group-hover:text-[#38BDF8] transition-colors">
                            {p.name}
                          </p>
                          <p className="text-[11px] text-slate-400 line-clamp-1">{p.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Career */}
          <button 
            onClick={() => handleNav('career')}
            className={`relative py-1 transition-colors ${
              currentRoute === 'career' ? 'text-white font-semibold' : 'text-slate-300 hover:text-white'
            }`}
          >
            Career
            {currentRoute === 'career' && (
              <span className="absolute -bottom-1.5 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-[#E12C2C] rounded-full shadow-[0_0_8px_#E12C2C]"></span>
            )}
          </button>

          {/* Blogs */}
          <button 
            onClick={() => handleNav('home', 'news-section')}
            className="text-slate-300 hover:text-white py-1 transition-colors"
          >
            Blogs
          </button>

          {/* Gallery */}
          <button 
            onClick={() => handleNav('gallery')}
            className={`relative py-1 transition-colors ${
              currentRoute === 'gallery' ? 'text-white font-semibold' : 'text-slate-300 hover:text-white'
            }`}
          >
            Gallery
            {currentRoute === 'gallery' && (
              <span className="absolute -bottom-1.5 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-[#E12C2C] rounded-full shadow-[0_0_8px_#E12C2C]"></span>
            )}
          </button>

          {/* Contact Us */}
          <button 
            onClick={() => handleNav('contact')}
            className={`relative py-1 transition-colors ${
              currentRoute === 'contact' ? 'text-white font-semibold' : 'text-slate-300 hover:text-white'
            }`}
          >
            Contact Us
            {currentRoute === 'contact' && (
              <span className="absolute -bottom-1.5 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-[#E12C2C] rounded-full shadow-[0_0_8px_#E12C2C]"></span>
            )}
          </button>
        </nav>

        {/* Right CTA Actions */}
        <div className="flex items-center space-x-4">
          
          {/* Theme Toggle Pill */}
          <button 
            onClick={onToggleTheme}
            title="Toggle appearance"
            className="flex items-center justify-between w-14 h-7 p-1 rounded-full bg-slate-900 border border-white/10 hover:border-slate-700 transition-colors"
          >
            <span className={`w-5 h-5 flex items-center justify-center rounded-full transition-transform ${isDark ? 'bg-amber-400 text-slate-950 translate-x-7' : 'bg-slate-700 text-white'}`}>
              {isDark ? <Sun className="w-3 h-3" /> : <Moon className="w-3 h-3" />}
            </span>
            <span className={`w-5 h-5 flex items-center justify-center rounded-full text-slate-500 ${isDark ? '-translate-x-7' : ''}`}>
              {isDark ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3" />}
            </span>
          </button>

          {/* Primary Header Auth CTA: Admin Register User OR Public Partnership Login */}
          {isAdmin ? (
            <button
              onClick={() => (onRegisterUser ? onRegisterUser() : handleNav('admin-register-user'))}
              className="relative group overflow-hidden px-5 py-2.5 rounded-xl font-semibold text-sm text-[#04101E] bg-[#38C6F4] hover:bg-[#56D2FA] shadow-[0_4px_20px_rgba(56,198,244,0.38)] hover:shadow-[0_6px_25px_rgba(56,198,244,0.55)] active:scale-95 transition-all duration-200 flex items-center gap-1.5"
            >
              <UserPlus className="w-4 h-4" />
              <span>Register User</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          ) : (
            <button 
              onClick={() => handleNav('vendor-login')}
              className="relative group overflow-hidden px-5 py-2.5 rounded-xl font-medium text-sm text-white bg-[#DB2B30] shadow-[0_4px_20px_rgba(239,68,68,0.45)] hover:shadow-[0_6px_25px_rgba(239,68,68,0.6)] active:scale-95 transition-all duration-200 flex items-center gap-1.5"
            >
              <span>Login</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          )}

          {/* Mobile hamburger button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/5"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#070D1D] border-b border-white/10 px-6 py-6 space-y-4">
          <button 
            onClick={() => handleNav('home')} 
            className={`block w-full text-left py-2 font-medium text-base ${currentRoute === 'home' ? 'text-[#E12C2C]' : 'text-slate-200'}`}
          >
            Home
          </button>
          <button 
            onClick={() => handleNav('about')} 
            className={`block w-full text-left py-2 font-medium text-base ${currentRoute === 'about' ? 'text-[#E12C2C]' : 'text-slate-200'}`}
          >
            About Infytel
          </button>
          <button 
            onClick={() => handleNav('services')} 
            className={`block w-full text-left py-2 font-medium text-base ${currentRoute === 'services' ? 'text-[#E12C2C]' : 'text-slate-200'}`}
          >
            Services &amp; Practices
          </button>
          <button 
            onClick={() => handleNav('career')} 
            className={`block w-full text-left py-2 font-medium text-base ${currentRoute === 'career' ? 'text-[#E12C2C]' : 'text-slate-200'}`}
          >
            Career
          </button>
          <button 
            onClick={() => handleNav('home', 'news-section')} 
            className="block w-full text-left py-2 font-medium text-base text-slate-200"
          >
            Latest News & Blogs
          </button>
          <button 
            onClick={() => handleNav('gallery')} 
            className={`block w-full text-left py-2 font-medium text-base ${currentRoute === 'gallery' ? 'text-[#E12C2C]' : 'text-slate-200'}`}
          >
            Gallery
          </button>
          <button 
            onClick={() => handleNav('contact')} 
            className={`block w-full text-left py-2 font-medium text-base ${currentRoute === 'contact' ? 'text-[#E12C2C]' : 'text-slate-200'}`}
          >
            Contact Us
          </button>
          <div className="pt-2 border-t border-white/10 flex flex-col gap-3">
            {isAdmin ? (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onRegisterUser) onRegisterUser();
                  else handleNav('admin-register-user');
                }}
                className="w-full px-4 py-2.5 rounded-xl font-semibold text-sm text-[#04101E] bg-[#38C6F4] flex items-center justify-center gap-1.5"
              >
                <UserPlus className="w-4 h-4" />
                <span>Register User</span>
              </button>
            ) : (
              <button
                onClick={() => handleNav('vendor-login')}
                className="w-full px-4 py-2.5 rounded-xl font-medium text-sm text-white bg-[#DB2B30] flex items-center justify-center gap-1.5"
              >
                <span>Partnership Login</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            )}
            <a 
              href="tel:08144033103" 
              className="flex items-center gap-2 text-xs text-slate-400 hover:text-white"
            >
              <Phone className="w-3.5 h-3.5 text-[#38BDF8]" />
              08144033103 / 09168832564
            </a>
            <a 
              href="mailto:hello@infytel.ng" 
              className="flex items-center gap-2 text-xs text-slate-400 hover:text-white"
            >
              <Mail className="w-3.5 h-3.5 text-[#E12C2C]" />
              hello@infytel.ng
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
