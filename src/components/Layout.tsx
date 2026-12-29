import React, { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Sun,
  Moon,
  Languages,
  Menu,
  X,
  Home,
  Newspaper,
  Compass,
  GraduationCap,
  Phone,
  ExternalLink,
  ArrowLeft,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { t } from '../lib/utils';
import { GlobalSearchModal } from './GlobalSearchModal';
import { BrandMark } from './BrandLogo';
import { BrandedLoader, PageTransition } from './MotionPrimitives';

export function Layout({ children }: { children: React.ReactNode }) {
  const { lang, toggleLang, theme, toggleTheme, setSearchOpen } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  const navLinks = [
    { to: '/news', labelHi: 'खबरें', labelEn: 'News' },
    { to: '/tourism', labelHi: 'पर्यटन', labelEn: 'Explore' },
    { to: '/gallery', labelHi: 'गैलरी', labelEn: 'Gallery' },
    { to: '/education', labelHi: 'शिक्षा', labelEn: 'Education' },
    { to: '/hospitals/gmch-bettiah', labelHi: 'स्वास्थ्य', labelEn: 'Health' },
    { to: '/eat-shop', labelHi: 'भोजन', labelEn: 'Eat & Shop' },
    { to: '/departments', labelHi: 'सरकारी सेवा', labelEn: 'Govt' },
  ];

  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname.startsWith(to.split('/').slice(0, 2).join('/'));
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F8FD] text-[#0B223D] transition-colors duration-200 dark:bg-[#061529] dark:text-[#E8F1FA]">
      <BrandedLoader />

      <header className="no-print sticky top-0 z-40 border-b border-[#DCE7F3]/90 bg-white/95 backdrop-blur-md dark:border-[#1D3B60] dark:bg-[#061529]/95">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-2 px-3 sm:h-[82px] sm:gap-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex shrink-0 items-center rounded-xl bg-white/95 px-1.5 py-0.5 dark:bg-white">
            <BrandMark className="h-12 w-auto sm:h-14 md:h-[62px]" />
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary navigation">
            {navLinks.map((link) => {
              const active = isActive(link.to);
              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={`relative rounded-xl px-3 py-1.5 text-[13px] font-semibold transition-colors ${
                    active
                      ? 'text-[#072D5B] dark:text-white'
                      : 'text-[#4F647C] hover:text-[#072D5B] dark:text-[#9DB8D6] dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="desktop-nav-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-xl bg-[#072D5B]/[0.08] dark:bg-[#1D7EC9]/25"
                    />
                  )}
                  {t(lang, link.labelHi, link.labelEn)}
                </NavLink>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl text-[#0B223D] transition hover:bg-[#EBF3FC] sm:h-9 sm:w-9 dark:text-[#CBD5E1] dark:hover:bg-[#112B4B]"
              aria-label="Open search"
              title="Ctrl + K"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.85} />
            </button>

            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex h-8 items-center gap-1 rounded-xl border border-[#DCE7F3] bg-white px-2 text-[11px] font-semibold text-[#072D5B] transition hover:border-[#1D7EC9]/40 sm:h-9 sm:gap-1.5 sm:px-2.5 sm:text-xs dark:border-[#214169] dark:bg-[#0D223D] dark:text-[#E8F1FA]"
              title="Switch Hindi / English"
            >
              <Languages className="h-3.5 w-3.5 text-[#1D7EC9] dark:text-[#6CC0FF]" strokeWidth={1.9} />
              <span>{lang === 'hi' ? 'EN' : 'हिं'}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl text-[#0B223D] transition hover:bg-[#EBF3FC] sm:h-9 sm:w-9 dark:text-[#FFC914] dark:hover:bg-[#112B4B]"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" strokeWidth={1.85} /> : <Moon className="h-[18px] w-[18px]" strokeWidth={1.85} />}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((p) => !p)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl text-[#072D5B] lg:hidden sm:h-9 sm:w-9 dark:text-white"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="h-5 w-5" strokeWidth={1.9} /> : <Menu className="h-5 w-5" strokeWidth={1.9} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t border-[#DCE7F3] bg-white lg:hidden dark:border-[#1D3B60] dark:bg-[#061529]"
            >
              <div className="grid grid-cols-2 gap-1.5 px-4 py-4">
                {[
                  { to: '/news', hi: 'ताज़ा खबरें', en: 'Latest News' },
                  { to: '/tourism', hi: 'पर्यटन स्थल', en: 'Explore Places' },
                  { to: '/gallery', hi: 'गैलरी', en: 'Gallery' },
                  { to: '/education', hi: 'स्कूल व कॉलेज', en: 'Education' },
                  { to: '/hospitals/gmch-bettiah', hi: 'GMCH व अस्पताल', en: 'Hospitals' },
                  { to: '/personalities', hi: 'प्रमुख हस्तियाँ', en: 'Personalities' },
                  { to: '/eat-shop', hi: 'भोजन व शॉपिंग', en: 'Eat & Shop' },
                  { to: '/reporters', hi: 'पत्रकार', en: 'Reporters' },
                  { to: '/departments', hi: 'सरकारी विभाग', en: 'Departments' },
                  { to: '/ration-dealers', hi: 'राशन डीलर (ePDS)', en: 'Ration / ePDS' },
                  { to: '/blocks', hi: '18 प्रखंड', en: '18 Blocks' },
                  { to: '/villages', hi: 'गाँव व टोले', en: 'Villages' },
                  { to: '/representatives', hi: 'सांसद / विधायक', en: 'MP & MLA' },
                  { to: '/administration', hi: 'जिला अधिकारी', en: 'Officers' },
                  { to: '/police', hi: 'पुलिस व साइबर', en: 'Police & Cyber' },
                  { to: '/helplines', hi: 'हेल्पलाइन', en: 'Helplines' },
                  { to: '/sources', hi: 'डेटा स्रोत', en: 'Sources' },
                ].map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    className={`rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                      isActive(link.to)
                        ? 'bg-[#072D5B]/10 text-[#072D5B] dark:bg-[#1D7EC9]/25 dark:text-white'
                        : 'text-[#0B223D] hover:bg-[#F4F8FD] dark:text-[#CBD5E1] dark:hover:bg-[#112B4B]'
                    }`}
                  >
                    {t(lang, link.hi, link.en)}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1 pb-20 lg:pb-0">
        {!isHome && (
          <div className="no-print border-b border-[#DCE7F3]/70 bg-white/80 backdrop-blur-sm dark:border-[#1D3B60]/80 dark:bg-[#0A1C33]/80">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE7F3] bg-[#F4F8FD] px-3 py-1.5 text-xs font-bold text-[#072D5B] shadow-sm transition hover:-translate-x-0.5 hover:border-[#1D7EC9] hover:bg-[#1D7EC9] hover:text-white dark:border-[#214169] dark:bg-[#112B4B] dark:text-[#E8F1FA] dark:hover:border-[#6CC0FF] dark:hover:bg-[#1D7EC9]"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2.3} />
                <span>{t(lang, 'पीछे जाएँ', 'Back')}</span>
              </button>
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-[#4F647C] transition hover:bg-[#EBF3FC] hover:text-[#072D5B] dark:text-[#9DB8D6] dark:hover:bg-[#112B4B] dark:hover:text-white"
              >
                <Home className="h-3.5 w-3.5" strokeWidth={2} />
                <span>{t(lang, 'होम', 'Home')}</span>
              </Link>
            </div>
          </div>
        )}
        <PageTransition routeKey={location.pathname}>{children}</PageTransition>
      </main>

      <footer className="no-print border-t border-[#DCE7F3] bg-white text-[#4F647C] dark:border-[#1D3B60] dark:bg-[#0A1C33] dark:text-[#9DB8D6]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <Link to="/" className="inline-block rounded-xl bg-white p-1.5">
                <BrandMark className="h-16 w-auto sm:h-20" />
              </Link>
              <p className="mt-3 text-xs leading-relaxed">
                {t(
                  lang,
                  'पश्चिम चंपारण का आधुनिक, विश्वसनीय एवं स्वचालित डिजिटल सूचना प्लेटफ़ॉर्म। सभी जानकारी सत्यापित स्रोतों से संबद्ध।',
                  'Next-generation public information platform for West Champaran (Bettiah). Read-only public access backed by Firebase Cloud Functions.'
                )}
              </p>
            </div>

            <div>
              <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#072D5B] dark:text-white">
                {t(lang, 'बेतिया एक्सप्लोर', 'Discover Bettiah')}
              </h4>
              <ul className="space-y-2 text-xs">
                <li><Link to="/news" className="transition hover:text-[#1D7EC9]">{t(lang, 'ताज़ा खबरें', 'Latest News')}</Link></li>
                <li><Link to="/tourism" className="transition hover:text-[#1D7EC9]">{t(lang, 'प्रसिद्ध पर्यटन स्थल', 'Famous Places')}</Link></li>
                <li><Link to="/gallery" className="transition hover:text-[#1D7EC9]">{t(lang, 'बेतिया गैलरी', 'Gallery')}</Link></li>
                <li><Link to="/education" className="transition hover:text-[#1D7EC9]">{t(lang, 'स्कूल एवं कॉलेज', 'Schools & Colleges')}</Link></li>
                <li><Link to="/personalities" className="transition hover:text-[#1D7EC9]">{t(lang, 'प्रमुख व्यक्तित्व', 'Famous Personalities')}</Link></li>
                <li><Link to="/eat-shop" className="transition hover:text-[#1D7EC9]">{t(lang, 'भोजन, होटल व शॉपिंग', 'Eat, Stay & Shop')}</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#072D5B] dark:text-white">
                {t(lang, 'जिला सेवाएँ', 'District Services')}
              </h4>
              <ul className="space-y-2 text-xs">
                <li><Link to="/villages" className="transition hover:text-[#1D7EC9]">{t(lang, 'गाँव, पंचायत व टोले', 'Villages & Hamlets')}</Link></li>
                <li><Link to="/blocks" className="transition hover:text-[#1D7EC9]">{t(lang, 'सभी 18 प्रखंड', 'All 18 Blocks')}</Link></li>
                <li><Link to="/departments" className="transition hover:text-[#1D7EC9]">{t(lang, 'सरकारी विभाग (35)', 'Govt Departments')}</Link></li>
                <li><Link to="/ration-dealers" className="transition hover:text-[#1D7EC9]">{t(lang, 'राशन कार्ड व ePDS डीलर', 'Ration Dealers (ePDS)')}</Link></li>
                <li><Link to="/hospitals/gmch-bettiah" className="transition hover:text-[#1D7EC9]">{t(lang, 'GMCH बेतिया', 'GMCH Bettiah')}</Link></li>
                <li><Link to="/police/cyber-cell" className="transition hover:text-[#1D7EC9]">{t(lang, 'साइबर क्राइम (1930)', 'Cyber Crime (1930)')}</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#072D5B] dark:text-white">
                {t(lang, 'आधिकारिक पोर्टल', 'Official Portals')}
              </h4>
              <ul className="space-y-2 text-xs">
                {[
                  ['westchamparan.nic.in', 'https://westchamparan.nic.in/'],
                  ['lokshikayat.bihar.gov.in', 'https://lokshikayat.bihar.gov.in/'],
                  ['land.bihar.gov.in', 'http://land.bihar.gov.in'],
                  ['cybercrime.gov.in', 'https://cybercrime.gov.in/'],
                ].map(([label, url]) => (
                  <li key={url}>
                    <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 transition hover:text-[#1D7EC9]">
                      {label} <ExternalLink className="h-3 w-3 opacity-60" strokeWidth={1.8} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
        <div className="border-t-2 border-[#FFC914] bg-[#072D5B] text-white/90">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3.5 text-xs sm:px-6 lg:px-8">
            <p>© {new Date().getFullYear()} BETTIAH CITY · West Champaran, Bihar</p>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/sources" className="text-white/80 transition hover:text-[#FFC914]">
                {t(lang, 'सत्यापन नीति एवं डेटा स्रोत', 'Verification Policy & Sources')}
              </Link>
              <span className="text-[11px] font-medium text-white/90">
                Website Created by Riku Kumar |{' '}
                <span className="font-bold tracking-wider text-[#FFC914]">RIKZEN</span>
              </span>
            </div>
          </div>
        </div>
      </footer>

      <nav className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-[#DCE7F3] bg-white/95 backdrop-blur-md lg:hidden dark:border-[#1D3B60] dark:bg-[#061529]/95" aria-label="Mobile navigation">
        <div className="grid grid-cols-5">
          {[
            { to: '/', icon: Home, hi: 'होम', en: 'Home' },
            { to: '/news', icon: Newspaper, hi: 'खबरें', en: 'News' },
            { to: '/tourism', icon: Compass, hi: 'पर्यटन', en: 'Explore' },
            { to: '/education', icon: GraduationCap, hi: 'शिक्षा', en: 'Edu' },
            { to: '/helplines', icon: Phone, hi: 'हेल्प', en: 'Help' },
          ].map((item) => {
            const Icon = item.icon;
            const active = isActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`relative flex flex-col items-center justify-center gap-0.5 py-2.5 text-[10px] font-semibold transition ${
                  active ? 'text-[#072D5B] dark:text-[#FFC914]' : 'text-[#4F647C] dark:text-[#9DB8D6]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mobile-nav-indicator"
                    className="absolute top-0 h-0.5 w-8 rounded-full bg-[#072D5B] dark:bg-[#FFC914]"
                  />
                )}
                <Icon className="h-[19px] w-[19px]" strokeWidth={active ? 2.1 : 1.75} />
                <span>{t(lang, item.hi, item.en)}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      <GlobalSearchModal />
    </div>
  );
}
