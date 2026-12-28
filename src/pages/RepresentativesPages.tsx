import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  Phone,
  Globe,
  MapPin,
  History,
  Award,
  ExternalLink,
  GraduationCap,
  Briefcase,
  Calendar,
  Landmark,
  Users,
  Trophy,
  Sparkles,
  CheckCircle2,
  Star,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useSEO } from '../hooks/useSEO';
import { t, displayValue, formatNumberIN, telHref } from '../lib/utils';
import { PageHeader, SourceFooter, VerificationBadge, EmptyState } from '../components/SharedUI';
import { Reveal } from '../components/MotionPrimitives';
import type { Representative } from '../types/portal';

interface PartyTheme {
  bar: string;
  badge: string;
  pill: string;
  ring: string;
  btnHover: string;
  portraitRing: string;
}

function getPartyTheme(partyShort: string): PartyTheme {
  const p = partyShort.toUpperCase();
  if (p.includes('BJP')) {
    return {
      bar: 'bg-gradient-to-r from-[#EA580C] via-[#F97316] to-[#FB923C]',
      badge: 'bg-gradient-to-r from-[#EA580C] to-[#F97316] text-white',
      pill: 'bg-[#FFF7ED] text-[#C2410C] ring-1 ring-[#FDBA74]/60 dark:bg-[#EA580C]/20 dark:text-[#FDBA74]',
      ring: 'hover:border-[#F97316]/60',
      btnHover: 'group-hover:bg-[#EA580C] group-hover:border-[#EA580C] group-hover:text-white',
      portraitRing: 'ring-[#FDBA74]/80 dark:ring-[#EA580C]/50',
    };
  }
  if (p.includes('INC')) {
    return {
      bar: 'bg-gradient-to-r from-[#1D4ED8] via-[#2563EB] to-[#38BDF8]',
      badge: 'bg-gradient-to-r from-[#1D4ED8] to-[#2563EB] text-white',
      pill: 'bg-[#EFF6FF] text-[#1D4ED8] ring-1 ring-[#93C5FD]/60 dark:bg-[#2563EB]/20 dark:text-[#93C5FD]',
      ring: 'hover:border-[#2563EB]/60',
      btnHover: 'group-hover:bg-[#1D4ED8] group-hover:border-[#1D4ED8] group-hover:text-white',
      portraitRing: 'ring-[#93C5FD]/80 dark:ring-[#2563EB]/50',
    };
  }
  if (p.includes('JD')) {
    return {
      bar: 'bg-gradient-to-r from-[#047857] via-[#059669] to-[#10B981]',
      badge: 'bg-gradient-to-r from-[#047857] to-[#059669] text-white',
      pill: 'bg-[#ECFDF5] text-[#047857] ring-1 ring-[#6EE7B7]/60 dark:bg-[#10B981]/20 dark:text-[#6EE7B7]',
      ring: 'hover:border-[#059669]/60',
      btnHover: 'group-hover:bg-[#059669] group-hover:border-[#059669] group-hover:text-white',
      portraitRing: 'ring-[#6EE7B7]/80 dark:ring-[#059669]/50',
    };
  }
  return {
    bar: 'bg-gradient-to-r from-[#072D5B] to-[#1D7EC9]',
    badge: 'bg-gradient-to-r from-[#072D5B] to-[#1D7EC9] text-white',
    pill: 'bg-[#EBF4FC] text-[#072D5B] ring-1 ring-[#1D7EC9]/25 dark:bg-[#1D7EC9]/20 dark:text-[#7CC4FA]',
    ring: 'hover:border-[#1D7EC9]/60',
    btnHover: 'group-hover:bg-[#072D5B] group-hover:border-[#072D5B] group-hover:text-white',
    portraitRing: 'ring-[#DCE7F3] dark:ring-[#214169]',
  };
}

