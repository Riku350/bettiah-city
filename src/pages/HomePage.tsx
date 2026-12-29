import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  MapPin,
  Building2,
  Users,
  Hospital,
  Phone,
  ArrowRight,
  GraduationCap,
  Briefcase,
  Compass,
  Utensils,
  Newspaper,
  CloudSun,
  ExternalLink,
  CheckCircle2,
  Clock,
  Shield,
  Landmark,
  Map as MapIcon,
  Home as HomeIcon,
  Siren,
  Flame,
  Ambulance,
  ShieldAlert,
  HeartHandshake,
  Baby,
  ShoppingBasket,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useSEO } from '../hooks/useSEO';
import { t, formatNumberIN, telHref } from '../lib/utils';
import { getNewsCategoryStyle, getSourceMonogram } from '../lib/newsTheme';
import { VerifiedPhoto } from '../components/SharedUI';
import { DistrictMap } from '../components/DistrictMap';
import { BannerSlider } from '../components/BannerSlider';
import { VideoGalleryGrid } from '../components/VideoGallerySection';
import { Reveal } from '../components/MotionPrimitives';

function SectionHeader({
  title,
  actionTo,
  actionLabel,
}: {
  title: string;
  actionTo?: string;
  actionLabel?: string;
}) {
  return (
    <div className="mb-6 flex items-center justify-between gap-3">
      <h2 className="text-xl font-bold tracking-tight text-[#072D5B] dark:text-white sm:text-2xl">
        {title}
      </h2>
      {actionTo && actionLabel && (
        <Link
          to={actionTo}
          className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#1D7EC9] transition hover:text-[#072D5B] dark:text-[#6CC0FF]"
        >
          {actionLabel} <ArrowRight className="h-4 w-4" strokeWidth={2} />
        </Link>
      )}
    </div>
  );
}

function shortDate(iso: string, lang: 'hi' | 'en'): string {
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return '';
  return new Date(ts).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', {
    day: 'numeric',
    month: 'short',
  });
}

function shortLocation(addr: string): string {
  const cleaned = addr.split(',')[0]?.trim() || addr;
  return cleaned.length > 34 ? `${cleaned.slice(0, 32)}…` : cleaned;
}

