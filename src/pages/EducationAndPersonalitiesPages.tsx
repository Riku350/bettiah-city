import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Globe,
  ArrowLeft,
  Search,
  Award,
  ExternalLink,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useSEO } from '../hooks/useSEO';
import { t, displayValue, telHref } from '../lib/utils';
import { PageHeader, SourceFooter, VerificationBadge, VerifiedPhoto, EmptyState } from '../components/SharedUI';

export function EducationDirectoryEnhancedPage() {
  const { lang, store } = useApp();
  const [cat, setCat] = useState('all');
  const [ownership, setOwnership] = useState('all');
  const [query, setQuery] = useState('');
  const [showMoreCats, setShowMoreCats] = useState(false);

  useSEO({
    title: 'Complete Schools & Colleges Directory – Bettiah & West Champaran',
    description: 'Verified government and private schools (CBSE, ICSE), medical, engineering, polytechnic, ITI, B.Ed, and degree colleges across Bettiah and West Champaran.',
    path: '/education',
  });

  const all = store.institutions || [...store.colleges, ...store.schools];
  const q = query.trim().toLowerCase();
  const filtered = all.filter((e) => {
    const okCat = cat === 'all' || e.category === cat;
    const okOwn = ownership === 'all' || e.ownership === ownership;
    const okQ =
      !q ||
      e.nameEn.toLowerCase().includes(q) ||
      e.nameHi.toLowerCase().includes(q) ||
      e.affiliation.toLowerCase().includes(q) ||
      e.coursesEn.join(' ').toLowerCase().includes(q) ||
      e.pinCode.includes(q);
    return okCat && okOwn && okQ;
  });

  const primaryCategories = [
    { id: 'all', hi: `सभी (${all.length})`, en: `All (${all.length})` },
    { id: 'Government School', hi: 'सरकारी स्कूल', en: 'Govt School' },
    { id: 'Private School', hi: 'निजी स्कूल', en: 'Private School' },
    { id: 'Government College', hi: 'सरकारी कॉलेज', en: 'Govt College' },
    { id: 'Engineering College', hi: 'इंजीनियरिंग', en: 'Engineering' },
  ];
  const extraCategories = [
    { id: 'Medical College', hi: 'मेडिकल', en: 'Medical' },
    { id: 'Polytechnic', hi: 'पॉलिटेक्निक', en: 'Polytechnic' },
    { id: 'ITI', hi: 'आईटीआई (ITI)', en: 'ITI' },
    { id: 'Private College', hi: 'निजी / B.Ed', en: 'Private / B.Ed' },
  ];
  const isExtraSelected = extraCategories.some((c) => c.id === cat);
  const shortBoard = (aff: string) => aff.split('(')[0]?.trim() || aff;
  const shortLoc = (addr: string) => addr.split(',')[0]?.trim() || addr;

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, 'शिक्षा निर्देशिका', 'Education Directory')}
        title={t(lang, 'स्कूल और कॉलेज', 'Schools & Colleges')}
        subtitle={t(
          lang,
          'पूरी जानकारी, संपर्क और वेबसाइट देखने के लिए किसी भी संस्थान पर क्लिक करें।',
          'Tap any institution card to open its full profile, contacts, courses, and official website.'
        )}
      />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {primaryCategories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  cat === c.id
                    ? 'bg-[#072D5B] text-white dark:bg-[#1D7EC9]'
                    : 'border border-[#DCE7F3] bg-white text-[#0B223D] hover:border-[#1D7EC9]/50 dark:border-[#214169] dark:bg-[#0D223D] dark:text-[#CBD5E1]'
                }`}
              >
                {t(lang, c.hi, c.en)}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setShowMoreCats((p) => !p)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                showMoreCats || isExtraSelected
                  ? 'border border-[#1D7EC9] bg-[#1D7EC9]/10 text-[#1D7EC9] dark:text-[#6CC0FF]'
                  : 'border border-[#DCE7F3] bg-white text-[#4F647C] hover:border-[#1D7EC9]/50 dark:border-[#214169] dark:bg-[#0D223D] dark:text-[#9DB8D6]'
              }`}
            >
              {showMoreCats ? t(lang, 'कम दिखाएँ ▲', 'Less ▲') : t(lang, 'अधिक श्रेणियाँ ▼', 'More Categories ▼')}
            </button>
          </div>

          {showMoreCats && (
            <div className="flex flex-wrap gap-2 rounded-2xl border border-[#DCE7F3] bg-white p-3 dark:border-[#1D3B60] dark:bg-[#0D223D]">
              {extraCategories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCat(c.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    cat === c.id
                      ? 'bg-[#072D5B] text-white dark:bg-[#1D7EC9]'
                      : 'border border-[#DCE7F3] bg-[#F4F8FD] text-[#0B223D] hover:border-[#1D7EC9]/50 dark:border-[#214169] dark:bg-[#112B4B] dark:text-[#CBD5E1]'
                  }`}
                >
                  {t(lang, c.hi, c.en)}
                </button>
              ))}
            </div>
          )}

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:max-w-sm">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4F647C]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(lang, 'स्कूल या कॉलेज का नाम खोजें...', 'Search school or college...')}
                className="w-full rounded-xl border border-[#DCE7F3] bg-white py-2.5 pl-10 pr-3 text-sm text-[#0B223D] focus:border-[#1D7EC9] focus:outline-none dark:border-[#214169] dark:bg-[#0D223D] dark:text-white"
              />
            </div>
            <select
              value={ownership}
              onChange={(e) => setOwnership(e.target.value)}
              className="rounded-xl border border-[#DCE7F3] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0B223D] dark:border-[#214169] dark:bg-[#0D223D] dark:text-white"
            >
              <option value="all">{t(lang, 'सरकारी एवं निजी (सभी)', 'All Ownership')}</option>
              <option value="Government">{t(lang, 'सरकारी', 'Government')}</option>
              <option value="Central Govt">{t(lang, 'केंद्र सरकार', 'Central Govt')}</option>
              <option value="Private">{t(lang, 'निजी', 'Private')}</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState title={t(lang, 'कोई संस्थान नहीं मिला', 'No Institutions Found')} description={t(lang, 'फ़िल्टर बदलकर पुनः प्रयास करें।', 'Try another filter or keyword.')} />
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((ed) => {
              const isGovt = ed.ownership !== 'Private';
              return (
                <Link key={ed.id} to={`/education/${ed.slug}`} className="bc-card group flex flex-col overflow-hidden">
                  {ed.photoUrl ? (
                    <div className="aspect-[16/10] overflow-hidden bg-[#E5EEF8] dark:bg-[#112B4B]">
                      <img
                        src={ed.photoUrl}
                        alt={ed.nameEn}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[16/10] items-center justify-center bg-[#EBF3FC] text-[#072D5B]/35 dark:bg-[#112B4B] dark:text-[#6CC0FF]/35">
                      <GraduationCap className="h-11 w-11" strokeWidth={1.5} />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          isGovt
                            ? 'bg-[#072D5B]/10 text-[#072D5B] dark:bg-[#1D7EC9]/20 dark:text-[#6CC0FF]'
                            : 'bg-[#FFC914]/15 text-[#8A6300] dark:text-[#FFD954]'
                        }`}
                      >
                        {isGovt ? t(lang, 'सरकारी', 'Government') : t(lang, 'निजी', 'Private')}
                      </span>
                      <VerificationBadge status={ed.verificationStatus} lang={lang} compact />
                    </div>
                    <h2 className="mt-2.5 line-clamp-2 text-base font-bold leading-snug text-[#0B223D] transition group-hover:text-[#1D7EC9] dark:text-white">
                      {t(lang, ed.nameHi, ed.nameEn)}
                    </h2>
                    <p className="mt-1.5 flex items-center gap-1.5 text-sm text-[#4F647C]">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1D7EC9]" />
                      <span className="truncate">{shortLoc(t(lang, ed.addressHi, ed.addressEn))}</span>
                    </p>
                    <p className="mt-1 truncate text-xs text-[#4F647C] dark:text-[#9DB8D6]">
                      {shortBoard(ed.affiliation)}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-[#1D7EC9] dark:text-[#6CC0FF]">
                      {t(lang, 'विवरण देखें', 'View Details')} <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export function EducationDetailPage() {
  const { slug } = useParams();
  const { lang, store } = useApp();
  const all = store.institutions || [...store.colleges, ...store.schools];
  const ed = all.find((x) => x.slug === slug);

  useSEO({
    title: ed ? `${ed.nameEn} – West Champaran Education` : 'Institution Profile',
    description: ed ? `${ed.nameEn} (${ed.affiliation}). Address, courses, website, and official verification links.` : 'Institution profile',
    path: `/education/${slug || ''}`,
  });

  if (!ed) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16">
        <EmptyState title={t(lang, 'संस्थान नहीं मिला', 'Institution Not Found')} description={t(lang, 'कृपया शिक्षा निर्देशिका से चुनें।', 'Please browse the education directory.')} />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow={`${t(lang, ed.categoryHi, ed.category)} · ${ed.ownership}`}
        title={t(lang, ed.nameHi, ed.nameEn)}
        subtitle={`${t(lang, ed.addressHi, ed.addressEn)} · ${ed.affiliation}`}
      >
        <Link to="/education" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D7EC9] hover:underline dark:text-[#6CC0FF]">
          <ArrowLeft className="h-3.5 w-3.5" /> {t(lang, 'सभी स्कूल व कॉलेज', 'Back to Education Directory')}
        </Link>
      </PageHeader>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-[#DCE7F3] bg-white dark:border-[#1D3B60] dark:bg-[#0D223D]">
          {ed.photoUrl && (
            <div className="aspect-[16/9] max-h-[420px] w-full bg-[#E5EEF8]">
              <img src={ed.photoUrl} alt={ed.nameEn} className="h-full w-full object-cover" />
            </div>
          )}
          <div className="p-6 sm:p-8">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                [t(lang, 'बोर्ड / संबद्धता', 'Board / Affiliation'), ed.affiliation],
                [t(lang, 'प्रकार', 'Ownership'), ed.ownership],
                [t(lang, 'पिन कोड', 'PIN Code'), ed.pinCode],
                [t(lang, 'स्थापना वर्ष', 'Established'), displayValue(ed.establishedYear, lang)],
                [t(lang, 'UDISE+ / AISHE कोड', 'UDISE+ / AISHE Code'), displayValue(ed.udiseOrAisheCode, lang)],
                [t(lang, 'शुल्क विवरण', 'Fee Details'), t(lang, 'आधिकारिक वेबसाइट से पुष्टि करें', 'Check official website')],
              ].map(([label, val]) => (
                <div key={label} className="rounded-xl bg-[#F4F8FD] p-3.5 dark:bg-[#112B4B]">
                  <p className="text-[11px] font-medium text-[#4F647C]">{label}</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#072D5B] dark:text-white">{val}</p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <h2 className="text-sm font-bold text-[#072D5B] dark:text-white">{t(lang, 'उपलब्ध पाठ्यक्रम / कक्षाएँ', 'Available Courses / Classes')}</h2>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {(lang === 'hi' ? ed.coursesHi : ed.coursesEn).map((crs) => (
                  <span key={crs} className="rounded-full bg-[#1D7EC9]/10 px-3.5 py-1 text-xs font-semibold text-[#1D7EC9] dark:bg-[#1D7EC9]/20 dark:text-[#6CC0FF]">
                    {crs}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5 text-xs">
              {ed.phone && (
                <a href={telHref(ed.phone)} className="bc-btn-primary inline-flex items-center gap-1.5 px-4 py-2">
                  <Phone className="h-3.5 w-3.5" /> {ed.phone}
                </a>
              )}
              {ed.email && (
                <a href={`mailto:${ed.email}`} className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE7F3] px-4 py-2 font-semibold text-[#072D5B] hover:bg-[#F4F8FD] dark:border-[#214169] dark:text-[#E8F1FA]">
                  <Mail className="h-3.5 w-3.5 text-[#1D7EC9]" /> {ed.email}
                </a>
              )}
              {ed.website && (
                <a href={ed.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE7F3] px-4 py-2 font-semibold text-[#072D5B] hover:bg-[#F4F8FD] dark:border-[#214169] dark:text-[#E8F1FA]">
                  <Globe className="h-3.5 w-3.5 text-[#1D7EC9]" /> {t(lang, 'आधिकारिक वेबसाइट', 'Official Website')}
                </a>
              )}
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${ed.nameEn} Bettiah West Champaran`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE7F3] px-4 py-2 font-semibold text-[#072D5B] hover:bg-[#F4F8FD] dark:border-[#214169] dark:text-[#E8F1FA]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#FFC914]" /> Google Maps
              </a>
            </div>

            <SourceFooter sourceName={ed.sourceName} sourceUrl={ed.sourceUrl} lastVerifiedDate={ed.lastVerifiedDate} status={ed.verificationStatus} lang={lang} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function PersonalitiesPage() {
  const { lang, store } = useApp();
  const [cat, setCat] = useState('all');

  useSEO({
    title: 'Famous Personalities of Bettiah & West Champaran',
    description: 'Verified notable personalities genuinely connected to Bettiah and West Champaran.',
    path: '/personalities',
  });

  const filtered = store.personalities.filter((p) => cat === 'all' || p.category === cat);

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, 'इतिहास, कला, सिनेमा एवं जनसेवा', 'History, Cinema, Heritage & Public Life')}
        title={t(lang, 'बेतिया व पश्चिम चंपारण की प्रमुख हस्तियाँ', 'Famous Personalities of Bettiah')}
        subtitle={t(lang, 'केवल वे व्यक्तित्व जिनका बेतिया / पश्चिम चंपारण से प्रामाणिक संबंध है।', 'Only individuals with a verified, documented connection to Bettiah or West Champaran.')}
      />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap gap-2">
          {[
            ['all', t(lang, `सभी (${store.personalities.length})`, `All (${store.personalities.length})`)],
            ['Actor & Cinema', t(lang, 'सिनेमा व कला', 'Cinema & Arts')],
            ['History & Freedom', t(lang, 'स्वतंत्रता संग्राम', 'Freedom Struggle')],
            ['Heritage & Royalty', t(lang, 'विरासत', 'Heritage')],
            ['Politics', t(lang, 'राजनीति', 'Politics')],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setCat(id)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                cat === id
                  ? 'bg-[#072D5B] text-white dark:bg-[#1D7EC9]'
                  : 'border border-[#DCE7F3] bg-white text-[#4F647C] hover:border-[#1D7EC9]/40 dark:border-[#214169] dark:bg-[#0D223D] dark:text-[#9DB8D6]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((p) => (
            <article key={p.id} className="bc-card flex flex-col p-5">
              <div className="flex items-start gap-4">
                <VerifiedPhoto src={p.photoUrl} alt={p.nameEn} name={p.nameEn} lang={lang} className="h-20 w-20" rounded="rounded-2xl" />
                <div className="min-w-0 flex-1">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-[#1D7EC9] dark:text-[#6CC0FF]">
                    {t(lang, p.categoryHi, p.category)}
                  </span>
                  <h2 className="mt-0.5 text-lg font-bold text-[#072D5B] dark:text-white">{t(lang, p.nameHi, p.nameEn)}</h2>
                  <p className="text-xs text-[#4F647C]">{t(lang, p.professionHi, p.professionEn)}</p>
                </div>
              </div>
              <p className="mt-3 text-xs font-semibold text-[#072D5B] dark:text-[#CBD5E1]">
                <MapPin className="mr-1 inline h-3.5 w-3.5 text-[#FFC914]" /> {t(lang, p.connectionHi, p.connectionEn)}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4F647C] dark:text-[#9DB8D6]">{t(lang, p.bioHi, p.bioEn)}</p>
              <p className="mt-2 text-xs text-[#0B223D] dark:text-[#E8F1FA]">
                <Award className="mr-1 inline h-3.5 w-3.5 text-[#1D7EC9]" /> {t(lang, p.achievementsHi, p.achievementsEn)}
              </p>
              <div className="mt-auto flex items-center justify-between border-t border-[#DCE7F3] pt-3 text-xs text-[#4F647C] dark:border-[#1D3B60]">
                <span>{t(lang, 'सत्यापित', 'Verified')}: {p.lastVerifiedDate}</span>
                <a href={p.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-[#1D7EC9] hover:underline dark:text-[#6CC0FF]">
                  {p.sourceName} <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