function getSpecialRoleBadge(rep: Representative, lang: 'hi' | 'en'): string | null {
  if (rep.slug === 'dr-sanjay-jaiswal-mp-paschim-champaran') {
    return t(lang, 'मुख्य सचेतक, भाजपा', 'BJP Chief Whip');
  }
  if (rep.slug === 'renu-devi-mla-bettiah') {
    return t(lang, 'पूर्व उपमुख्यमंत्री', 'Former Dy. CM');
  }
  if (rep.slug === 'nand-kishor-ram-mla-ramnagar') {
    return t(lang, 'कैबिनेट मंत्री, बिहार', 'Bihar Cabinet Minister');
  }
  if (rep.slug === 'narayan-prasad-mla-nautan') {
    return t(lang, 'आपदा प्रबंधन मंत्री', 'Disaster Mgmt Minister');
  }
  if (rep.slug === 'vinay-bihari-mla-lauriya') {
    return t(lang, '4 बार के विधायक', '4-Term MLA');
  }
  return null;
}

function RepPortrait({
  rep,
  className,
  ringClass,
}: {
  rep: Representative;
  className: string;
  ringClass: string;
}) {
  const initials = rep.nameEn
    .split(/\s+/)
    .filter((w) => !w.includes('.'))
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  if (rep.photoUrl) {
    return (
      <div className={`shrink-0 overflow-hidden rounded-2xl bg-[#EBF3FC] ring-2 ${ringClass} ${className}`}>
        <img
          src={rep.photoUrl}
          alt={rep.nameEn}
          loading="lazy"
          className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
        />
      </div>
    );
  }
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#072D5B] to-[#1D7EC9] text-lg font-extrabold text-white ring-2 ${ringClass} ${className}`}
    >
      {initials || 'MP'}
    </div>
  );
}

