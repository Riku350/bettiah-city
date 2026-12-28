import React, { useMemo, useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  X,
  MapPin,
  Users,
  Hospital,
  Shield,
  Phone,
  GraduationCap,
  Landmark,
  Building2,
  Compass,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { t } from '../lib/utils';

export interface SearchResultItem {
  id: string;
  type: string;
  typeHi: string;
  titleEn: string;
  titleHi: string;
  subtitle: string;
  href: string;
  keywords: string;
  icon: 'block' | 'panchayat' | 'village' | 'rep' | 'officer' | 'hospital' | 'police' | 'helpline' | 'edu' | 'tourism' | 'service';
  blockSlug?: string;
  ownership?: string;
  educationBoard?: string;
  collegeType?: string;
  platforms?: ('instagram' | 'youtube' | 'facebook')[];
  publishedAt?: string;
}

export function useGlobalSearchIndex(): SearchResultItem[] {
  const { store } = useApp();
  return useMemo(() => {
    const items: SearchResultItem[] = [];

    store.blocks.forEach((b) => {
      items.push({
        id: `blk-${b.id}`,
        type: 'Block',
        typeHi: 'प्रखंड',
        titleEn: `${b.nameEn} Block`,
        titleHi: `${b.nameHi} प्रखंड`,
        subtitle: `${b.subdivisionEn} · PIN ${b.pinCode}`,
        href: `/blocks/${b.slug}`,
        keywords: `${b.nameEn} ${b.nameHi} ${b.subdivisionEn} ${b.pinCode} ${b.majorMarketEn} ${b.samplePanchayats.join(' ')}`,
        icon: 'block',
        blockSlug: b.slug,
      });
    });

    store.panchayats.forEach((p) => {
      items.push({
        id: `gp-${p.id}`,
        type: 'Panchayat',
        typeHi: 'ग्राम पंचायत',
        titleEn: p.nameEn,
        titleHi: p.nameHi,
        subtitle: `${p.blockEn} Block`,
        href: `/panchayats/${p.slug}`,
        keywords: `${p.nameEn} ${p.nameHi} ${p.blockEn} ${p.blockHi} mukhiya panchayat`,
        icon: 'panchayat',
        blockSlug: p.blockSlug,
      });
    });

    store.live_news.forEach((n) => {
      items.push({
        id: `live-news-${n.id}`,
        type: 'News',
        typeHi: 'ताज़ा खबर',
        titleEn: n.title,
        titleHi: n.title,
        subtitle: `${n.sourceName} · ${n.categoryEn}`,
        href: '/news',
        keywords: `${n.title} ${n.categoryEn} ${n.categoryHi} ${n.sourceName} news खबर`,
        icon: 'service',
        publishedAt: n.publishedAt,
      });
    });

    store.reporters.forEach((r) => {
      items.push({
        id: `reporter-${r.id}`,
        type: 'Reporter',
        typeHi: 'पत्रकार',
        titleEn: `${r.nameEn} (${r.organization})`,
        titleHi: `${r.nameHi} (${r.organization})`,
        subtitle: r.coverageArea,
        href: '/reporters',
        keywords: `${r.nameEn} ${r.nameHi} ${r.organization} reporter journalist पत्रकार`,
        icon: 'rep',
      });
    });

    store.local_spots.forEach((spot) => {
      items.push({
        id: `spot-${spot.id}`,
        type: spot.categoryEn,
        typeHi: spot.categoryHi,
        titleEn: spot.nameEn,
        titleHi: spot.nameHi,
        subtitle: spot.addressEn,
        href: '/eat-shop',
        keywords: `${spot.nameEn} ${spot.nameHi} ${spot.area} ${spot.categoryEn} food restaurant hotel mall sweet shop`,
        icon: 'service',
      });
    });

    store.hamlets.forEach((h) => {
      items.push({
        id: `ham-${h.id}`,
        type: `Hamlet (${h.type})`,
        typeHi: h.typeHi,
        titleEn: h.nameEn,
        titleHi: h.nameHi,
        subtitle: `${h.villageEn} · ${h.blockEn} · PIN ${h.pinCode}`,
        href: `/villages/${h.villageSlug}`,
        keywords: `${h.nameEn} ${h.nameHi} ${h.villageEn} ${h.panchayatEn} ${h.blockEn} ${h.type} tola basti mohalla टोला बस्ती मोहल्ला`,
        icon: 'village',
        blockSlug: h.blockSlug,
      });
    });

    store.departments.forEach((d) => {
      items.push({
        id: `dept-${d.id}`,
        type: 'Department',
        typeHi: 'सरकारी विभाग',
        titleEn: d.nameEn,
        titleHi: d.nameHi,
        subtitle: `${d.category} · ${d.contactPhone || d.tollFreeNumber || d.officialEmail}`,
        href: '/departments',
        keywords: `${d.nameEn} ${d.nameHi} ${d.category} ${d.headDesignationEn} ${d.headName} ${d.servicesEn.join(' ')} ${d.officialEmail} department विभाग`,
        icon: 'officer',
      });
    });

    store.villages.forEach((v) => {
      items.push({
        id: `vil-${v.id}`,
        type: 'Village',
        typeHi: 'गाँव',
        titleEn: v.nameEn,
        titleHi: v.nameHi,
        subtitle: `${v.panchayatEn} · ${v.blockEn} · PIN ${v.pinCode}`,
        href: `/villages/${v.slug}`,
        keywords: `${v.nameEn} ${v.nameHi} ${v.blockEn} ${v.blockHi} ${v.panchayatEn} ${v.pinCode} ${v.censusCode} ${v.lgdCode}`,
        icon: 'village',
        blockSlug: v.blockSlug,
      });
    });

    store.representatives.forEach((r) => {
      items.push({
        id: `rep-${r.id}`,
        type: r.isCurrent ? (r.house === 'Lok Sabha' ? 'MP (Current)' : 'MLA (Current)') : 'Former MLA',
        typeHi: r.isCurrent ? (r.house === 'Lok Sabha' ? 'वर्तमान सांसद' : 'वर्तमान विधायक') : 'पूर्व विधायक',
        titleEn: r.nameEn,
        titleHi: r.nameHi,
        subtitle: `${r.constituencyEn} · ${r.partyShort} · ${r.electionYear}`,
        href: `/representatives/${r.slug}`,
        keywords: `${r.nameEn} ${r.nameHi} ${r.constituencyEn} ${r.constituencyHi} ${r.partyShort} ${r.house} MP MLA सांसद विधायक`,
        icon: 'rep',
      });
    });

    store.officers.forEach((o) => {
      items.push({
        id: `off-${o.id}`,
        type: 'Officer',
        typeHi: 'अधिकारी',
        titleEn: `${o.designationEn}${o.nameEn.includes('Not Available') ? '' : ` – ${o.nameEn}`}`,
        titleHi: `${o.designationHi}${o.nameHi.includes('लंबित') ? '' : ` – ${o.nameHi}`}`,
        subtitle: `${o.officePhone || o.officialMobile || 'West Champaran'}`,
        href: '/administration',
        keywords: `${o.nameEn} ${o.nameHi} ${o.designationEn} ${o.designationHi} ${o.departmentEn} ${o.officePhone} ${o.officialMobile}`,
        icon: 'officer',
      });
    });

    store.hospitals.forEach((h) => {
      items.push({
        id: `hos-${h.id}`,
        type: h.type,
        typeHi: h.typeHi,
        titleEn: h.nameEn,
        titleHi: h.nameHi,
        subtitle: `${h.addressEn} · ${h.phone || h.emergencyPhone}`,
        href: `/hospitals/${h.slug}`,
        keywords: `${h.nameEn} ${h.nameHi} ${h.type} ${h.addressEn} GMCH MJK अस्पताल blood bank OPD`,
        icon: 'hospital',
        blockSlug: h.blockSlug,
        ownership: h.type.toLowerCase().includes('private') ? 'Private' : 'Government',
      });
    });

    store.police_stations.forEach((ps) => {
      items.push({
        id: `ps-${ps.id}`,
        type: 'Police',
        typeHi: 'पुलिस थाना',
        titleEn: ps.nameEn,
        titleHi: ps.nameHi,
        subtitle: `${ps.policeDistrict} Police District · ${ps.govtPhone || ps.landlinePhone}`,
        href: ps.stationType === 'Cyber' ? '/police/cyber-cell' : '/police',
        keywords: `${ps.nameEn} ${ps.nameHi} ${ps.policeDistrict} ${ps.jurisdictionEn} ${ps.govtPhone} thana थाना police`,
        icon: 'police',
      });
    });

    store.helplines.forEach((hl) => {
      items.push({
        id: `hl-${hl.id}`,
        type: 'Helpline',
        typeHi: 'हेल्पलाइन',
        titleEn: `${hl.number} – ${hl.nameEn}`,
        titleHi: `${hl.number} – ${hl.nameHi}`,
        subtitle: hl.serviceEn,
        href: '/helplines',
        keywords: `${hl.number} ${hl.nameEn} ${hl.nameHi} ${hl.serviceEn} ${hl.serviceHi} helpline emergency`,
        icon: 'helpline',
      });
    });

    store.personalities.forEach((p) => {
      items.push({
        id: `per-${p.id}`,
        type: 'Personality',
        typeHi: 'प्रमुख व्यक्तित्व',
        titleEn: p.nameEn,
        titleHi: p.nameHi,
        subtitle: `${p.professionEn} · Bettiah / West Champaran`,
        href: '/personalities',
        keywords: `${p.nameEn} ${p.nameHi} ${p.professionEn} ${p.category} ${p.connectionEn} famous personality`,
        icon: 'rep',
      });
    });

    (store.institutions || [...store.colleges, ...store.schools]).forEach((ed) => {
      const aff = ed.affiliation.toUpperCase();
      let board = 'Other';
      if (aff.includes('CBSE')) board = 'CBSE';
      else if (aff.includes('CISCE') || aff.includes('ICSE')) board = 'CISCE / ICSE';
      else if (aff.includes('BRABU')) board = 'BRABU';
      else if (aff.includes('NCVT') || aff.includes('SCVT')) board = 'NCVT / ITI';
      else if (aff.includes('SBTE')) board = 'SBTE';
      else if (aff.includes('BEU')) board = 'BEU';
      else if (aff.includes('AKU') || aff.includes('NMC')) board = 'AKU / NMC';
      items.push({
        id: `edu-${ed.id}`,
        type: ed.category,
        typeHi: ed.categoryHi,
        titleEn: ed.nameEn,
        titleHi: ed.nameHi,
        subtitle: `${ed.affiliation} · ${ed.addressEn}`,
        href: `/education/${ed.slug}`,
        keywords: `${ed.nameEn} ${ed.nameHi} ${ed.category} ${ed.ownership} ${ed.affiliation} ${ed.coursesEn.join(' ')} school college ITI CBSE ICSE`,
        icon: 'edu',
        blockSlug: ed.blockSlug,
        ownership: ed.ownership,
        educationBoard: board,
        collegeType: ed.category,
      });
    });

    store.businesses.forEach((bz) => {
      items.push({
        id: `bz-${bz.id}`,
        type: bz.category,
        typeHi: bz.categoryHi,
        titleEn: bz.nameEn,
        titleHi: bz.nameHi,
        subtitle: bz.addressEn,
        href: '/directory',
        keywords: `${bz.nameEn} ${bz.nameHi} ${bz.category} ${bz.codeOrIfsc} bank railway bus market`,
        icon: 'service',
      });
    });

    store.tourist_places.forEach((tp) => {
      items.push({
        id: `tp-${tp.id}`,
        type: 'Tourism',
        typeHi: 'पर्यटन स्थल',
        titleEn: tp.nameEn,
        titleHi: tp.nameHi,
        subtitle: tp.distanceFromBettiahEn,
        href: `/tourism/${tp.slug}`,
        keywords: `${tp.nameEn} ${tp.nameHi} ${tp.category} ${tp.historyEn} tourism`,
        icon: 'tourism',
      });
    });

    return items;
  }, [store]);
}

function ResultIcon({ icon }: { icon: SearchResultItem['icon'] }) {
  const cls = 'h-4 w-4';
  switch (icon) {
    case 'block': return <MapPin className={cls} />;
    case 'panchayat': return <Building2 className={cls} />;
    case 'village': return <MapPin className={cls} />;
    case 'rep': return <Users className={cls} />;
    case 'officer': return <Landmark className={cls} />;
    case 'hospital': return <Hospital className={cls} />;
    case 'police': return <Shield className={cls} />;
    case 'helpline': return <Phone className={cls} />;
    case 'edu': return <GraduationCap className={cls} />;
    case 'tourism': return <Compass className={cls} />;
    default: return <Building2 className={cls} />;
  }
}

export function GlobalSearchModal() {
  const { lang, searchOpen, setSearchOpen } = useApp();
  const [query, setQuery] = useState('');
  const index = useGlobalSearchIndex();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [searchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 10);
    return index
      .filter(
        (item) =>
          item.titleEn.toLowerCase().includes(q) ||
          item.titleHi.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q)
      )
      .slice(0, 20);
  }, [query, index]);

  if (!searchOpen) return null;

  const go = (href: string) => {
    setSearchOpen(false);
    navigate(href);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#041D3D]/60 px-4 pt-16 backdrop-blur-sm"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#DCE7F3] bg-white shadow-2xl shadow-[#072D5B]/20 animate-fade-up dark:border-[#1D3B60] dark:bg-[#0D223D]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#DCE7F3] px-4 py-3.5 dark:border-[#1D3B60]">
          <Search className="h-5 w-5 text-[#1D7EC9]" strokeWidth={2} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && query.trim()) {
                go(`/search?q=${encodeURIComponent(query.trim())}`);
              }
            }}
            placeholder={t(
              lang,
              'खोजें: खबर, स्कूल, कॉलेज, रेस्टोरेंट, गाँव, टोला, GMCH, थाना...',
              'Search: news, school, college, food, village, tola, GMCH...'
            )}
            className="w-full bg-transparent text-sm font-medium text-[#0B223D] placeholder:text-[#4F647C] focus:outline-none dark:text-white"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="rounded-xl p-1.5 text-[#4F647C] transition hover:bg-[#EBF3FC] hover:text-[#072D5B] dark:hover:bg-[#112B4B]"
            aria-label="Close search"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {!query && (
            <p className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#4F647C]">
              {t(lang, 'त्वरित सुझाव', 'Quick Suggestions')}
            </p>
          )}
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#4F647C]">
              {t(lang, `"${query}" के लिए कोई परिणाम नहीं मिला।`, `No results found for "${query}".`)}
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.href)}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-[#EBF3FC] dark:hover:bg-[#112B4B]"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#072D5B]/[0.08] text-[#072D5B] dark:bg-[#1D7EC9]/25 dark:text-[#6CC0FF]">
                  <ResultIcon icon={item.icon} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-[#0B223D] dark:text-[#E8F1FA]">
                    {t(lang, item.titleHi, item.titleEn)}
                  </p>
                  <p className="truncate text-xs text-[#4F647C] dark:text-[#9DB8D6]">{item.subtitle}</p>
                </div>
                <span className="shrink-0 rounded-full bg-[#EBF3FC] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#072D5B] dark:bg-[#112B4B] dark:text-[#A8C4E0]">
                  {t(lang, item.typeHi, item.type)}
                </span>
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#DCE7F3] bg-[#F4F8FD] px-4 py-2.5 text-xs text-[#4F647C] dark:border-[#1D3B60] dark:bg-[#061529]">
          <span>{t(lang, 'हिंदी और English दोनों में खोज उपलब्ध', 'Bilingual Hindi & English search')}</span>
          <button
            type="button"
            onClick={() => go(`/search${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`)}
            className="inline-flex items-center gap-1 font-semibold text-[#072D5B] hover:text-[#1D7EC9] dark:text-[#FFC914]"
          >
            {t(lang, 'सभी परिणाम देखें', 'Full Search Page')} <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
