import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  Phone,
  GraduationCap,
  Compass,
  ArrowLeft,
  Search,
  ExternalLink,
  Landmark,
  ShieldCheck,
  Newspaper,
  BookOpen,
  MapPin,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useSEO } from '../hooks/useSEO';
import { t, displayValue } from '../lib/utils';
import { PageHeader, SourceFooter, VerificationBadge, PhoneActionButtons, EmptyState } from '../components/SharedUI';
import { useGlobalSearchIndex } from '../components/GlobalSearchModal';
import { DistrictMap } from '../components/DistrictMap';

export function HelplinesPage() {
  const { lang, store } = useApp();
  const [cat, setCat] = useState('all');

  useSEO({
    title: 'Emergency Helpline Numbers – West Champaran (Bettiah), Bihar',
    description: 'Verified emergency helplines: 112 ERSS, 1930 Cyber Crime, 100 Police, 101 Fire, 102 Ambulance, 181 Women, 1098 Child, 1950 Voter & 06254-232534 District Control Room.',
    path: '/helplines',
  });

  const sorted = [...store.helplines].sort((a, b) => a.priority - b.priority);
  const filtered = sorted.filter((h) => cat === 'all' || h.category === cat);

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, '24x7 आपातकालीन सहायता केंद्र', '24x7 Emergency Help Center')}
        title={t(lang, 'सार्वजनिक हेल्पलाइन नंबर', 'Public Helpline Numbers')}
        subtitle={t(lang, 'केवल सत्यापित सरकारी एवं आपातकालीन हेल्पलाइन नंबर। हर नंबर के सामने Call Now, Copy, विभाग, स्रोत और सत्यापन तिथि दी गई है।', 'Verified public & emergency helpline numbers with Call Now, Copy, department, official source, and verification date.')}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap gap-2">
          {[
            ['all', t(lang, 'सभी', 'All')],
            ['emergency', t(lang, 'आपातकाल', 'Emergency')],
            ['police', t(lang, 'पुलिस', 'Police')],
            ['cyber', t(lang, 'साइबर', 'Cyber')],
            ['health', t(lang, 'स्वास्थ्य', 'Health')],
            ['women_child', t(lang, 'महिला व बाल', 'Women & Child')],
            ['disaster', t(lang, 'आपदा', 'Disaster')],
            ['election', t(lang, 'चुनाव', 'Election')],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setCat(id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold ${cat === id ? 'bg-[#D9362F] text-white' : 'border border-[#DCE7F3] bg-white text-[#0B223D] dark:border-[#214169] dark:bg-[#0D223D] dark:text-[#CBD5E1]'}`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((hl) => (
            <div key={hl.id} className="flex flex-col rounded-2xl border border-[#DCE7F3] bg-white p-5 shadow-[0_2px_10px_-6px_rgba(23,59,99,0.12)] dark:border-[#1D3B60] dark:bg-[#0D223D]">
              <div className="flex items-start justify-between gap-2">
                <p className="text-3xl font-bold tracking-tight text-[#D9362F] dark:text-[#F87171]">{hl.number}</p>
                <span className="rounded-full bg-[#EBF3FC] px-2.5 py-0.5 text-[10px] font-bold text-[#0B223D] dark:bg-[#112B4B] dark:text-[#CBD5E1]">
                  {hl.availability}
                </span>
              </div>
              <h2 className="mt-2 text-base font-bold text-[#072D5B] dark:text-white">{t(lang, hl.nameHi, hl.nameEn)}</h2>
              <p className="mt-1 text-xs leading-relaxed text-[#4F647C] dark:text-[#4F647C]">{t(lang, hl.serviceHi, hl.serviceEn)}</p>
              <p className="mt-2 text-[11px] font-semibold text-champaran-700 dark:text-[#6CC0FF]">{t(lang, hl.departmentHi, hl.departmentEn)}</p>
              <div className="mt-4">
                <PhoneActionButtons phone={hl.number} lang={lang} />
              </div>
              <div className="mt-auto pt-2">
                <SourceFooter sourceName={hl.sourceName} sourceUrl={hl.sourceUrl} lastVerifiedDate={hl.lastVerifiedDate} status={hl.verificationStatus} lang={lang} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function EducationDirectoryPage() {
  const { lang, store } = useApp();
  const [cat, setCat] = useState('all');

  useSEO({
    title: 'Education Directory – Schools, Colleges, Engineering, Polytechnic & ITI',
    description: 'Verified educational institutions in West Champaran: GMC Bettiah, GEC West Champaran, Govt Polytechnic, ITIs, MJK College, RLSY College, KV Bettiah & JNV Vrindavan.',
    path: '/education',
  });

  const all = [...store.colleges, ...store.schools];
  const filtered = all.filter((e) => cat === 'all' || e.category === cat);
  const categories = [
    { id: 'all', hi: `सभी (${all.length})`, en: `All (${all.length})` },
    { id: 'Medical College', hi: 'मेडिकल कॉलेज', en: 'Medical College' },
    { id: 'Engineering College', hi: 'इंजीनियरिंग कॉलेज', en: 'Engineering College' },
    { id: 'Polytechnic', hi: 'पॉलिटेक्निक', en: 'Polytechnic' },
    { id: 'ITI', hi: 'आईटीआई (ITI)', en: 'ITI' },
    { id: 'Government College', hi: 'सरकारी कॉलेज', en: 'Government College' },
    { id: 'Government School', hi: 'सरकारी विद्यालय', en: 'Government School' },
  ];

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, 'मेडिकल, इंजीनियरिंग, पॉलिटेक्निक, आईटीआई, कॉलेज व स्कूल', 'Medical, Engineering, Polytechnic, ITI, Colleges & Schools')}
        title={t(lang, 'शिक्षा संस्थान निर्देशिका', 'Education Directory')}
        subtitle={t(lang, 'पश्चिम चंपारण के सत्यापित प्रमुख शैक्षणिक संस्थान।', 'Verified major educational institutions across West Champaran.')}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${cat === c.id ? 'bg-[#072D5B] text-white' : 'border border-[#DCE7F3] bg-white text-[#0B223D] dark:border-[#214169] dark:bg-[#0D223D] dark:text-[#CBD5E1]'}`}
            >
              {t(lang, c.hi, c.en)}
            </button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ed) => (
            <div key={ed.id} className="flex flex-col rounded-2xl border border-[#DCE7F3] bg-white p-5 shadow-[0_2px_10px_-6px_rgba(23,59,99,0.12)] dark:border-[#1D3B60] dark:bg-[#0D223D]">
              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-purple-50 px-2.5 py-0.5 text-[10px] font-bold text-purple-800 dark:bg-purple-950 dark:text-purple-300">
                  <GraduationCap className="h-3 w-3" /> {t(lang, ed.categoryHi, ed.category)}
                </span>
                <VerificationBadge status={ed.verificationStatus} lang={lang} compact />
              </div>
              <h2 className="mt-2.5 text-base font-bold text-[#072D5B] dark:text-white">{t(lang, ed.nameHi, ed.nameEn)}</h2>
              <p className="mt-1 text-xs text-[#4F647C]">{t(lang, ed.addressHi, ed.addressEn)}</p>
              <p className="mt-2 text-xs font-semibold text-champaran-700 dark:text-[#6CC0FF]">{ed.affiliation}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {(lang === 'hi' ? ed.coursesHi : ed.coursesEn).map((crs) => (
                  <span key={crs} className="rounded-lg bg-[#EBF3FC] px-2 py-0.5 text-[10px] font-semibold text-[#0B223D] dark:bg-[#112B4B] dark:text-[#CBD5E1]">{crs}</span>
                ))}
              </div>
              {ed.website && (
                <a href={ed.website} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-champaran-700 hover:underline dark:text-[#6CC0FF]">
                  {t(lang, 'आधिकारिक वेबसाइट', 'Official Website')} <ExternalLink className="h-3 w-3" />
                </a>
              )}
              <div className="mt-auto pt-2">
                <SourceFooter sourceName={ed.sourceName} sourceUrl={ed.sourceUrl} lastVerifiedDate={ed.lastVerifiedDate} status={ed.verificationStatus} lang={lang} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BusinessDirectoryPage() {
  const { lang, store } = useApp();
  const [cat, setCat] = useState('all');

  useSEO({
    title: 'Markets, Banks, Railway Stations & Bus Stands – Bettiah',
    description: 'Transport, banks, markets, railway stations (BTH, NKE, BUG), bus stand, and commercial hubs in West Champaran.',
    path: '/directory',
  });

  const filtered = store.businesses.filter((b) => cat === 'all' || b.category === cat);

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, 'यातायात, बैंकिंग एवं प्रमुख बाजार', 'Transport, Banking & Major Markets')}
        title={t(lang, 'बाजार, बैंक एवं परिवहन निर्देशिका', 'Markets, Banks & Transport Directory')}
        subtitle={t(lang, 'बेतिया, नरकटियागंज व बगहा के रेलवे स्टेशन, बस स्टैंड, प्रमुख बाजार एवं सार्वजनिक बैंक समूह।', 'Key railway stations, bus stands, markets, and major banking hubs across West Champaran.')}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap gap-2">
          {[
            ['all', t(lang, 'सभी', 'All')],
            ['Railway Station', t(lang, 'रेलवे स्टेशन', 'Railway Station')],
            ['Bus Stand', t(lang, 'बस स्टैंड', 'Bus Stand')],
            ['Market', t(lang, 'बाजार', 'Market')],
            ['Bank', t(lang, 'बैंक', 'Bank')],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setCat(id)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium ${cat === id ? 'bg-[#072D5B] text-white' : 'border border-[#DCE7F3] bg-white text-[#0B223D] dark:border-[#214169] dark:bg-[#0D223D] dark:text-[#CBD5E1]'}`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <div key={item.id} className="flex flex-col rounded-2xl border border-[#DCE7F3] bg-white p-5 shadow-[0_2px_10px_-6px_rgba(23,59,99,0.12)] dark:border-[#1D3B60] dark:bg-[#0D223D]">
              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                  <Landmark className="h-3 w-3" /> {t(lang, item.categoryHi, item.category)}
                </span>
                <VerificationBadge status={item.verificationStatus} lang={lang} compact />
              </div>
              <h2 className="mt-2.5 text-base font-bold text-[#072D5B] dark:text-white">{t(lang, item.nameHi, item.nameEn)}</h2>
              <p className="mt-1 text-xs text-[#4F647C]">{t(lang, item.addressHi, item.addressEn)}</p>
              <p className="mt-2 text-xs leading-relaxed text-[#4F647C] dark:text-[#4F647C]">{t(lang, item.notesHi, item.notesEn)}</p>
              <div className="mt-3 flex flex-wrap gap-3 text-xs text-[#4F647C] dark:text-[#CBD5E1]">
                {item.codeOrIfsc && <span><strong>Code:</strong> {item.codeOrIfsc}</span>}
                {item.timings && <span><strong>{t(lang, 'समय', 'Hours')}:</strong> {item.timings}</span>}
                {item.phone && <a href={`tel:${item.phone}`} className="font-bold text-champaran-700 hover:underline dark:text-[#6CC0FF]"><Phone className="mr-1 inline h-3 w-3" />{item.phone}</a>}
              </div>
              <div className="mt-auto pt-2">
                <SourceFooter sourceName={item.sourceName} sourceUrl={item.sourceUrl} lastVerifiedDate={item.lastVerifiedDate} status={item.verificationStatus} lang={lang} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TourismListPage() {
  const { lang, store } = useApp();

  useSEO({
    title: 'Tourism & Historical Places – West Champaran (VTR, Lauriya, Bhitiharwa)',
    description: 'Explore Valmiki Tiger Reserve, Valmiki Nagar, Bhitiharwa Gandhi Ashram, Lauriya Nandangarh Ashoka Pillar, Bettiah Raj & Saraiya Man.',
    path: '/tourism',
  });

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, 'वन्यजीव, मौर्य इतिहास एवं चंपारण सत्याग्रह', 'Wildlife, Mauryan Heritage & Champaran Satyagraha')}
        title={t(lang, 'पर्यटन एवं ऐतिहासिक स्थल', 'Tourism & Historical Places')}
        subtitle={t(lang, 'पश्चिम चंपारण की गौरवशाली ऐतिहासिक, सांस्कृतिक और प्राकृतिक धरोहर।', 'Explore the heritage, freedom-struggle landmarks, and natural wonders of West Champaran.')}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {store.tourist_places.map((tp) => (
            <Link
              key={tp.id}
              to={`/tourism/${tp.slug}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#DCE7F3] bg-white transition hover:border-[#1D7EC9] dark:border-[#1D3B60] dark:bg-[#0D223D]"
            >
              {tp.photoUrl && (
                <div className="aspect-[16/10] overflow-hidden bg-[#EBF3FC] dark:bg-[#112B4B]">
                  <img src={tp.photoUrl} alt={tp.nameEn} loading="lazy" className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
              <span className="inline-flex w-fit items-center gap-1 rounded-full bg-[#1D7EC9]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#1D7EC9] dark:bg-[#1D7EC9]/20 dark:text-[#6CC0FF]">
                <Compass className="h-3.5 w-3.5" /> {t(lang, tp.categoryHi, tp.category)}
              </span>
              <h2 className="mt-3 text-lg font-bold text-[#072D5B] group-hover:text-[#1D7EC9] dark:text-white">
                {t(lang, tp.nameHi, tp.nameEn)}
              </h2>
              <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#4F647C] dark:text-[#4F647C]">
                {t(lang, tp.historyHi, tp.historyEn)}
              </p>
              <div className="mt-auto flex items-center justify-between pt-4 text-xs font-medium text-[#1D7EC9] dark:text-[#6CC0FF]">
                <span>{t(lang, tp.distanceFromBettiahHi, tp.distanceFromBettiahEn)}</span>
                <span>{t(lang, 'देखें →', 'Explore →')}</span>
              </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function TourismDetailPage() {
  const { slug } = useParams();
  const { lang, store } = useApp();
  const place = store.tourist_places.find((tp) => tp.slug === slug);

  useSEO({
    title: place ? `${place.nameEn} – West Champaran Tourism` : 'Tourist Place',
    description: place ? place.historyEn : 'West Champaran tourism',
    path: `/tourism/${slug || ''}`,
  });

  if (!place) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16">
        <EmptyState title={t(lang, 'स्थल नहीं मिला', 'Place Not Found')} description={t(lang, 'कृपया पर्यटन सूची से चुनें।', 'Please browse the tourism directory.')} />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, place.categoryHi, place.category)}
        title={t(lang, place.nameHi, place.nameEn)}
        subtitle={`${t(lang, place.addressHi, place.addressEn)} · ${t(lang, place.distanceFromBettiahHi, place.distanceFromBettiahEn)}`}
      >
        <div className="flex flex-wrap gap-3">
          <Link to="/tourism" className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" /> {t(lang, 'सभी पर्यटन स्थल', 'All Tourist Places')}
          </Link>
          <a href={place.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/25">
            <MapPin className="h-3.5 w-3.5" /> Google Maps →
          </a>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="overflow-hidden rounded-xl border border-[#DCE7F3] bg-white dark:border-[#1D3B60] dark:bg-[#0D223D]">
              {place.photoUrl && (
                <div className="aspect-[16/9] bg-[#EBF3FC]">
                  <img src={place.photoUrl} alt={place.nameEn} className="h-full w-full object-cover" />
                </div>
              )}
              <div className="p-6">
              <h2 className="text-lg font-bold text-[#072D5B] dark:text-white">{t(lang, 'इतिहास एवं महत्व', 'History & Significance')}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#0B223D] dark:text-[#CBD5E1]">{t(lang, place.historyHi, place.historyEn)}</p>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-amber-50 p-4 dark:bg-amber-950/30">
                  <p className="text-xs font-bold text-amber-900 dark:text-amber-300">{t(lang, 'घूमने का सर्वोत्तम समय', 'Best Time to Visit')}</p>
                  <p className="mt-1 text-sm font-semibold">{t(lang, place.bestTimeHi, place.bestTimeEn)}</p>
                </div>
                <div className="rounded-xl bg-[#15803D]/10 p-4 dark:bg-[#15803D]/15">
                  <p className="text-xs font-bold text-[#15803D] dark:text-[#6CC0FF]">{t(lang, 'यात्रा सुझाव', 'Travel Tips')}</p>
                  <p className="mt-1 text-xs leading-relaxed font-medium">{t(lang, place.travelTipsHi, place.travelTipsEn)}</p>
                </div>
              </div>

              {place.photoSourceUrl && (
                <a href={place.photoSourceUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F647C] hover:text-champaran-800 hover:underline">
                  <ExternalLink className="h-3.5 w-3.5" /> {place.photoCredit || 'View Verified Wikimedia Media'}
                </a>
              )}

              <SourceFooter sourceName={place.sourceName} sourceUrl={place.sourceUrl} lastVerifiedDate={place.lastVerifiedDate} status={place.verificationStatus} lang={lang} />
              </div>
            </div>
          </div>

          <DistrictMap height="340px" focusCoords={place.coordinates} zoom={12} />
        </div>
      </div>
    </div>
  );
}

export function SchemesAndNewsPage() {
  const { lang, store } = useApp();

  useSEO({
    title: 'Government Schemes & District News – West Champaran',
    description: 'Verified Bihar & Central government schemes (Ayushman Bharat, BSCC, KYP, PMMVY) and official district notices for West Champaran.',
    path: '/schemes',
  });

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, 'सरकारी योजनाएँ एवं जिला सूचनाएँ', 'Public Welfare & Official Notices')}
        title={t(lang, 'योजनाएँ एवं ताज़ा समाचार', 'Government Schemes & News')}
        subtitle={t(lang, 'नागरिकों के लिए प्रमुख केंद्रीय एवं बिहार राज्य योजनाएँ और आधिकारिक जिला अपडेट।', 'Major central & Bihar state welfare schemes and official district notices.')}
      />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="mb-4 flex items-center gap-2 text-xl font-bold"><BookOpen className="h-5 w-5 text-champaran-700" /> {t(lang, 'प्रमुख योजनाएँ', 'Government Schemes')}</h2>
            <div className="space-y-4">
              {store.government_schemes.map((s) => (
                <div key={s.id} className="rounded-2xl border border-[#DCE7F3] bg-white p-5 shadow-[0_2px_10px_-6px_rgba(23,59,99,0.12)] dark:border-[#1D3B60] dark:bg-[#0D223D]">
                  <span className="rounded-full bg-[#15803D]/10 px-2.5 py-0.5 text-[10px] font-bold text-champaran-800 dark:bg-[#1D7EC9]/20 dark:text-[#6CC0FF]">{s.level}</span>
                  <h3 className="mt-2 text-base font-bold">{t(lang, s.nameHi, s.nameEn)}</h3>
                  <p className="mt-1 text-xs text-[#4F647C]">{t(lang, s.departmentHi, s.departmentEn)}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#0B223D] dark:text-[#CBD5E1]"><strong>{t(lang, 'लाभ', 'Benefits')}:</strong> {t(lang, s.benefitsHi, s.benefitsEn)}</p>
                  <p className="mt-1 text-xs text-[#4F647C] dark:text-[#4F647C]"><strong>{t(lang, 'पात्रता', 'Eligibility')}:</strong> {t(lang, s.eligibilityHi, s.eligibilityEn)}</p>
                  <a href={s.applyUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-champaran-700 hover:underline dark:text-[#6CC0FF]">
                    {t(lang, 'आधिकारिक पोर्टल खोलें', 'Visit Official Portal')} <ExternalLink className="h-3 w-3" />
                  </a>
                  <SourceFooter sourceName={s.sourceName} sourceUrl={s.sourceUrl} lastVerifiedDate={s.lastVerifiedDate} status={s.verificationStatus} lang={lang} />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-4 flex items-center gap-2 text-xl font-bold"><Newspaper className="h-5 w-5 text-[#FFC914]" /> {t(lang, 'आधिकारिक सूचनाएँ एवं समाचार', 'Notices & News')}</h2>
            <div className="space-y-4">
              {store.news.map((n) => (
                <div key={n.id} className="rounded-2xl border border-[#DCE7F3] bg-white p-5 shadow-[0_2px_10px_-6px_rgba(23,59,99,0.12)] dark:border-[#1D3B60] dark:bg-[#0D223D]">
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-full bg-amber-50 px-2.5 py-0.5 font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">{n.category}</span>
                    <span className="text-[#4F647C]">{n.publishedDate}</span>
                  </div>
                  <h3 className="mt-2 text-base font-bold">{t(lang, n.nameHi, n.nameEn)}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4F647C] dark:text-[#4F647C]">{t(lang, n.summaryHi, n.summaryEn)}</p>
                  <SourceFooter sourceName={n.sourceName} sourceUrl={n.sourceUrl} lastVerifiedDate={n.lastVerifiedDate} status={n.verificationStatus} lang={lang} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SearchPage() {
  const { lang, store } = useApp();
  const [params, setParams] = useSearchParams();
  const initialQ = params.get('q') || '';
  const [query, setQuery] = useState(initialQ);
  const [typeFilter, setTypeFilter] = useState('all');
  const [blockFilter, setBlockFilter] = useState('all');
  const [ownershipFilter, setOwnershipFilter] = useState('all');
  const [boardFilter, setBoardFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [showMoreCats, setShowMoreCats] = useState(false);
  const index = useGlobalSearchIndex();

  useSEO({
    title: query ? `Search "${query}" – BETTIAH CITY` : 'Advanced Search – BETTIAH CITY',
    description: 'Search West Champaran schools, colleges, news, personalities, hospitals, blocks, villages, panchayats, police stations, and departments with multi-facet filters in Hindi and English.',
    path: '/search',
  });

  const types = useMemo(() => ['all', ...Array.from(new Set(index.map((i) => i.type)))], [index]);
  const boards = useMemo(
    () => ['all', ...Array.from(new Set(index.map((i) => i.educationBoard).filter((x): x is string => Boolean(x))))],
    [index]
  );

  const activeFilterCount = [typeFilter, blockFilter, ownershipFilter, boardFilter, dateFilter].filter(
    (v) => v !== 'all'
  ).length;

  const resetFilters = () => {
    setTypeFilter('all');
    setBlockFilter('all');
    setOwnershipFilter('all');
    setBoardFilter('all');
    setDateFilter('all');
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const nowMs = Date.now();
    return index.filter((item) => {
      if (typeFilter !== 'all' && item.type !== typeFilter) return false;
      if (blockFilter !== 'all' && item.blockSlug !== blockFilter) return false;
      if (ownershipFilter !== 'all') {
        if (!item.ownership) return false;
        if (ownershipFilter === 'Government') {
          if (item.ownership !== 'Government' && item.ownership !== 'Central Govt') return false;
        } else if (item.ownership !== ownershipFilter) return false;
      }
      if (boardFilter !== 'all' && item.educationBoard !== boardFilter) return false;
      if (dateFilter !== 'all') {
        if (!item.publishedAt) return false;
        const ageHours = (nowMs - Date.parse(item.publishedAt)) / 3600000;
        if (dateFilter === '1d' && ageHours > 24) return false;
        if (dateFilter === '7d' && ageHours > 24 * 7) return false;
        if (dateFilter === '30d' && ageHours > 24 * 30) return false;
      }
      if (!q) return true;
      return (
        item.titleEn.toLowerCase().includes(q) ||
        item.titleHi.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q)
      );
    });
  }, [index, query, typeFilter, blockFilter, ownershipFilter, boardFilter, dateFilter]);

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, 'द्विभाषी एडवांस्ड सर्च इंजन (हिंदी / English)', 'Bilingual Advanced Search Engine (Hindi / English)')}
        title={t(lang, 'संपूर्ण पश्चिम चंपारण में खोजें', 'Search Across West Champaran')}
        subtitle={t(lang, 'प्रखंड, सरकारी/निजी, शिक्षा बोर्ड और समाचार तिथि फ़िल्टर के साथ सटीक खोज।', 'Filter by block, government/private ownership, education board, and news date.')}
      >
        <div className="relative max-w-2xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#1D7EC9]" />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setParams(e.target.value ? { q: e.target.value } : {});
            }}
            placeholder={t(lang, 'बेतिया, CBSE, ITI, मनीष कश्यप, GMCH, 1930, थाना...', 'Bettiah, CBSE, ITI, GMCH, Narkatiaganj, 1930, Thana...')}
            className="w-full rounded-xl border border-[#DCE7F3] bg-white py-3.5 pl-12 pr-4 text-sm font-medium text-[#072D5B] shadow-[0_2px_10px_-6px_rgba(23,59,99,0.12)] focus:border-[#1D7EC9] focus:outline-none focus:ring-2 focus:ring-[#1D7EC9]/20"
          />
        </div>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Clean Category Bar + Collapsible Filters */}
        <div className="mb-5 flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {types.slice(0, 6).map((tp) => (
              <button
                key={tp}
                type="button"
                onClick={() => setTypeFilter(tp)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  typeFilter === tp
                    ? 'bg-[#072D5B] text-white dark:bg-[#1D7EC9]'
                    : 'border border-[#DCE7F3] bg-white text-[#0B223D] hover:border-[#1D7EC9]/50 dark:border-[#214169] dark:bg-[#0D223D] dark:text-[#CBD5E1]'
                }`}
              >
                {tp === 'all' ? t(lang, 'सभी', 'All') : tp}
              </button>
            ))}
            {types.length > 6 && (
              <button
                type="button"
                onClick={() => setShowMoreCats((p) => !p)}
                className="rounded-full border border-[#DCE7F3] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#4F647C] transition hover:border-[#1D7EC9]/50 hover:text-[#072D5B] dark:border-[#214169] dark:bg-[#0D223D] dark:text-[#9DB8D6]"
              >
                {showMoreCats ? t(lang, 'कम श्रेणियाँ ▲', 'Less ▲') : t(lang, 'अधिक श्रेणियाँ ▼', 'More Categories ▼')}
              </button>
            )}
            <button
              type="button"
              onClick={() => setFiltersOpen((p) => !p)}
              className={`ml-auto rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                filtersOpen || activeFilterCount > 0
                  ? 'border border-[#1D7EC9] bg-[#1D7EC9]/10 text-[#1D7EC9] dark:text-[#6CC0FF]'
                  : 'border border-[#DCE7F3] bg-white text-[#072D5B] hover:border-[#1D7EC9]/50 dark:border-[#214169] dark:bg-[#0D223D] dark:text-[#E8F1FA]'
              }`}
            >
              {t(lang, 'फ़िल्टर', 'Filters')}{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''} {filtersOpen ? '▲' : '▼'}
            </button>
          </div>

          {showMoreCats && types.length > 6 && (
            <div className="flex flex-wrap gap-2 rounded-2xl border border-[#DCE7F3] bg-white p-3 dark:border-[#1D3B60] dark:bg-[#0D223D]">
              {types.slice(6).map((tp) => (
                <button
                  key={tp}
                  type="button"
                  onClick={() => setTypeFilter(tp)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                    typeFilter === tp
                      ? 'bg-[#072D5B] text-white dark:bg-[#1D7EC9]'
                      : 'border border-[#DCE7F3] bg-[#F4F8FD] text-[#0B223D] hover:border-[#1D7EC9] dark:border-[#214169] dark:bg-[#112B4B] dark:text-[#CBD5E1]'
                  }`}
                >
                  {tp}
                </button>
              ))}
            </div>
          )}

          {filtersOpen && (
            <div className="rounded-2xl border border-[#DCE7F3] bg-white p-4 dark:border-[#1D3B60] dark:bg-[#0D223D]">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <label className="text-xs font-semibold text-[#4F647C]">
                  {t(lang, 'प्रखंड (Block)', 'Block')}
                  <select
                    value={blockFilter}
                    onChange={(e) => setBlockFilter(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#DCE7F3] bg-[#F4F8FD] px-3 py-2 text-xs font-medium text-[#0B223D] dark:border-[#214169] dark:bg-[#061529] dark:text-[#E8F1FA]"
                  >
                    <option value="all">{t(lang, 'सभी 18 प्रखंड', 'All 18 Blocks')}</option>
                    {store.blocks.map((b) => (
                      <option key={b.slug} value={b.slug}>{t(lang, b.nameHi, b.nameEn)}</option>
                    ))}
                  </select>
                </label>

                <label className="text-xs font-semibold text-[#4F647C]">
                  {t(lang, 'सरकारी / निजी', 'Ownership')}
                  <select
                    value={ownershipFilter}
                    onChange={(e) => setOwnershipFilter(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#DCE7F3] bg-[#F4F8FD] px-3 py-2 text-xs font-medium text-[#0B223D] dark:border-[#214169] dark:bg-[#061529] dark:text-[#E8F1FA]"
                  >
                    <option value="all">{t(lang, 'सभी प्रकार', 'All Types')}</option>
                    <option value="Government">{t(lang, 'सरकारी / केंद्रीय', 'Government / Central')}</option>
                    <option value="Private">{t(lang, 'निजी', 'Private')}</option>
                  </select>
                </label>

                <label className="text-xs font-semibold text-[#4F647C]">
                  {t(lang, 'शिक्षा बोर्ड', 'Education Board')}
                  <select
                    value={boardFilter}
                    onChange={(e) => setBoardFilter(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#DCE7F3] bg-[#F4F8FD] px-3 py-2 text-xs font-medium text-[#0B223D] dark:border-[#214169] dark:bg-[#061529] dark:text-[#E8F1FA]"
                  >
                    {boards.map((bd) => (
                      <option key={bd} value={bd}>{bd === 'all' ? t(lang, 'सभी बोर्ड', 'All Boards') : bd}</option>
                    ))}
                  </select>
                </label>

                <label className="text-xs font-semibold text-[#4F647C]">
                  {t(lang, 'समाचार तिथि', 'News Date')}
                  <select
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#DCE7F3] bg-[#F4F8FD] px-3 py-2 text-xs font-medium text-[#0B223D] dark:border-[#214169] dark:bg-[#061529] dark:text-[#E8F1FA]"
                  >
                    <option value="all">{t(lang, 'सभी समय', 'Any Time')}</option>
                    <option value="1d">{t(lang, 'पिछले 24 घंटे', 'Last 24 Hours')}</option>
                    <option value="7d">{t(lang, 'पिछले 7 दिन', 'Last 7 Days')}</option>
                    <option value="30d">{t(lang, 'पिछले 30 दिन', 'Last 30 Days')}</option>
                  </select>
                </label>
              </div>
            </div>
          )}
        </div>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-[#4F647C]">
            {t(lang, `${results.length} परिणाम मिले`, `${results.length} results found`)}
            {activeFilterCount > 0 && ` · ${t(lang, `${activeFilterCount} फ़िल्टर लागू`, `${activeFilterCount} active filter(s)`)}`}
          </p>
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-lg border border-[#DCE7F3] bg-white px-3 py-1.5 text-xs font-semibold text-[#1D7EC9] hover:bg-[#1D7EC9]/10 dark:border-[#214169] dark:bg-[#0D223D] dark:text-[#6CC0FF]"
            >
              {t(lang, 'सभी फ़िल्टर हटाएँ', 'Clear All Filters')}
            </button>
          )}
        </div>

        {results.length === 0 ? (
          <EmptyState title={t(lang, 'कोई परिणाम नहीं मिला', 'No Matching Results')} description={t(lang, 'दूसरा हिंदी या English शब्द आज़माएं या फ़िल्टर हटाएँ।', 'Try another Hindi or English keyword or clear active filters.')} />
        ) : (
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {results.map((item) => (
              <Link
                key={item.id}
                to={item.href}
                className="rounded-xl border border-[#DCE7F3] bg-white p-4 transition hover:border-[#1D7EC9] dark:border-[#1D3B60] dark:bg-[#0D223D]"
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-[#1D7EC9]/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#1D7EC9] dark:bg-[#1D7EC9]/20 dark:text-[#6CC0FF]">
                    {t(lang, item.typeHi, item.type)}
                  </span>
                  {item.ownership && (
                    <span className="rounded-full bg-[#EBF3FC] px-2 py-0.5 text-[10px] font-medium text-[#4F647C] dark:bg-[#112B4B] dark:text-[#CBD5E1]">
                      {item.ownership}
                    </span>
                  )}
                  {item.educationBoard && (
                    <span className="rounded-full bg-[#EBF3FC] px-2 py-0.5 text-[10px] font-medium text-[#4F647C] dark:bg-[#112B4B] dark:text-[#CBD5E1]">
                      {item.educationBoard}
                    </span>
                  )}
                </div>
                <h3 className="mt-2 text-sm font-bold text-[#072D5B] dark:text-white">{t(lang, item.titleHi, item.titleEn)}</h3>
                <p className="mt-1 text-xs text-[#4F647C]">{item.subtitle}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function DataSourcesPage() {
  const { lang, store } = useApp();

  useSEO({
    title: 'Official Data Sources & Verification Policy – BETTIAH CITY',
    description: 'Transparency registry listing all prioritized official government sources used by BETTIAH CITY portal.',
    path: '/sources',
  });

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, 'डेटा पारदर्शिता एवं सत्यापन नीति', 'Transparency & Verification Policy')}
        title={t(lang, 'आधिकारिक डेटा स्रोत रजिस्ट्री', 'Official Data Sources Registry')}
        subtitle={t(lang, 'BETTIAH CITY पोर्टल किसी भी काल्पनिक नाम, फोन नंबर या फोटो का उपयोग नहीं करता। हर रिकॉर्ड पर Source URL, सत्यापन स्थिति और Last Verified Date सुरक्षित है।', 'BETTIAH CITY never fabricates names, phone numbers, or photos. Every record tracks its Source URL, verification status, and Last Verified Date.')}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 rounded-2xl border border-[#15803D]/25 bg-[#15803D]/10 p-5 text-sm text-[#0B223D] dark:border-[#15803D]/40 dark:bg-[#15803D]/15 dark:text-[#E8F1FA]">
          <p className="flex items-center gap-2 font-bold"><ShieldCheck className="h-5 w-5" /> {t(lang, 'हमारा डेटा अखंडता नियम', 'Our Data Integrity Standard')}</p>
          <p className="mt-1.5 text-xs leading-relaxed">
            {t(
              lang,
              '“सत्यापित” चिह्नित रिकॉर्ड सीधे आधिकारिक सरकारी पोर्टल या जाँची गई निर्वाचन निर्देशिकाओं से लिए गए हैं। जिन रिकॉर्ड की पुष्टि लंबित है उन्हें स्पष्ट रूप से “सत्यापन लंबित” या “स्थानीय सत्यापन आवश्यक” दिखाया जाता है, ताकि नागरिकों को कोई गलत जानकारी न मिले।',
              'Records marked “Verified” come directly from official government portals or cross-checked election directories. Records awaiting confirmation are clearly labeled “Pending Verification” or “Local Verification Required” so citizens are never misled.'
            )}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {store.data_sources.map((src) => (
            <div key={src.id} className="flex flex-col rounded-2xl border border-[#DCE7F3] bg-white p-5 shadow-[0_2px_10px_-6px_rgba(23,59,99,0.12)] dark:border-[#1D3B60] dark:bg-[#0D223D]">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#EBF3FC] px-2.5 py-0.5 text-[10px] font-bold text-[#0B223D] dark:bg-[#112B4B] dark:text-[#CBD5E1]">#{src.priority} · {src.authority}</span>
                <VerificationBadge status={src.verificationStatus} lang={lang} compact />
              </div>
              <h2 className="mt-2.5 text-base font-bold text-[#072D5B] dark:text-white">{t(lang, src.nameHi, src.nameEn)}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4F647C] dark:text-[#4F647C]">{t(lang, src.coverageHi, src.coverageEn)}</p>
              <a href={src.url} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-bold text-champaran-700 hover:underline dark:text-[#6CC0FF]">
                {src.url} <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