export function HomePage() {
  const { lang, store } = useApp();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const district = store.districts[0];
  const w = store.live_weather;
  const activeNews = (store.live_news || []).filter((n) => !n.archived);
  const featuredNews = activeNews[0];
  const latestNewsList = activeNews.slice(1, 5);
  const gmch = store.hospitals.find((h) => h.slug === 'gmch-bettiah');
  const otherHospitals = store.hospitals.filter((h) => h.slug !== 'gmch-bettiah').slice(0, 2);
  const famousPlaces = store.tourist_places.filter((p) => p.photoUrl).slice(0, 4);
  const featuredEdu = [
    ...store.institutions.filter((e) => e.photoUrl),
    ...store.institutions.filter((e) => !e.photoUrl),
  ].slice(0, 3);
  const foodSpots = store.local_spots.filter((s) => s.group === 'restaurant' || s.group === 'sweet_cafe').slice(0, 4);

  // Concise, non-truncating emergency shortcuts with distinct colors
  const quickHelplines = [
    { num: '112', hi: 'आपातकाल', en: 'Emergency', icon: Siren, bg: 'bg-[#FEE2E2] text-[#DC2626] dark:bg-[#DC2626]/20 dark:text-[#FCA5A5]' },
    { num: '1930', hi: 'साइबर क्राइम', en: 'Cyber Crime', icon: ShieldAlert, bg: 'bg-[#E0E7FF] text-[#4338CA] dark:bg-[#4F46E5]/20 dark:text-[#A5B4FC]' },
    { num: '102', hi: 'एम्बुलेंस', en: 'Ambulance', icon: Ambulance, bg: 'bg-[#DCFCE7] text-[#15803D] dark:bg-[#16A34A]/20 dark:text-[#86EFAC]' },
    { num: '101', hi: 'दमकल', en: 'Fire', icon: Flame, bg: 'bg-[#FFEDD5] text-[#EA580C] dark:bg-[#EA580C]/20 dark:text-[#FDBA74]' },
    { num: '181', hi: 'महिला हेल्प', en: 'Women', icon: HeartHandshake, bg: 'bg-[#FCE7F3] text-[#DB2777] dark:bg-[#DB2777]/20 dark:text-[#F9A8D4]' },
    { num: '1098', hi: 'चाइल्ड हेल्प', en: 'Child', icon: Baby, bg: 'bg-[#FEF3C7] text-[#D97706] dark:bg-[#D97706]/20 dark:text-[#FCD34D]' },
  ];

  useSEO({
    title: 'BETTIAH CITY – West Champaran Digital City Platform',
    description:
      'Clean, modern city-information platform for Bettiah & West Champaran: live news, famous places, schools & colleges, GMCH Bettiah, food, government services & district directory.',
    path: '/',
    jsonLd: {
      '@type': 'WebSite',
      name: 'BETTIAH CITY',
      areaServed: 'West Champaran, Bihar, India',
    },
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : '/search');
  };

  return (
    <div className="bg-[#F4F8FD] dark:bg-[#061529]">
      {/* 2. AUTOMATIC 16:9 PURE PHOTO SLIDER */}
      <BannerSlider />

      {/* 3. LARGE GLOBAL SEARCH BAR */}
      <section className="border-b border-[#DCE7F3] bg-white dark:border-[#1D3B60] dark:bg-[#0A1C33]">
        <div className="mx-auto max-w-3xl px-4 pb-10 pt-7 text-center sm:px-6 lg:pb-12">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <h1 className="font-heading text-2xl font-bold tracking-tight text-[#072D5B] dark:text-white sm:text-4xl">
              BETTIAH CITY
            </h1>
            {w?.temperatureC !== null && w?.temperatureC !== undefined && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F8FD] px-3 py-1 text-xs font-semibold text-[#0B223D] ring-1 ring-[#DCE7F3] dark:bg-[#112B4B] dark:text-[#E8F1FA] dark:ring-[#214169]">
                <CloudSun className="h-4 w-4 text-[#FFC914]" strokeWidth={2} />
                {w.temperatureC}°C
              </span>
            )}
          </div>
          <p className="mt-2 text-sm text-[#4F647C] dark:text-[#9DB8D6] sm:text-base">
            {t(lang, 'अपना जिला, अपनी पहचान', 'Your District, Your Information')}
          </p>

          <form
            onSubmit={handleSearch}
            className="mx-auto mt-6 flex items-center gap-2 rounded-2xl border border-[#DCE7F3] bg-[#F4F8FD] p-1.5 shadow-[0_8px_28px_-18px_rgba(23,59,99,0.25)] transition focus-within:border-[#1D7EC9] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#1D7EC9]/10 dark:border-[#214169] dark:bg-[#0D223D]"
          >
            <Search className="ml-3.5 h-5 w-5 shrink-0 text-[#1D7EC9]" strokeWidth={2} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(lang, 'खबर, स्कूल, अस्पताल, पर्यटन या गाँव खोजें...', 'Search news, schools, hospitals, places or villages...')}
              className="w-full bg-transparent py-2.5 text-sm font-medium text-[#0B223D] placeholder:text-[#4F647C] focus:outline-none dark:text-white"
            />
            <motion.button
              whileTap={{ scale: 0.97 }}
              type="submit"
              className="bc-btn-primary shrink-0 px-5 py-2.5 text-sm"
            >
              {t(lang, 'खोजें', 'Search')}
            </motion.button>
          </form>
        </div>
      </section>

      {/* 4. IMPORTANT CATEGORY SHORTCUTS (6 colourful app-icon tiles) */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
          {[
            {
              to: '/news',
              icon: Newspaper,
              hi: 'ताज़ा खबरें',
              en: 'News',
              gradient: 'from-[#2563EB] to-[#06B6D4]',
              shadow: 'shadow-[0_10px_22px_-8px_rgba(37,99,235,0.55)]',
              ring: 'hover:border-[#2563EB]/45',
            },
            {
              to: '/tourism',
              icon: Compass,
              hi: 'पर्यटन स्थल',
              en: 'Places',
              gradient: 'from-[#10B981] to-[#0D9488]',
              shadow: 'shadow-[0_10px_22px_-8px_rgba(16,185,129,0.55)]',
              ring: 'hover:border-[#10B981]/45',
            },
            {
              to: '/education',
              icon: GraduationCap,
              hi: 'स्कूल व कॉलेज',
              en: 'Education',
              gradient: 'from-[#6366F1] to-[#8B5CF6]',
              shadow: 'shadow-[0_10px_22px_-8px_rgba(99,102,241,0.55)]',
              ring: 'hover:border-[#6366F1]/45',
            },
            {
              to: '/hospitals',
              icon: Hospital,
              hi: 'अस्पताल',
              en: 'Hospitals',
              gradient: 'from-[#EF4444] to-[#E11D48]',
              shadow: 'shadow-[0_10px_22px_-8px_rgba(239,68,68,0.55)]',
              ring: 'hover:border-[#EF4444]/45',
            },
            {
              to: '/eat-shop',
              icon: Utensils,
              hi: 'भोजन व शॉपिंग',
              en: 'Eat & Shop',
              gradient: 'from-[#F59E0B] to-[#EA580C]',
              shadow: 'shadow-[0_10px_22px_-8px_rgba(245,158,11,0.55)]',
              ring: 'hover:border-[#F59E0B]/50',
            },
            {
              to: '/departments',
              icon: Landmark,
              hi: 'सरकारी सेवा',
              en: 'Govt Services',
              gradient: 'from-[#072D5B] to-[#1D7EC9]',
              shadow: 'shadow-[0_10px_22px_-8px_rgba(7,45,91,0.5)]',
              ring: 'hover:border-[#1D7EC9]/50',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`bc-card group flex flex-col items-center justify-center px-3 py-5 text-center transition duration-200 hover:-translate-y-1 ${item.ring}`}
              >
                <span
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white transition duration-200 group-hover:scale-110 ${item.gradient} ${item.shadow}`}
                >
                  <Icon className="h-7 w-7" strokeWidth={2} />
                </span>
                <span className="mt-3.5 text-sm font-bold text-[#0B223D] dark:text-[#E8F1FA]">
                  {t(lang, item.hi, item.en)}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. LATEST BETTIAH NEWS */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-4 pb-12 pt-2 sm:px-6 lg:px-8">
          <SectionHeader
            title={t(lang, 'ताज़ा बेतिया समाचार', 'Latest Bettiah News')}
            actionTo="/news"
            actionLabel={t(lang, 'सभी खबरें', 'View All')}
          />
          <div className="grid gap-5 lg:grid-cols-12">
            {featuredNews && (() => {
              const fStyle = getNewsCategoryStyle(featuredNews.categoryKey);
              const FIcon = fStyle.icon;
              const fSrc = getSourceMonogram(featuredNews.sourceName);
              return (
                <article className="relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-[#072D5B] via-[#0B3B75] to-[#041D3D] p-6 text-white shadow-[0_14px_34px_-16px_rgba(7,45,91,0.6)] lg:col-span-5 sm:p-7">
                  <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#1D7EC9]/30 blur-2xl" />
                  <div className="pointer-events-none absolute -bottom-14 left-4 h-36 w-36 rounded-full bg-[#FFC914]/15 blur-2xl" />
                  <div className="relative">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-full bg-[#FFC914] px-3 py-1 font-extrabold text-[#072D5B]">
                        {featuredNews.isBreaking ? t(lang, 'प्रमुख खबर', 'TOP STORY') : t(lang, 'चुनिंदा', 'FEATURED')}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 font-semibold text-white">
                        <FIcon className="h-3.5 w-3.5 text-[#FFC914]" />
                        {t(lang, featuredNews.categoryHi, featuredNews.categoryEn)}
                      </span>
                    </div>
                    <h3 className="mt-5 text-xl font-extrabold leading-[1.5] text-white sm:text-[22px]">
                      {featuredNews.title}
                    </h3>
                  </div>
                  <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 text-xs">
                    <div className="flex items-center gap-2.5">
                      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[10px] font-extrabold ${fSrc.color}`}>
                        {fSrc.code}
                      </span>
                      <div>
                        <p className="font-bold text-white">{featuredNews.sourceName}</p>
                        <p className="text-[11px] text-white/75">{shortDate(featuredNews.publishedAt, lang)}</p>
                      </div>
                    </div>
                    <a
                      href={featuredNews.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#FFC914] px-3.5 py-2 text-xs font-extrabold text-[#072D5B] transition hover:bg-[#FFD642]"
                    >
                      {t(lang, 'पढ़ें', 'Read More')} <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              );
            })()}

            <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
              {latestNewsList.map((n) => {
                const style = getNewsCategoryStyle(n.categoryKey);
                const CatIcon = style.icon;
                const src = getSourceMonogram(n.sourceName);
                return (
                  <article
                    key={n.id}
                    className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE7F3] bg-white shadow-[0_4px_18px_-14px_rgba(7,45,91,0.2)] transition duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-[#1D3B60] dark:bg-[#0D223D] ${style.ring}`}
                  >
                    <div className={`h-1 w-full ${style.bar}`} />
                    <div className="flex flex-1 flex-col p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${style.pillLight} ${style.pillDark}`}>
                          <CatIcon className="h-3 w-3" strokeWidth={2.2} />
                          {t(lang, n.categoryHi, n.categoryEn)}
                        </span>
                        <span className={`inline-flex items-center gap-1 text-[11px] font-semibold ${n.verificationStatus === 'verified' ? 'text-[#059669]' : 'text-[#D97706]'}`}>
                          {n.verificationStatus === 'verified' ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}
                        </span>
                      </div>
                      <h3 className="mt-2.5 text-[14.5px] font-bold leading-[1.6] text-[#0B223D] dark:text-white">
                        {n.title}
                      </h3>
                      <div className="mt-auto flex items-center justify-between gap-2 pt-3 text-[11px] text-[#4F647C] dark:text-[#9DB8D6]">
                        <div className="flex min-w-0 items-center gap-1.5">
                          <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded text-[9px] font-extrabold ${src.color}`}>
                            {src.code}
                          </span>
                          <span className="truncate font-semibold text-[#072D5B] dark:text-[#CBD5E1]">{n.sourceName}</span>
                          <span>·</span>
                          <span className="shrink-0">{shortDate(n.publishedAt, lang)}</span>
                        </div>
                        <a
                          href={n.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-0.5 font-bold text-[#1D7EC9] hover:underline dark:text-[#6CC0FF]"
                        >
                          {t(lang, 'पढ़ें', 'Read')} <ArrowRight className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      {/* 6. EXPLORE FAMOUS PLACES */}
      <Reveal>
        <section className="border-y border-[#DCE7F3] bg-white py-12 dark:border-[#1D3B60] dark:bg-[#0A1C33]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <SectionHeader
              title={t(lang, 'प्रसिद्ध पर्यटन स्थल', 'Explore Famous Places')}
              actionTo="/tourism"
              actionLabel={t(lang, 'सभी देखें', 'View All')}
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {famousPlaces.map((tp) => (
                <Link key={tp.id} to={`/tourism/${tp.slug}`} className="bc-card group overflow-hidden">
                  <div className="aspect-[4/3] overflow-hidden bg-[#E5EEF8] dark:bg-[#112B4B]">
                    <img
                      src={tp.photoUrl}
                      alt={tp.nameEn}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="line-clamp-1 text-[15px] font-bold text-[#072D5B] dark:text-white">
                      {t(lang, tp.nameHi, tp.nameEn)}
                    </h3>
                    <p className="mt-1 inline-flex items-center gap-1 text-xs text-[#4F647C]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1D7EC9]" />
                      {t(lang, tp.distanceFromBettiahHi, tp.distanceFromBettiahEn)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* 6B. GALLERY (Dual 9:16 24×7 Silent Looping Drone Videos) */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-4 pb-4 pt-12 sm:px-6 lg:px-8">
          <SectionHeader
            title={t(lang, 'बेतिया गैलरी', 'Gallery')}
            actionTo="/gallery"
            actionLabel={t(lang, 'पूरा देखें', 'View All')}
          />
          <VideoGalleryGrid />
        </section>
      </Reveal>

      {/* 7. SCHOOLS & COLLEGES (3 balanced columns, clean 2–3 lines max) */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <SectionHeader
            title={t(lang, 'स्कूल और कॉलेज', 'Schools & Colleges')}
            actionTo="/education"
            actionLabel={t(lang, `सभी ${store.institutions.length}`, 'View All')}
          />
          <div className="grid gap-5 md:grid-cols-3">
            {featuredEdu.map((ed) => {
              const isGovt = ed.ownership !== 'Private';
              return (
                <Link key={ed.id} to={`/education/${ed.slug}`} className="bc-card group flex flex-col overflow-hidden">
                  <div className="aspect-[16/10] overflow-hidden bg-[#EBF3FC] dark:bg-[#112B4B]">
                    {ed.photoUrl ? (
                      <img
                        src={ed.photoUrl}
                        alt={ed.nameEn}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[#072D5B]/35 dark:text-[#6CC0FF]/35">
                        <GraduationCap className="h-11 w-11" strokeWidth={1.5} />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span
                      className={`inline-flex w-fit rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        isGovt
                          ? 'bg-[#072D5B]/10 text-[#072D5B] dark:bg-[#1D7EC9]/20 dark:text-[#6CC0FF]'
                          : 'bg-[#FFC914]/15 text-[#8A6300] dark:text-[#FFD954]'
                      }`}
                    >
                      {isGovt ? t(lang, 'सरकारी', 'Government') : t(lang, 'निजी', 'Private')}
                    </span>
                    <h3 className="mt-2.5 line-clamp-2 text-base font-bold text-[#0B223D] dark:text-white">
                      {t(lang, ed.nameHi, ed.nameEn)}
                    </h3>
                    <p className="mt-1 line-clamp-1 text-sm text-[#4F647C]">
                      {shortLocation(t(lang, ed.addressHi, ed.addressEn))}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-[#1D7EC9] dark:text-[#6CC0FF]">
                      {t(lang, 'विवरण देखें', 'View Details')} <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </Reveal>

      {/* 8. HOSPITALS */}
      {gmch && (
        <Reveal>
          <section className="border-y border-[#DCE7F3] bg-white py-12 dark:border-[#1D3B60] dark:bg-[#0A1C33]">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <SectionHeader
                title={t(lang, 'अस्पताल और स्वास्थ्य', 'Hospitals')}
                actionTo="/hospitals"
                actionLabel={t(lang, 'सभी देखें', 'View All')}
              />
              <div className="grid gap-5 md:grid-cols-3">
                <Link to="/hospitals/gmch-bettiah" className="bc-card group flex flex-col overflow-hidden md:col-span-2 sm:flex-row">
                  <div className="aspect-[16/10] bg-[#E5EEF8] sm:aspect-auto sm:w-5/12 dark:bg-[#112B4B]">
                    <img src={gmch.photoUrl} alt={gmch.nameEn} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col justify-center p-6">
                    <h3 className="text-lg font-bold text-[#072D5B] dark:text-white">
                      {t(lang, gmch.nameHi, gmch.nameEn)}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#4F647C]">
                      {t(lang, 'आपातकाल 24×7 · ब्लड बैंक · ICU', '24×7 Emergency · Blood Bank · ICU')}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#1D7EC9] dark:text-[#6CC0FF]">
                      {t(lang, 'विवरण देखें', 'View Details')} <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>

                <div className="flex flex-col gap-4">
                  {otherHospitals.map((h) => (
                    <Link key={h.id} to={`/hospitals/${h.slug}`} className="bc-card flex-1 p-5">
                      <h3 className="line-clamp-1 text-base font-bold text-[#072D5B] dark:text-white">
                        {t(lang, h.nameHi, h.nameEn)}
                      </h3>
                      <p className="mt-1 text-sm text-[#4F647C]">{t(lang, h.typeHi, h.type)}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </Reveal>
      )}

      {/* 9. FOOD & RESTAURANTS */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
            <SectionHeader
              title={t(lang, 'भोजन और रेस्टोरेंट', 'Food & Restaurants')}
              actionTo="/eat-shop"
              actionLabel={t(lang, 'सभी देखें', 'View All')}
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {foodSpots.map((s) => (
                <Link key={s.id} to="/eat-shop" className="bc-card group overflow-hidden">
                  {s.photoUrl ? (
                    <div className="aspect-[16/10] overflow-hidden bg-[#E5EEF8] dark:bg-[#112B4B]">
                      <img src={s.photoUrl} alt={s.nameEn} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                    </div>
                  ) : (
                    <div className="flex aspect-[16/10] items-center justify-center bg-[#EBF3FC] text-[#FFC914] dark:bg-[#112B4B]">
                      <Utensils className="h-8 w-8" strokeWidth={1.7} />
                    </div>
                  )}
                  <div className="p-4">
                    <h3 className="line-clamp-1 text-[15px] font-bold text-[#072D5B] dark:text-white">
                      {t(lang, s.nameHi, s.nameEn)}
                    </h3>
                    <p className="mt-1 text-xs text-[#4F647C]">{s.area}</p>
                  </div>
                </Link>
              ))}
            </div>
        </section>
      </Reveal>

      {/* 10. GOVERNMENT SERVICES + EMERGENCY */}
      <Reveal>
        <section className="border-y border-[#DCE7F3] bg-white py-12 dark:border-[#1D3B60] dark:bg-[#0A1C33]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title={t(lang, 'सरकारी सेवाएँ', 'Government Services')}
            actionTo="/departments"
            actionLabel={t(lang, 'सभी विभाग', 'All Departments')}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                to: '/administration',
                icon: Landmark,
                hi: 'जिला प्रशासन (DM/SP)',
                en: 'District Officers',
                gradient: 'from-[#072D5B] to-[#1D7EC9]',
              },
              {
                to: '/representatives',
                icon: Users,
                hi: 'सांसद व विधायक',
                en: 'MPs & MLAs',
                gradient: 'from-[#7C3AED] to-[#A855F7]',
              },
              {
                to: '/police/cyber-cell',
                icon: Shield,
                hi: 'पुलिस व साइबर 1930',
                en: 'Police & Cyber',
                gradient: 'from-[#DC2626] to-[#E11D48]',
              },
              {
                to: '/ration-dealers',
                icon: ShoppingBasket,
                hi: 'राशन डीलर (ePDS)',
                en: 'Ration / ePDS',
                gradient: 'from-[#EA580C] to-[#F59E0B]',
              },
              {
                to: '/departments',
                icon: Briefcase,
                hi: `${store.departments.length} सरकारी विभाग`,
                en: `${store.departments.length} Departments`,
                gradient: 'from-[#0D9488] to-[#0891B2]',
              },
            ].map((svc) => {
              const Icon = svc.icon;
              return (
                <Link key={svc.to} to={svc.to} className="bc-card group flex items-center gap-3.5 p-5 transition hover:-translate-y-0.5">
                  <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm transition group-hover:scale-105 ${svc.gradient}`}>
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <span className="text-sm font-bold text-[#072D5B] dark:text-white">{t(lang, svc.hi, svc.en)}</span>
                </Link>
              );
            })}
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {quickHelplines.map((hl) => {
              const Icon = hl.icon;
              return (
                <a
                  key={hl.num}
                  href={telHref(hl.num)}
                  className="bc-card group flex flex-col items-center justify-center px-3 py-4 text-center transition hover:-translate-y-0.5 hover:border-[#D9362F]/50"
                >
                  <span className={`flex h-9 w-9 items-center justify-center rounded-full transition group-hover:scale-110 ${hl.bg}`}>
                    <Icon className="h-4.5 w-4.5" strokeWidth={2.1} />
                  </span>
                  <span className="mt-2 inline-flex items-center gap-1 font-heading text-lg font-bold text-[#072D5B] dark:text-white">
                    {hl.num}
                  </span>
                  <span className="mt-0.5 text-xs font-medium text-[#4F647C] dark:text-[#9DB8D6]">
                    {t(lang, hl.hi, hl.en)}
                  </span>
                </a>
              );
            })}
          </div>
          </div>
        </section>
      </Reveal>

      {/* 11. WEST CHAMPARAN DIRECTORY */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
            <SectionHeader
              title={t(lang, 'पश्चिम चंपारण निर्देशिका', 'West Champaran Directory')}
              actionTo="/blocks"
              actionLabel={t(lang, 'सभी 18 प्रखंड', 'All 18 Blocks')}
            />
            <div className="mb-6 grid grid-cols-3 gap-3 sm:gap-4">
              {[
                { val: '18', hi: 'प्रखंड', en: 'Blocks', to: '/blocks', icon: MapIcon, gradient: 'from-[#2563EB] to-[#0EA5E9]' },
                { val: formatNumberIN(district.panchayatsCount), hi: 'पंचायतें', en: 'Panchayats', to: '/panchayats', icon: Building2, gradient: 'from-[#10B981] to-[#0D9488]' },
                { val: formatNumberIN(district.censusVillagesCount), hi: 'गाँव', en: 'Villages', to: '/villages', icon: HomeIcon, gradient: 'from-[#F59E0B] to-[#EA580C]' },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <Link key={stat.to} to={stat.to} className="bc-card group flex flex-col items-center p-4 text-center transition hover:-translate-y-0.5 sm:p-5">
                    <span className={`mb-2.5 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm transition group-hover:scale-110 sm:h-11 sm:w-11 ${stat.gradient}`}>
                      <Icon className="h-5 w-5" strokeWidth={2} />
                    </span>
                    <p className="font-heading text-2xl font-bold text-[#072D5B] dark:text-white sm:text-3xl">{stat.val}</p>
                    <p className="mt-0.5 text-xs font-semibold text-[#4F647C] sm:text-sm dark:text-[#9DB8D6]">
                      {t(lang, stat.hi, stat.en)}
                    </p>
                  </Link>
                );
              })}
            </div>
            <DistrictMap height="360px" />
        </section>
      </Reveal>
    </div>
  );
}
