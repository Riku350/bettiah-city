import { useState } from 'react';
import {
  ExternalLink,
  CloudSun,
  CheckCircle2,
  Clock,
  Search,
  Mic,
  Sparkles,
  Utensils,
  Hotel,
  ShoppingBag,
  MapPin,
  Calendar,
  Newspaper,
  Phone,
  Flame,
  ArrowUpRight,
  SlidersHorizontal,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useSEO } from '../hooks/useSEO';
import { t, telHref } from '../lib/utils';
import { getNewsCategoryStyle, getSourceMonogram } from '../lib/newsTheme';
import { mediaOrganizations } from '../data/portalData';
import { PageHeader, VerifiedPhoto, EmptyState } from '../components/SharedUI';
import { InstagramIcon, YouTubeIcon, FacebookIcon } from '../components/PlatformIcons';
import { Reveal } from '../components/MotionPrimitives';

function formatRelTime(iso: string, lang: 'hi' | 'en'): string {
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return iso;
  return new Date(ts).toLocaleString(lang === 'hi' ? 'hi-IN' : 'en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function LiveNewsPage() {
  const { lang, store } = useApp();
  const [cat, setCat] = useState('all');
  const [showArchived, setShowArchived] = useState(false);
  const [query, setQuery] = useState('');
  const [showMoreCats, setShowMoreCats] = useState(false);

  useSEO({
    title: 'Digital Newsroom – Bettiah & West Champaran Latest News',
    description: 'Automatically synced, verified & categorized newsroom for Bettiah and West Champaran with original source links.',
    path: '/news',
  });

  const allItems = store.live_news || [];
  const categories = [
    { key: 'all', label: t(lang, 'सभी समाचार', 'All News') },
    ...Array.from(
      new Map(allItems.map((n) => [n.categoryKey, { key: n.categoryKey, label: t(lang, n.categoryHi, n.categoryEn) }])).values()
    ),
  ];
  const primaryCats = categories.slice(0, 5);
  const extraCats = categories.slice(5);
  const isExtraSelected = extraCats.some((c) => c.key === cat);

  const q = query.trim().toLowerCase();
  const filtered = allItems.filter((n) => {
    const okArchive = showArchived ? Boolean(n.archived) : !n.archived;
    const okCat = cat === 'all' || n.categoryKey === cat;
    const okQ = !q || n.title.toLowerCase().includes(q) || n.sourceName.toLowerCase().includes(q);
    return okArchive && okCat && okQ;
  });

  const featured = filtered[0];
  const secondaryHighlights = filtered.slice(1, 3);
  const rest = filtered.slice(3);
  const w = store.live_weather;
  const featuredStyle = featured ? getNewsCategoryStyle(featured.categoryKey) : getNewsCategoryStyle('west_champaran');
  const FeaturedIcon = featuredStyle.icon;
  const featuredSource = featured ? getSourceMonogram(featured.sourceName) : null;
  const verifiedCount = filtered.filter((n) => n.verificationStatus === 'verified').length;

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, 'डिजिटल न्यूज़ रूम · स्वतः अपडेट', 'Digital Newsroom · Auto-Synced')}
        title={t(lang, 'बेतिया व पश्चिम चंपारण समाचार', 'Bettiah Newsroom')}
        subtitle={t(
          lang,
          'विश्वसनीय स्रोतों से स्वतः संकलित ताज़ा खबरें — साफ-सुथरे कार्ड, श्रेणी रंग और मूल लेख लिंक के साथ।',
          'Verified local headlines with color-coded beats, full readable typography, and direct publisher links.'
        )}
      >
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#072D5B] to-[#1D7EC9] px-3 py-1.5 font-semibold text-white shadow-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#FFC914]" />
            {filtered.length} {t(lang, 'खबरें', 'Stories')}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1.5 font-semibold text-[#047857] ring-1 ring-[#10B981]/25 dark:bg-[#10B981]/15 dark:text-[#6EE7B7]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {verifiedCount} {t(lang, 'सत्यापित', 'Verified')}
          </span>
          {store.news_checked_at && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1.5 font-semibold text-[#1D4ED8] ring-1 ring-[#2563EB]/20 dark:bg-[#2563EB]/15 dark:text-[#93C5FD]">
              <Clock className="h-3.5 w-3.5" />
              {formatRelTime(store.news_checked_at, lang)}
            </span>
          )}
          {w?.temperatureC !== null && w?.temperatureC !== undefined && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFBEB] px-3 py-1.5 font-semibold text-[#B45309] ring-1 ring-[#F59E0B]/30 dark:bg-[#F59E0B]/15 dark:text-[#FCD34D]">
              <CloudSun className="h-3.5 w-3.5 text-[#F59E0B]" />
              {w.temperatureC}°C
            </span>
          )}
        </div>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col gap-3.5 rounded-2xl border border-[#DCE7F3] bg-white p-4 shadow-[0_6px_24px_-18px_rgba(7,45,91,0.22)] dark:border-[#1D3B60] dark:bg-[#0D223D]">
          <div className="flex flex-wrap items-center gap-2">
            {primaryCats.map((c) => {
              const style = getNewsCategoryStyle(c.key);
              const CatIcon = c.key === 'all' ? Newspaper : style.icon;
              const active = cat === c.key;
              return (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => setCat(c.key)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition ${
                    active
                      ? `bg-gradient-to-r text-white shadow-sm ${c.key === 'all' ? 'from-[#072D5B] to-[#1D7EC9]' : style.gradient}`
                      : 'border border-[#DCE7F3] bg-[#F4F8FD] text-[#0B223D] hover:border-[#1D7EC9]/50 dark:border-[#214169] dark:bg-[#112B4B] dark:text-[#CBD5E1]'
                  }`}
                >
                  <CatIcon className="h-3.5 w-3.5" strokeWidth={2.2} />
                  {c.label}
                </button>
              );
            })}
            {extraCats.length > 0 && (
              <button
                type="button"
                onClick={() => setShowMoreCats((p) => !p)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition ${
                  showMoreCats || isExtraSelected
                    ? 'border border-[#1D7EC9] bg-[#1D7EC9]/10 text-[#1D7EC9] dark:text-[#6CC0FF]'
                    : 'border border-[#DCE7F3] bg-white text-[#4F647C] hover:border-[#1D7EC9]/50 dark:border-[#214169] dark:bg-[#112B4B] dark:text-[#9DB8D6]'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                {showMoreCats ? t(lang, 'कम श्रेणियाँ', 'Fewer Beats') : t(lang, 'अधिक श्रेणियाँ', 'More Beats')}
              </button>
            )}
          </div>

          {showMoreCats && extraCats.length > 0 && (
            <div className="flex flex-wrap gap-2 border-t border-[#DCE7F3]/70 pt-3 dark:border-[#1D3B60]">
              {extraCats.map((c) => {
                const style = getNewsCategoryStyle(c.key);
                const CatIcon = style.icon;
                const active = cat === c.key;
                return (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => setCat(c.key)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      active
                        ? `bg-gradient-to-r text-white shadow-sm ${style.gradient}`
                        : `${style.pillLight} ${style.pillDark} hover:opacity-85`
                    }`}
                  >
                    <CatIcon className="h-3.5 w-3.5" strokeWidth={2.1} />
                    {c.label}
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5 border-t border-[#DCE7F3]/70 pt-3 dark:border-[#1D3B60]">
            <div className="relative flex-1 sm:max-w-sm">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1D7EC9]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(lang, 'खबर, स्थान या अखबार खोजें...', 'Search headline, place or source...')}
                className="w-full rounded-xl border border-[#DCE7F3] bg-[#F4F8FD] py-2.5 pl-10 pr-3 text-sm font-medium text-[#0B223D] focus:border-[#1D7EC9] focus:bg-white focus:outline-none dark:border-[#214169] dark:bg-[#112B4B] dark:text-white"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowArchived((p) => !p)}
              className={`rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                showArchived
                  ? 'bg-[#072D5B] text-white'
                  : 'border border-[#DCE7F3] bg-[#F4F8FD] text-[#072D5B] hover:border-[#1D7EC9] dark:border-[#214169] dark:bg-[#112B4B] dark:text-[#CBD5E1]'
              }`}
            >
              {showArchived ? t(lang, 'ताज़ा खबरें देखें', 'Back to Latest') : t(lang, 'पुरानी खबरें (आर्काइव)', 'Archived News')}
            </button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title={t(lang, 'इस श्रेणी में कोई समाचार नहीं', 'No News Found')}
            description={t(lang, 'अन्य श्रेणी या खोज शब्द चुनें।', 'Try another category or keyword.')}
          />
        ) : (
          <div className="space-y-6">
            {/* Hero Featured Story */}
            {featured && featuredSource && (
              <Reveal>
                <article className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#072D5B] via-[#0B3B75] to-[#041D3D] p-6 text-white shadow-[0_18px_42px_-20px_rgba(7,45,91,0.75)] sm:p-9">
                  <div className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-[#1D7EC9]/30 blur-3xl" />
                  <div className="pointer-events-none absolute -bottom-20 left-10 h-52 w-52 rounded-full bg-[#FFC914]/15 blur-3xl" />

                  <div className="relative flex flex-wrap items-center justify-between gap-2.5 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FFC914] px-3 py-1 font-extrabold tracking-wide text-[#072D5B] shadow-sm">
                        <Flame className="h-3.5 w-3.5 fill-[#072D5B]" />
                        {featured.isBreaking ? t(lang, 'प्रमुख खबर', 'TOP STORY') : t(lang, 'चुनिंदा खबर', 'FEATURED')}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 font-semibold text-white backdrop-blur-sm">
                        <FeaturedIcon className="h-3.5 w-3.5 text-[#FFC914]" />
                        {t(lang, featured.categoryHi, featured.categoryEn)}
                      </span>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-semibold backdrop-blur-sm ${
                        featured.verificationStatus === 'verified'
                          ? 'bg-[#10B981]/20 text-[#A7F3D0] ring-1 ring-[#34D399]/40'
                          : 'bg-[#F59E0B]/20 text-[#FDE68A] ring-1 ring-[#FBBF24]/40'
                      }`}
                    >
                      {featured.verificationStatus === 'verified' ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <Clock className="h-3.5 w-3.5" />
                      )}
                      {featured.verificationStatus === 'verified' ? t(lang, 'सत्यापित', 'Verified') : t(lang, 'लंबित', 'Pending')}
                    </span>
                  </div>

                  <h2 className="relative mt-5 max-w-4xl text-xl font-extrabold leading-[1.5] tracking-tight text-white sm:text-[28px] sm:leading-[1.45]">
                    {featured.title}
                  </h2>

                  <div className="relative mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                    <div className="flex items-center gap-3">
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold shadow-sm ${featuredSource.color}`}>
                        {featuredSource.code}
                      </span>
                      <div>
                        <p className="text-sm font-bold text-white">{featured.sourceName}</p>
                        <p className="text-xs text-white/75">{formatRelTime(featured.publishedAt, lang)}</p>
                      </div>
                    </div>

                    <a
                      href={featured.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFC914] px-5 py-2.5 text-sm font-extrabold text-[#072D5B] shadow-md transition hover:-translate-y-0.5 hover:bg-[#FFD642]"
                    >
                      {t(lang, 'पूरी खबर पढ़ें', 'Read Full Story')} <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
                    </a>
                  </div>
                </article>
              </Reveal>
            )}

            {/* Top 2 Secondary Highlight Cards */}
            {secondaryHighlights.length > 0 && (
              <div className="grid gap-5 md:grid-cols-2">
                {secondaryHighlights.map((n) => {
                  const style = getNewsCategoryStyle(n.categoryKey);
                  const CatIcon = style.icon;
                  const src = getSourceMonogram(n.sourceName);
                  return (
                    <article
                      key={n.id}
                      className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE7F3] bg-white shadow-[0_8px_28px_-18px_rgba(7,45,91,0.22)] transition duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-[#1D3B60] dark:bg-[#0D223D] ${style.ring}`}
                    >
                      <div className={`h-1.5 w-full ${style.bar}`} />
                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${style.pillLight} ${style.pillDark}`}>
                            <CatIcon className="h-3.5 w-3.5" strokeWidth={2.2} />
                            {t(lang, n.categoryHi, n.categoryEn)}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                              n.verificationStatus === 'verified'
                                ? 'bg-[#ECFDF5] text-[#047857] dark:bg-[#10B981]/15 dark:text-[#6EE7B7]'
                                : 'bg-[#FFFBEB] text-[#B45309] dark:bg-[#F59E0B]/15 dark:text-[#FCD34D]'
                            }`}
                          >
                            {n.verificationStatus === 'verified' ? <CheckCircle2 className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                            {n.verificationStatus === 'verified' ? t(lang, 'सत्यापित', 'Verified') : t(lang, 'लंबित', 'Pending')}
                          </span>
                        </div>

                        <h3 className="mt-4 text-[17px] font-bold leading-[1.6] text-[#0B223D] sm:text-[18px] dark:text-white">
                          {n.title}
                        </h3>

                        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE7F3]/80 pt-4 text-xs dark:border-[#1D3B60]" style={{ marginTop: '1.25rem' }}>
                          <div className="flex items-center gap-2.5">
                            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[10px] font-extrabold ${src.color}`}>
                              {src.code}
                            </span>
                            <div className="leading-tight">
                              <p className="font-bold text-[#072D5B] dark:text-[#E8F1FA]">{n.sourceName}</p>
                              <p className="text-[11px] text-[#4F647C] dark:text-[#9DB8D6]">{formatRelTime(n.publishedAt, lang)}</p>
                            </div>
                          </div>

                          <a
                            href={n.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex shrink-0 items-center gap-1 rounded-xl border border-[#DCE7F3] bg-[#F4F8FD] px-3.5 py-2 text-xs font-bold text-[#072D5B] transition dark:border-[#214169] dark:bg-[#112B4B] dark:text-[#E8F1FA] ${style.buttonHover}`}
                          >
                            {t(lang, 'पढ़ें', 'Read More')} <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Main News Grid (2 comfortable columns, full readable Hindi headlines, colorful beat accents) */}
            {rest.length > 0 && (
              <div className="grid gap-4 md:grid-cols-2">
                {rest.map((n) => {
                  const style = getNewsCategoryStyle(n.categoryKey);
                  const CatIcon = style.icon;
                  const src = getSourceMonogram(n.sourceName);
                  return (
                    <article
                      key={n.id}
                      className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE7F3] bg-white shadow-[0_4px_18px_-14px_rgba(7,45,91,0.22)] transition duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-[#1D3B60] dark:bg-[#0D223D] ${style.ring}`}
                    >
                      <div className={`h-1 w-full ${style.bar}`} />
                      <div className="flex flex-1 flex-col p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${style.pillLight} ${style.pillDark}`}>
                            <CatIcon className="h-3 w-3" strokeWidth={2.2} />
                            {t(lang, n.categoryHi, n.categoryEn)}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                              n.verificationStatus === 'verified'
                                ? 'bg-[#ECFDF5] text-[#047857] dark:bg-[#10B981]/15 dark:text-[#6EE7B7]'
                                : 'bg-[#FFFBEB] text-[#B45309] dark:bg-[#F59E0B]/15 dark:text-[#FCD34D]'
                            }`}
                          >
                            {n.verificationStatus === 'verified' ? <CheckCircle2 className="h-3 w-3" /> : <Clock className="h-3 w-3" />}
                            {n.verificationStatus === 'verified' ? t(lang, 'सत्यापित', 'Verified') : t(lang, 'लंबित', 'Pending')}
                          </span>
                        </div>

                        <h3 className="mt-3 text-[15.5px] font-bold leading-[1.65] text-[#0B223D] dark:text-white">
                          {n.title}
                        </h3>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#DCE7F3]/75 pt-3.5 text-xs dark:border-[#1D3B60]">
                          <div className="flex min-w-0 items-center gap-2">
                            <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[9.5px] font-extrabold ${src.color}`}>
                              {src.code}
                            </span>
                            <span className="truncate font-semibold text-[#072D5B] dark:text-[#E8F1FA]">{n.sourceName}</span>
                            <span className="text-[#94A3B8]">·</span>
                            <span className="whitespace-nowrap text-[11px] text-[#4F647C] dark:text-[#9DB8D6]">{formatRelTime(n.publishedAt, lang)}</span>
                          </div>

                          <a
                            href={n.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex shrink-0 items-center gap-1 rounded-xl border border-[#DCE7F3] bg-[#F4F8FD] px-3 py-1.5 text-xs font-bold text-[#072D5B] transition dark:border-[#214169] dark:bg-[#112B4B] dark:text-[#E8F1FA] ${style.buttonHover}`}
                          >
                            {t(lang, 'पढ़ें', 'Read More')} <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function ReportersPage() {
  const { lang, store } = useApp();

  useSEO({
    title: 'Bettiah Reporters & Journalists Directory',
    description: 'Verified publicly listed media correspondents and news organizations covering Bettiah and West Champaran. No private phone numbers or home addresses.',
    path: '/reporters',
  });

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, 'सार्वजनिक पेशेवर विवरण केवल', 'Public Professional Details Only')}
        title={t(lang, 'बेतिया पत्रकार एवं मीडिया निर्देशिका', 'Bettiah Reporters & Journalists')}
        subtitle={t(
          lang,
          'केवल सार्वजनिक रूप से उपलब्ध कार्यस्थल विवरण दिखाए जाते हैं। किसी पत्रकार का निजी मोबाइल नंबर या घरेलू पता एकत्रित नहीं किया जाता।',
          'Only publicly listed professional bylines and bureau portals. Personal mobile numbers and private home addresses are strictly excluded.'
        )}
      />

      <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2">
          {store.reporters.map((r) => (
            <div key={r.id} className="bc-card p-5">
              <div className="flex items-start gap-3.5">
                <VerifiedPhoto src={r.photoUrl} alt={r.nameEn} name={r.nameEn} lang={lang} className="h-16 w-16" rounded="rounded-full" />
                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#072D5B]/[0.08] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#072D5B] dark:bg-[#1D7EC9]/20 dark:text-[#6CC0FF]">
                    <Mic className="h-3 w-3" /> {r.organization}
                  </span>
                  <h2 className="mt-1.5 text-base font-bold text-[#072D5B] dark:text-white">{t(lang, r.nameHi, r.nameEn)}</h2>
                  <p className="text-xs text-[#4F647C]">{t(lang, r.designationHi, r.designationEn)} · {r.coverageArea}</p>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl bg-[#F4F8FD] p-3 dark:bg-[#112B4B]">
                  <p className="text-[10px] font-medium text-[#4F647C]">{t(lang, 'आधिकारिक फोन', 'Official Desk Phone')}</p>
                  <p className="mt-0.5 font-semibold text-[#0B223D] dark:text-[#E8F1FA]">{r.officePhone}</p>
                </div>
                <div className="rounded-xl bg-[#F4F8FD] p-3 dark:bg-[#112B4B]">
                  <p className="text-[10px] font-medium text-[#4F647C]">{t(lang, 'आधिकारिक ईमेल', 'Work Email')}</p>
                  <p className="mt-0.5 font-semibold text-[#0B223D] dark:text-[#E8F1FA]">{r.workEmail}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#DCE7F3] pt-3 text-xs text-[#4F647C] dark:border-[#1D3B60]">
                <span>{t(lang, 'सत्यापित', 'Verified')}: {r.lastVerifiedDate}</span>
                <a href={r.profileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-[#1D7EC9] hover:underline dark:text-[#6CC0FF]">
                  {t(lang, 'ब्यूरो / स्रोत देखें', 'View Source')} <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <section>
          <h2 className="mb-3 text-lg font-bold text-[#072D5B] dark:text-white">{t(lang, 'पश्चिम चंपारण प्रमुख समाचार ब्यूरो', 'West Champaran News Organizations')}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {mediaOrganizations.map((m) => (
              <a
                key={m.url}
                href={m.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bc-card flex items-center justify-between px-4 py-3.5 text-sm font-semibold text-[#072D5B] dark:text-[#E8F1FA]"
              >
                <span>{m.name}</span>
                <ExternalLink className="h-4 w-4 text-[#1D7EC9]" />
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export function InfluencersPage() {
  const { lang, store } = useApp();

  useSEO({
    title: 'Bettiah Famous Influencers & Content Creators',
    description: 'Genuine publicly identifiable YouTubers, vloggers, food bloggers, and Instagram creators from Bettiah & West Champaran. No fake followers or private data.',
    path: '/influencers',
  });

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, `${store.influencers.length} सत्यापित क्रिएटर्स (नकली प्रोफाइल नहीं जोड़ी गईं)`, `${store.influencers.length} Verified Creators · Zero Fake Profiles`)}
        title={t(lang, 'बेतिया के प्रसिद्ध क्रिएटर्स एवं इन्फ्लुएंसर्स', 'Bettiah Influencers & Creators')}
        subtitle={t(lang, 'केवल वास्तविक सार्वजनिक प्रोफाइल। 50+ संख्या पूरी करने के लिए कोई नकली क्रिएटर, नकली फॉलोअर्स या निजी फोन नंबर नहीं जोड़ा गया है।', 'Genuine publicly verifiable profiles only. Follower counts show “Not Publicly Available” when unverified — we never pad lists with fake creators.')}
      />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-2">
          {store.influencers.map((inf) => (
            <div key={inf.id} className="bc-card flex flex-col p-5">
              <div className="flex items-start gap-4">
                <VerifiedPhoto src={inf.photoUrl} alt={inf.nameEn} name={inf.nameEn} lang={lang} className="h-16 w-16" rounded="rounded-full" />
                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#1D7EC9]/10 px-2.5 py-0.5 text-[10.5px] font-semibold text-[#1D7EC9] dark:bg-[#1D7EC9]/20 dark:text-[#6CC0FF]">
                    <Sparkles className="h-3 w-3" /> {t(lang, inf.categoryHi, inf.category)}
                  </span>
                  <h2 className="mt-1.5 text-base font-bold text-[#072D5B] dark:text-white">{t(lang, inf.nameHi, inf.nameEn)}</h2>
                  <p className="text-xs font-medium text-[#4F647C]">{inf.creatorHandle}</p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#4F647C] dark:text-[#9DB8D6]">{inf.bettiahConnection}</p>
              <div className="mt-3.5 grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl bg-[#F4F8FD] p-3 dark:bg-[#112B4B]">
                  <p className="text-[10px] font-medium text-[#4F647C]">{t(lang, 'फॉलोअर्स', 'Followers')}</p>
                  <p className="mt-0.5 font-semibold text-[#0B223D] dark:text-[#E8F1FA]">{inf.followersLabel}</p>
                </div>
                <div className="rounded-xl bg-[#F4F8FD] p-3 dark:bg-[#112B4B]">
                  <p className="text-[10px] font-medium text-[#4F647C]">{t(lang, 'बिज़नेस ईमेल', 'Business Email')}</p>
                  <p className="mt-0.5 font-semibold text-[#0B223D] dark:text-[#E8F1FA]">{inf.businessEmail}</p>
                </div>
              </div>
              <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
                {inf.instagramUrl && (
                  <a
                    href={inf.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE7F3] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B223D] transition hover:border-[#1D7EC9]/50 dark:border-[#214169] dark:bg-[#112B4B] dark:text-[#E8F1FA]"
                  >
                    <InstagramIcon className="h-4 w-4" /> Instagram
                  </a>
                )}
                {inf.youtubeUrl && (
                  <a
                    href={inf.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE7F3] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B223D] transition hover:border-[#1D7EC9]/50 dark:border-[#214169] dark:bg-[#112B4B] dark:text-[#E8F1FA]"
                  >
                    <YouTubeIcon className="h-4 w-4" /> YouTube
                  </a>
                )}
                {inf.facebookUrl && (
                  <a
                    href={inf.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE7F3] bg-white px-3 py-1.5 text-xs font-semibold text-[#0B223D] transition hover:border-[#1D7EC9]/50 dark:border-[#214169] dark:bg-[#112B4B] dark:text-[#E8F1FA]"
                  >
                    <FacebookIcon className="h-4 w-4" /> Facebook
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function EatShopPage() {
  const { lang, store } = useApp();
  const [group, setGroup] = useState<'all' | 'restaurant' | 'sweet_cafe' | 'hotel' | 'shopping'>('all');

  useSEO({
    title: 'Eat, Shop & Stay in Bettiah – Restaurants, Sweets, Hotels & Malls',
    description: 'Verified guide to Bettiah restaurants, famous sweet shops, hotels, cafes, and shopping malls across Supriya Road, Lal Bazar & Station Road.',
    path: '/eat-shop',
  });

  const filtered = store.local_spots.filter((s) => group === 'all' || s.group === group);

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, 'सुप्रिया रोड · लाल बाजार · स्टेशन रोड', 'Supriya Road · Lal Bazar · Station Road')}
        title={t(lang, 'भोजन, होटल एवं शॉपिंग', 'Eat, Shop & Explore Bettiah')}
        subtitle={t(lang, 'बेतिया के प्रमुख रेस्टोरेंट, प्रसिद्ध मिठाई की दुकानें, होटल और शॉपिंग मॉल। असत्यापित फोन नंबर या रेटिंग नहीं दिखाई जाती।', 'Trusted restaurants, iconic sweet shops, stays, and shopping destinations in Bettiah. Missing phones/ratings display “Not Publicly Available”.')}
      />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap gap-2">
          {[
            ['all', t(lang, `सभी (${store.local_spots.length})`, `All (${store.local_spots.length})`)],
            ['restaurant', t(lang, 'रेस्टोरेंट', 'Restaurants')],
            ['sweet_cafe', t(lang, 'मिठाई व स्नैक्स', 'Sweets & Snacks')],
            ['hotel', t(lang, 'होटल व आवास', 'Hotels & Stay')],
            ['shopping', t(lang, 'शॉपिंग व मॉल', 'Shopping & Malls')],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setGroup(id as 'all' | 'restaurant' | 'sweet_cafe' | 'hotel' | 'shopping')}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                group === id
                  ? 'bg-[#072D5B] text-white dark:bg-[#1D7EC9]'
                  : 'border border-[#DCE7F3] bg-white text-[#4F647C] hover:border-[#1D7EC9]/40 dark:border-[#214169] dark:bg-[#0D223D] dark:text-[#9DB8D6]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((spot) => {
            const Icon = spot.group === 'hotel' ? Hotel : spot.group === 'shopping' ? ShoppingBag : Utensils;
            const hasPhone = spot.phone && spot.phone !== 'Not Publicly Available';
            return (
              <div key={spot.id} className="bc-card group flex flex-col overflow-hidden">
                {spot.photoUrl ? (
                  <div className="aspect-[16/10] overflow-hidden bg-[#E5EEF8] dark:bg-[#112B4B]">
                    <img
                      src={spot.photoUrl}
                      alt={spot.nameEn}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[16/10] items-center justify-center bg-[#EBF3FC] text-[#072D5B]/30 dark:bg-[#112B4B] dark:text-[#6CC0FF]/30">
                    <Icon className="h-11 w-11" strokeWidth={1.5} />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <span className="inline-flex w-fit items-center gap-1 rounded-full bg-[#FFC914]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#8A6300] dark:text-[#FFD954]">
                    <Icon className="h-3 w-3" /> {t(lang, spot.categoryHi, spot.categoryEn)}
                  </span>
                  <h2 className="mt-2.5 text-base font-bold text-[#072D5B] dark:text-white">{t(lang, spot.nameHi, spot.nameEn)}</h2>
                  <p className="mt-1 line-clamp-2 text-xs text-[#4F647C]">{t(lang, spot.addressHi, spot.addressEn)}</p>
                  <div className="mt-3 space-y-1 text-xs text-[#4F647C] dark:text-[#9DB8D6]">
                    <p><strong className="text-[#0B223D] dark:text-[#CBD5E1]">{t(lang, 'समय', 'Hours')}:</strong> {spot.openingHours}</p>
                    <p><strong className="text-[#0B223D] dark:text-[#CBD5E1]">{t(lang, 'फोन', 'Phone')}:</strong> {spot.phone}</p>
                  </div>
                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    <a href={spot.mapsUrl} target="_blank" rel="noopener noreferrer" className="bc-btn-primary inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs">
                      <MapPin className="h-3.5 w-3.5" /> Directions
                    </a>
                    {hasPhone && (
                      <a href={telHref(spot.phone.split(',')[0].trim())} className="inline-flex items-center gap-1 rounded-xl border border-[#DCE7F3] px-3 py-1.5 text-xs font-semibold text-[#072D5B] transition hover:border-[#1D7EC9] dark:border-[#214169] dark:text-[#E8F1FA]">
                        <Phone className="h-3.5 w-3.5 text-[#1D7EC9]" /> {t(lang, 'कॉल', 'Call')}
                      </a>
                    )}
                    {spot.website && (
                      <a href={spot.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-xl border border-[#DCE7F3] px-3 py-1.5 text-xs font-semibold text-[#072D5B] transition hover:border-[#1D7EC9] dark:border-[#214169] dark:text-[#E8F1FA]">
                        Website <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function EventsPage() {
  const { lang, store } = useApp();

  useSEO({
    title: 'Latest Events & Festivals – West Champaran (Bettiah)',
    description: 'Annual festivals, cultural events, and tourism seasons in Bettiah and West Champaran.',
    path: '/events',
  });

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, 'सांस्कृतिक कैलेंडर एवं प्रमुख आयोजन', 'Cultural Calendar & District Highlights')}
        title={t(lang, 'त्योहार एवं प्रमुख कार्यक्रम', 'Latest Events & Festivals')}
      />
      <div className="mx-auto max-w-5xl space-y-4 px-4 py-8 sm:px-6 lg:px-8">
        {store.events.map((ev) => (
          <div key={ev.id} className="bc-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFC914]/15 px-3 py-0.5 font-semibold text-[#8A6300] dark:text-[#FFD954]">
                <Calendar className="h-3.5 w-3.5" /> {t(lang, ev.seasonHi, ev.seasonEn)}
              </span>
              <span className="text-[#4F647C]">{t(lang, ev.locationHi, ev.locationEn)}</span>
            </div>
            <h2 className="mt-2.5 text-lg font-bold text-[#072D5B] dark:text-white">{t(lang, ev.nameHi, ev.nameEn)}</h2>
            <p className="mt-1.5 text-sm text-[#4F647C] dark:text-[#9DB8D6]">{t(lang, ev.summaryHi, ev.summaryEn)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