export function RepresentativesListPage() {
  const { lang, store } = useApp();
  const [filter, setFilter] = useState<'current' | 'ls' | 'vs' | 'historical'>('current');

  useSEO({
    title: 'MPs & MLAs of West Champaran (2024/2025) | सांसद और विधायक',
    description:
      'Verified portraits & detailed biographies of current Lok Sabha MPs (Valmiki Nagar, Paschim Champaran) and all 9 Bihar Assembly MLAs (2025 election results), plus separate Historical Representatives (2020–2025).',
    path: '/representatives',
  });

  const currentMPs = store.representatives.filter((r) => r.isCurrent && r.house === 'Lok Sabha');
  const currentMLAs = store.representatives.filter((r) => r.isCurrent && r.house === 'Vidhan Sabha');
  const historical = store.representatives.filter((r) => !r.isCurrent);

  const showMPs = filter === 'current' || filter === 'ls';
  const showMLAs = filter === 'current' || filter === 'vs';
  const showHist = filter === 'historical';

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, '2 लोकसभा · 9 विधानसभा क्षेत्र', '2 Lok Sabha · 9 Vidhan Sabha Constituencies')}
        title={t(lang, 'सांसद एवं विधायक निर्देशिका', 'MP & MLA Directory')}
        subtitle={t(
          lang,
          '2024 लोकसभा और 2025 बिहार विधानसभा चुनाव के सभी 11 वर्तमान जनप्रतिनिधियों की वास्तविक फोटो, विस्तृत जीवनी, शिक्षा और चुनावी परिणाम।',
          'Verified portraits, full biographies, education, ministerial roles & 2024/2025 election results for all 11 current West Champaran MPs & MLAs.'
        )}
      >
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#072D5B] to-[#1D7EC9] px-3 py-1.5 font-bold text-white shadow-sm">
            <Landmark className="h-3.5 w-3.5 text-[#FFC914]" />
            {t(lang, '2 लोकसभा सांसद', '2 Lok Sabha MPs')}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7ED] px-3 py-1.5 font-bold text-[#C2410C] ring-1 ring-[#FDBA74]/60 dark:bg-[#EA580C]/20 dark:text-[#FDBA74]">
            <Users className="h-3.5 w-3.5" />
            {t(lang, '9 विधानसभा विधायक', '9 Vidhan Sabha MLAs')}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1.5 font-bold text-[#047857] ring-1 ring-[#6EE7B7]/60 dark:bg-[#10B981]/20 dark:text-[#6EE7B7]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {t(lang, '11/11 फोटो सत्यापित', '11/11 Verified Photos')}
          </span>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap gap-2">
          {[
            { id: 'current', label: t(lang, 'सभी वर्तमान (11)', 'All Current (11)'), activeCls: 'from-[#072D5B] to-[#1D7EC9]' },
            { id: 'ls', label: t(lang, 'लोकसभा सांसद (2)', 'Lok Sabha MPs (2)'), activeCls: 'from-[#D97706] to-[#F59E0B]' },
            { id: 'vs', label: t(lang, 'विधानसभा विधायक (9)', 'Vidhan Sabha MLAs (9)'), activeCls: 'from-[#2563EB] to-[#0EA5E9]' },
            {
              id: 'historical',
              label: t(lang, `पूर्व प्रतिनिधि (${historical.length})`, `Historical / Former (${historical.length})`),
              activeCls: 'from-[#475569] to-[#64748B]',
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as any)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                filter === tab.id
                  ? `bg-gradient-to-r text-white shadow-sm ${tab.activeCls}`
                  : 'border border-[#DCE7F3] bg-white text-[#0B223D] hover:border-[#1D7EC9]/50 dark:border-[#214169] dark:bg-[#0D223D] dark:text-[#CBD5E1]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {showMPs && (
          <section className="mb-12">
            <div className="mb-5 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#EA580C] text-white shadow-sm">
                <Landmark className="h-5 w-5" />
              </span>
              <h2 className="text-xl font-extrabold text-[#072D5B] dark:text-white sm:text-2xl">
                {t(lang, 'वर्तमान लोकसभा सांसद (18वीं लोकसभा, 2024)', 'Current Lok Sabha MPs (18th Lok Sabha, 2024)')}
              </h2>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              {currentMPs.map((rep) => {
                const pt = getPartyTheme(rep.partyShort);
                const roleBadge = getSpecialRoleBadge(rep, lang);
                return (
                  <Reveal key={rep.id}>
                    <Link
                      to={`/representatives/${rep.slug}`}
                      className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-[#DCE7F3] bg-white shadow-[0_10px_30px_-20px_rgba(7,45,91,0.28)] transition duration-200 hover:-translate-y-1 hover:shadow-xl dark:border-[#1D3B60] dark:bg-[#0D223D] ${pt.ring}`}
                    >
                      <div className={`h-2 w-full ${pt.bar}`} />
                      <div className="flex flex-1 flex-col gap-5 p-6 sm:flex-row sm:items-start">
                        <RepPortrait rep={rep} className="h-36 w-28 sm:h-40 sm:w-32" ringClass={pt.portraitRing} />

                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${pt.badge}`}>
                              PC-{String(rep.constituencyNumber).padStart(2, '0')} · {rep.partyShort}
                            </span>
                            {roleBadge && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-bold text-[#92400E] ring-1 ring-[#FCD34D]/60">
                                <Star className="h-3 w-3 fill-[#D97706] text-[#D97706]" />
                                {roleBadge}
                              </span>
                            )}
                          </div>

                          <h3 className="mt-2.5 text-xl font-extrabold text-[#072D5B] dark:text-white">
                            {t(lang, rep.nameHi, rep.nameEn)}
                          </h3>
                          <p className="text-xs font-bold text-[#1D7EC9] dark:text-[#6CC0FF]">
                            {t(lang, rep.constituencyHi, rep.constituencyEn)} {t(lang, 'लोकसभा क्षेत्र', 'Lok Sabha Constituency')}
                          </p>

                          {(rep.educationHi || rep.educationEn) && (
                            <p className="mt-2.5 flex items-start gap-1.5 text-xs text-[#4F647C] dark:text-[#9DB8D6]">
                              <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6366F1]" />
                              <span className="line-clamp-2">{t(lang, rep.educationHi || '', rep.educationEn || '')}</span>
                            </p>
                          )}

                          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4F647C] dark:text-[#CBD5E1]">
                            {t(lang, rep.politicalBackgroundHi, rep.politicalBackgroundEn)}
                          </p>

                          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[#DCE7F3]/80 pt-3.5 text-xs dark:border-[#1D3B60]" style={{ marginTop: '1rem' }}>
                            <span className="inline-flex items-center gap-1 font-bold text-[#047857] dark:text-[#6EE7B7]">
                              <Trophy className="h-3.5 w-3.5" />
                              +{formatNumberIN(rep.marginVotes || 0)} {t(lang, 'मत', 'votes')}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 rounded-xl border border-[#DCE7F3] bg-[#F4F8FD] px-3 py-1.5 font-bold text-[#072D5B] transition dark:border-[#214169] dark:bg-[#112B4B] dark:text-[#E8F1FA] ${pt.btnHover}`}
                            >
                              {t(lang, 'पूरी जीवनी', 'Full Profile')} <ArrowRight className="h-3.5 w-3.5" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </section>
        )}

        {showMLAs && (
          <section className="mb-12">
            <div className="mb-5 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#0EA5E9] text-white shadow-sm">
                <Users className="h-5 w-5" />
              </span>
              <h2 className="text-xl font-extrabold text-[#072D5B] dark:text-white sm:text-2xl">
                {t(lang, 'वर्तमान विधानसभा विधायक (2025 चुनाव परिणाम)', 'Current Vidhan Sabha MLAs (2025 Election)')}
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {currentMLAs.map((rep) => {
                const pt = getPartyTheme(rep.partyShort);
                const roleBadge = getSpecialRoleBadge(rep, lang);
                return (
                  <Link
                    key={rep.id}
                    to={`/representatives/${rep.slug}`}
                    className={`group flex flex-col overflow-hidden rounded-2xl border border-[#DCE7F3] bg-white shadow-[0_6px_22px_-16px_rgba(7,45,91,0.25)] transition duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-[#1D3B60] dark:bg-[#0D223D] ${pt.ring}`}
                  >
                    <div className={`h-1.5 w-full ${pt.bar}`} />
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start gap-3.5">
                        <RepPortrait rep={rep} className="h-24 w-20" ringClass={pt.portraitRing} />
                        <div className="min-w-0 flex-1">
                          <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[10.5px] font-extrabold ${pt.pill}`}>
                            AC-{String(rep.constituencyNumber).padStart(2, '0')} · {rep.partyShort}
                          </span>
                          <h3 className="mt-1.5 text-[17px] font-extrabold leading-snug text-[#072D5B] dark:text-white">
                            {t(lang, rep.nameHi, rep.nameEn)}
                          </h3>
                          <p className="mt-0.5 text-xs font-semibold text-[#1D7EC9] dark:text-[#6CC0FF]">
                            {t(lang, rep.constituencyHi, rep.constituencyEn)}
                          </p>
                          {roleBadge && (
                            <span className="mt-1.5 inline-flex items-center gap-1 rounded-md bg-[#FEF3C7] px-2 py-0.5 text-[10px] font-bold text-[#92400E]">
                              <Star className="h-2.5 w-2.5 fill-[#D97706] text-[#D97706]" />
                              {roleBadge}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="mt-3.5 line-clamp-2 text-xs leading-relaxed text-[#4F647C] dark:text-[#CBD5E1]">
                        {t(lang, rep.electionResultSummaryHi, rep.electionResultSummaryEn)}
                      </p>

                      {(rep.educationHi || rep.educationEn) && (
                        <p className="mt-2 flex items-center gap-1.5 text-[11.5px] text-[#4F647C] dark:text-[#9DB8D6]">
                          <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#6366F1]" />
                          <span className="truncate">{t(lang, rep.educationHi || '', rep.educationEn || '')}</span>
                        </p>
                      )}

                      <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#DCE7F3]/80 pt-3.5 text-xs dark:border-[#1D3B60]" style={{ marginTop: '1rem' }}>
                        <VerificationBadge status={rep.verificationStatus} lang={lang} compact />
                        <span
                          className={`inline-flex shrink-0 items-center gap-1 rounded-xl border border-[#DCE7F3] bg-[#F4F8FD] px-3 py-1.5 font-bold text-[#072D5B] transition dark:border-[#214169] dark:bg-[#112B4B] dark:text-[#E8F1FA] ${pt.btnHover}`}
                        >
                          {t(lang, 'प्रोफाइल', 'Profile')} <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {showHist && (
          <section>
            <div className="mb-5 flex items-start gap-3 rounded-2xl border border-[#DCE7F3] bg-white p-4 text-xs text-[#0B223D] dark:border-[#1D3B60] dark:bg-[#0D223D] dark:text-[#CBD5E1]">
              <History className="mt-0.5 h-5 w-5 shrink-0 text-[#64748B]" />
              <div>
                <p className="font-bold text-[#072D5B] dark:text-white">
                  {t(lang, 'ऐतिहासिक रिकॉर्ड (वर्तमान प्रतिनिधि नहीं)', 'Historical Archive (Not Current Representatives)')}
                </p>
                <p className="mt-0.5 text-[#4F647C] dark:text-[#9DB8D6]">
                  {t(
                    lang,
                    'यह अनुभाग केवल 2020–2025 के पूर्व विधायकों के ऐतिहासिक संदर्भ हेतु है।',
                    'This section strictly lists former MLAs from the 2020–2025 term for historical reference.'
                  )}
                </p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {historical.map((rep) => {
                const pt = getPartyTheme(rep.partyShort);
                return (
                  <Link
                    key={rep.id}
                    to={`/representatives/${rep.slug}`}
                    className="group overflow-hidden rounded-2xl border border-[#DCE7F3] bg-white transition hover:-translate-y-0.5 hover:shadow-md dark:border-[#1D3B60] dark:bg-[#0D223D]"
                  >
                    <div className="h-1 w-full bg-[#94A3B8]" />
                    <div className="p-5">
                      <span className={`inline-block rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${pt.pill}`}>
                        {rep.termLabel} · {rep.partyShort}
                      </span>
                      <h3 className="mt-2.5 text-base font-bold text-[#072D5B] dark:text-white">
                        {t(lang, rep.nameHi, rep.nameEn)}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#4F647C]">
                        {t(lang, rep.constituencyHi, rep.constituencyEn)} (AC-{String(rep.constituencyNumber).padStart(2, '0')})
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export function RepresentativeDetailPage() {
  const { slug } = useParams();
  const { lang, store } = useApp();
  const rep = store.representatives.find((r) => r.slug === slug);

  useSEO({
    title: rep ? `${rep.nameEn} (${rep.constituencyEn}) – ${rep.positionEn}` : 'Representative Profile',
    description: rep
      ? `${rep.nameEn}, ${rep.partyFullEn}, ${rep.constituencyEn} (${rep.electionYear}). Official portrait, biography, education, contact & source links.`
      : 'MP/MLA profile',
    path: `/representatives/${slug || ''}`,
    jsonLd: rep
      ? {
          '@type': 'Person',
          name: rep.nameEn,
          jobTitle: rep.positionEn,
          affiliation: rep.partyFullEn,
        }
      : undefined,
  });

  if (!rep) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16">
        <EmptyState
          title={t(lang, 'प्रोफाइल नहीं मिली', 'Representative Not Found')}
          description={t(lang, 'कृपया निर्देशिका से चुनें।', 'Please browse the MP/MLA directory.')}
        />
      </div>
    );
  }

  const pt = getPartyTheme(rep.partyShort);
  const roleBadge = getSpecialRoleBadge(rep, lang);
  const highlights = lang === 'hi' ? rep.keyHighlightsHi : rep.keyHighlightsEn;
  const positions = lang === 'hi' ? rep.previousPositionsHi : rep.previousPositionsEn;

  return (
    <div>
      <PageHeader
        eyebrow={`${rep.isCurrent ? t(lang, 'वर्तमान जनप्रतिनिधि', 'Current Representative') : t(lang, 'पूर्व प्रतिनिधि (ऐतिहासिक)', 'Former Representative')} · ${rep.termLabel}`}
        title={t(lang, rep.nameHi, rep.nameEn)}
        subtitle={`${t(lang, rep.positionHi, rep.positionEn)} — ${t(lang, rep.constituencyHi, rep.constituencyEn)} (${rep.house === 'Lok Sabha' ? 'PC' : 'AC'}-${String(rep.constituencyNumber).padStart(2, '0')}) · ${t(lang, rep.partyFullHi, rep.partyFullEn)}`}
      >
        <Link
          to="/representatives"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D7EC9] hover:underline dark:text-[#FFC914]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> {t(lang, 'सभी सांसद / विधायक देखें', 'Back to MP & MLA Directory')}
        </Link>
      </PageHeader>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-[#DCE7F3] bg-white shadow-[0_12px_36px_-22px_rgba(7,45,91,0.3)] dark:border-[#1D3B60] dark:bg-[#0D223D]">
          <div className={`h-2.5 w-full ${pt.bar}`} />

          <div className="p-6 sm:p-8">
            {/* Hero Profile Row */}
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <RepPortrait rep={rep} className="h-52 w-44" ringClass={pt.portraitRing} />

              <div className="flex-1 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-full px-3 py-1 text-xs font-extrabold ${pt.badge}`}>
                    {rep.partyShort} · {rep.house === 'Lok Sabha' ? 'PC' : 'AC'}-{String(rep.constituencyNumber).padStart(2, '0')}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      rep.isCurrent ? 'bg-[#ECFDF5] text-[#047857] ring-1 ring-[#6EE7B7]/60' : 'bg-[#E2E8F0] text-[#334155]'
                    }`}
                  >
                    {rep.isCurrent ? t(lang, 'वर्तमान कार्यकाल', 'Current Term') : t(lang, 'पूर्व कार्यकाल', 'Former Term')}
                  </span>
                  {roleBadge && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-bold text-[#92400E] ring-1 ring-[#FCD34D]/70">
                      <Star className="h-3.5 w-3.5 fill-[#D97706] text-[#D97706]" />
                      {roleBadge}
                    </span>
                  )}
                  <VerificationBadge status={rep.verificationStatus} lang={lang} />
                </div>

                {/* Election Result Banner */}
                <div className="rounded-2xl bg-gradient-to-br from-[#F4F8FD] to-[#EBF3FC] p-4 ring-1 ring-[#DCE7F3] dark:from-[#061529] dark:to-[#0A1F38] dark:ring-[#1D3B60]">
                  <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#1D7EC9] dark:text-[#6CC0FF]">
                    <Trophy className="h-4 w-4 text-[#F59E0B]" />
                    {t(lang, `चुनाव परिणाम (${rep.electionYear})`, `Election Result (${rep.electionYear})`)}
                  </p>
                  <p className="mt-1.5 text-sm font-extrabold leading-relaxed text-[#072D5B] dark:text-white">
                    {t(lang, rep.electionResultSummaryHi, rep.electionResultSummaryEn)}
                  </p>
                  {rep.marginVotes !== null && (
                    <div className="mt-2.5 flex flex-wrap gap-3 text-xs text-[#4F647C] dark:text-[#CBD5E1]">
                      <span>
                        {t(lang, 'जीत का अंतर', 'Victory Margin')}:{' '}
                        <strong className="text-[#047857] dark:text-[#6EE7B7]">{formatNumberIN(rep.marginVotes)}</strong>
                      </span>
                      {rep.votesReceived && (
                        <span>
                          {t(lang, 'कुल प्राप्त मत', 'Votes Secured')}:{' '}
                          <strong className="text-[#072D5B] dark:text-white">{formatNumberIN(rep.votesReceived)}</strong>
                        </span>
                      )}
                      <span>
                        {t(lang, 'प्रतिद्वंद्वी', 'Runner-up')}: <strong>{rep.runnerUpName} ({rep.runnerUpParty})</strong>
                      </span>
                    </div>
                  )}
                </div>

                {rep.photoSourceUrl && (
                  <a
                    href={rep.photoSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#4F647C] hover:text-[#1D7EC9] hover:underline"
                  >
                    <ExternalLink className="h-3 w-3" /> {rep.photoCredit || 'Photo source reference'}
                  </a>
                )}
              </div>
            </div>

            {/* Quick Facts Grid */}
            {(rep.educationEn || rep.professionEn || rep.birthInfoEn) && (
              <div className="mt-7 grid gap-3.5 sm:grid-cols-3">
                {rep.educationEn && (
                  <div className="rounded-2xl border border-[#DCE7F3] bg-[#F8FAFC] p-4 dark:border-[#1D3B60] dark:bg-[#081A2E]">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] text-white">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <p className="mt-2.5 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                      {t(lang, 'शैक्षणिक योग्यता', 'Education')}
                    </p>
                    <p className="mt-1 text-sm font-bold leading-snug text-[#072D5B] dark:text-white">
                      {t(lang, rep.educationHi || rep.educationEn, rep.educationEn)}
                    </p>
                  </div>
                )}
                {rep.professionEn && (
                  <div className="rounded-2xl border border-[#DCE7F3] bg-[#F8FAFC] p-4 dark:border-[#1D3B60] dark:bg-[#081A2E]">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#0D9488] to-[#0891B2] text-white">
                      <Briefcase className="h-4 w-4" />
                    </span>
                    <p className="mt-2.5 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                      {t(lang, 'पेशा / कार्यक्षेत्र', 'Profession')}
                    </p>
                    <p className="mt-1 text-sm font-bold leading-snug text-[#072D5B] dark:text-white">
                      {t(lang, rep.professionHi || rep.professionEn, rep.professionEn)}
                    </p>
                  </div>
                )}
                {rep.birthInfoEn && (
                  <div className="rounded-2xl border border-[#DCE7F3] bg-[#F8FAFC] p-4 dark:border-[#1D3B60] dark:bg-[#081A2E]">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#EA580C] text-white">
                      <Calendar className="h-4 w-4" />
                    </span>
                    <p className="mt-2.5 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                      {t(lang, 'व्यक्तिगत विवरण', 'Background')}
                    </p>
                    <p className="mt-1 text-sm font-bold leading-snug text-[#072D5B] dark:text-white">
                      {t(lang, rep.birthInfoHi || rep.birthInfoEn, rep.birthInfoEn)}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Full Detailed Biography */}
            <div className="mt-7 rounded-2xl border border-[#DCE7F3] bg-white p-5 sm:p-6 dark:border-[#1D3B60] dark:bg-[#0A1C33]">
              <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#072D5B] dark:text-white">
                <Sparkles className="h-5 w-5 text-[#F59E0B]" />
                {t(lang, 'विस्तृत जीवन परिचय एवं राजनीतिक सफर', 'Detailed Biography & Political Journey')}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.85] text-[#334155] dark:text-[#CBD5E1]">
                {t(lang, rep.politicalBackgroundHi, rep.politicalBackgroundEn)}
              </p>

              {highlights && highlights.length > 0 && (
                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {highlights.map((h) => (
                    <div
                      key={h}
                      className="flex items-start gap-2 rounded-xl bg-[#F4F8FD] px-3.5 py-2.5 text-xs font-semibold leading-relaxed text-[#072D5B] dark:bg-[#112B4B] dark:text-[#E8F1FA]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Previous Positions Timeline */}
            {positions.length > 0 && (
              <div className="mt-7">
                <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#072D5B] dark:text-white">
                  <Award className="h-5 w-5 text-[#F59E0B]" />
                  {t(lang, 'प्रमुख एवं पूर्व पद (सत्यापित)', 'Key & Previous Positions (Verified)')}
                </h2>
                <ul className="mt-3 space-y-2.5 border-l-2 border-[#1D7EC9]/35 pl-5">
                  {positions.map((pos) => (
                    <li key={pos} className="relative text-sm font-semibold text-[#0B223D] dark:text-[#E8F1FA]">
                      <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#1D7EC9] ring-4 ring-white dark:ring-[#0D223D]" />
                      {pos}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Public Office & Contact Cards */}
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-[#F4F8FD] p-5 ring-1 ring-[#DCE7F3] dark:bg-[#061529] dark:ring-[#1D3B60]">
                <p className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#4F647C]">
                  <MapPin className="h-4 w-4 text-[#EA580C]" /> {t(lang, 'सार्वजनिक कार्यालय पता', 'Public Office Address')}
                </p>
                <p className="mt-2 text-sm font-bold leading-relaxed text-[#072D5B] dark:text-white">
                  {t(lang, rep.publicOfficeAddressHi, rep.publicOfficeAddressEn)}
                </p>
                {rep.delhiOrPatnaAddress && (
                  <p className="mt-2.5 text-xs text-[#4F647C] dark:text-[#9DB8D6]">
                    <strong className="text-[#072D5B] dark:text-white">Delhi/Patna:</strong> {rep.delhiOrPatnaAddress}
                  </p>
                )}
              </div>

              <div className="space-y-3 rounded-2xl bg-[#F4F8FD] p-5 ring-1 ring-[#DCE7F3] dark:bg-[#061529] dark:ring-[#1D3B60]">
                <p className="flex items-center gap-2.5 text-sm">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#15803D]">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                  {rep.officialPhone ? (
                    <a href={telHref(rep.officialPhone)} className="font-bold text-[#072D5B] hover:underline dark:text-white">
                      {rep.officialPhone}
                    </a>
                  ) : (
                    <span className="italic text-[#64748B]">{displayValue('', lang)}</span>
                  )}
                </p>
                <p className="flex items-center gap-2.5 text-sm">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#DBEAFE] text-[#1D4ED8]">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  {rep.officialEmail ? (
                    <a href={`mailto:${rep.officialEmail}`} className="break-all font-bold text-[#072D5B] hover:underline dark:text-white">
                      {rep.officialEmail}
                    </a>
                  ) : (
                    <span className="italic text-[#64748B]">{displayValue('', lang)}</span>
                  )}
                </p>
                <p className="flex items-center gap-2.5 text-sm">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F3E8FF] text-[#7E22CE]">
                    <Globe className="h-3.5 w-3.5" />
                  </span>
                  {rep.officialWebsite ? (
                    <a
                      href={rep.officialWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all font-bold text-[#1D7EC9] hover:underline dark:text-[#6CC0FF]"
                    >
                      {rep.officialWebsite}
                    </a>
                  ) : (
                    <span className="italic text-[#64748B]">{displayValue('', lang)}</span>
                  )}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <SourceFooter
                sourceName={rep.sourceName}
                sourceUrl={rep.sourceUrl}
                lastVerifiedDate={rep.lastVerifiedDate}
                status={rep.verificationStatus}
                lang={lang}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
