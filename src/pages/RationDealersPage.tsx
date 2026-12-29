import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBasket,
  Phone,
  Mail,
  ExternalLink,
  Search,
  MapPin,
  ShieldCheck,
  Info,
  Building2,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Calculator,
  Copy,
  Check,
  Scale,
  Users,
  ChevronLeft,
  ChevronRight,
  Store,
  Lock,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useSEO } from '../hooks/useSEO';
import { t, telHref, formatNumberIN } from '../lib/utils';
import { PageHeader } from '../components/SharedUI';
import { Reveal } from '../components/MotionPrimitives';

type DealerTuple = [string, string, number, string, number | null, number | null];

interface FpsBlockSummary {
  slug: string;
  afso: string;
  nameEn: string;
  nameHi: string;
  fpsCount: number;
  totalCards: number;
}

interface FpsPayload {
  source: string;
  sourceLabel: string;
  district: string;
  districtCode: string;
  extractedAt: string;
  totalDistrictPortalCount: number;
  activeDistrictCount: number;
  inactiveDistrictCount: number;
  totalBlocksFps: number;
  privacyNote: string;
  blocks: FpsBlockSummary[];
  dealers: DealerTuple[];
}

const PAGE_SIZE = 30;

export function RationDealersPage() {
  const { lang, store } = useApp();
  const [data, setData] = useState<FpsPayload | null>(null);
  const [loadError, setLoadError] = useState<string>('');
  const [query, setQuery] = useState('');
  const [blockFilter, setBlockFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'fps' | 'cards_desc' | 'name'>('fps');
  const [page, setPage] = useState<number>(1);
  const [copiedId, setCopiedId] = useState<string>('');
  const [cardType, setCardType] = useState<'phh' | 'aay'>('phh');
  const [familyMembers, setFamilyMembers] = useState<number>(5);

  useSEO({
    title: 'West Champaran Ration Dealers Directory (2,139 Live FPS) | राशन डीलर सूची',
    description:
      'Search all 2,139 verified Fair Price Shops (Ration Dealers) across all 18 blocks of West Champaran from Bihar SMART-PDS (epos.bihar.gov.in): FPS ID, dealer name, total ration cards, GPS Google Maps pin, free ration calculator & SDO contacts.',
    path: '/ration-dealers',
  });

  useEffect(() => {
    let alive = true;
    fetch('/data/fps-dealers.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json: FpsPayload) => {
        if (alive) setData(json);
      })
      .catch((err) => {
        if (alive) setLoadError(String(err));
      });
    return () => {
      alive = false;
    };
  }, []);

  const subdivisions = store.subdivisions || [];

  const blockMap = useMemo(() => {
    const m = new Map<string, FpsBlockSummary>();
    data?.blocks.forEach((b) => m.set(b.slug, b));
    return m;
  }, [data]);

  const totalCardsAll = useMemo(
    () => (data ? data.blocks.reduce((acc, b) => acc + b.totalCards, 0) : 827040),
    [data]
  );

  const filteredDealers = useMemo(() => {
    if (!data) return [];
    const q = query.trim().toLowerCase();
    const out = data.dealers.filter((row) => {
      const [slug, fpsId, , owner] = row;
      if (blockFilter !== 'all' && slug !== blockFilter) return false;
      if (!q) return true;
      const blk = blockMap.get(slug);
      return (
        fpsId.toLowerCase().includes(q) ||
        owner.toLowerCase().includes(q) ||
        (blk ? blk.nameEn.toLowerCase().includes(q) || blk.nameHi.toLowerCase().includes(q) || blk.afso.toLowerCase().includes(q) : false)
      );
    });
    if (sortBy === 'cards_desc') {
      out.sort((a, b) => b[2] - a[2]);
    } else if (sortBy === 'name') {
      out.sort((a, b) => a[3].localeCompare(b[3]));
    } else {
      out.sort((a, b) => a[1].localeCompare(b[1]));
    }
    return out;
  }, [data, query, blockFilter, sortBy, blockMap]);

  const totalPages = Math.max(1, Math.ceil(filteredDealers.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageRows = filteredDealers.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  useEffect(() => {
    setPage(1);
  }, [query, blockFilter, sortBy]);

  const handleCopy = (id: string, text: string) => {
    try {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(''), 1600);
    } catch {
      // clipboard unavailable
    }
  };

  const selectBlockAndScroll = (slug: string) => {
    setBlockFilter(slug);
    setPage(1);
    const el = document.getElementById('fps-dealer-directory');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const monthlyKg = cardType === 'aay' ? 35 : familyMembers * 5;

  const portals = [
    {
      titleEn: 'SMART-PDS / AePDS Bihar (Live Source)',
      titleHi: 'स्मार्ट-पीडीएस / ई-पॉस बिहार (मूल स्रोत)',
      descEn: 'Verify real-time active/inactive status, stock register & monthly sales by FPS ID.',
      descHi: 'FPS ID से दुकान की लाइव स्थिति, अनाज स्टॉक और मासिक बिक्री जाँचें।',
      url: 'https://epos.bihar.gov.in/',
      badge: 'OFFICIAL SOURCE',
      gradient: 'from-[#072D5B] to-[#1D7EC9]',
    },
    {
      titleEn: 'Bihar ePDS Ration Card Portal',
      titleHi: 'बिहार ePDS राशन कार्ड पोर्टल',
      descEn: 'Check RCMS ration card lists by Panchayat / Village and family members.',
      descHi: 'पंचायत और गाँव के अनुसार राशन कार्ड सूची एवं परिवार के सदस्य देखें।',
      url: 'https://epds.bihar.gov.in/',
      badge: 'RCMS',
      gradient: 'from-[#059669] to-[#0D9488]',
    },
    {
      titleEn: 'NFSA — One Nation One Ration Card',
      titleHi: 'NFSA — वन नेशन वन राशन कार्ड',
      descEn: 'Locate nearest Fair Price Shops anywhere in India with your ration card.',
      descHi: 'पूरे भारत में कहीं भी नजदीकी राशन दुकान खोजें।',
      url: 'https://nfsa.gov.in/',
      badge: 'ONORC',
      gradient: 'from-[#EA580C] to-[#F59E0B]',
    },
    {
      titleEn: 'Bihar Lok Shikayat (PDS Complaint)',
      titleHi: 'बिहार लोक शिकायत (राशन शिकायत)',
      descEn: 'Report less grain, overcharging, closed shop, or dealer issues officially online.',
      descHi: 'कम राशन, अधिक पैसा या दुकान बंद रहने की आधिकारिक ऑनलाइन शिकायत दर्ज करें।',
      url: 'https://lokshikayat.bihar.gov.in/',
      badge: 'GRIEVANCE',
      gradient: 'from-[#DC2626] to-[#E11D48]',
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, 'आधिकारिक SMART-PDS बिहार · जिला कोड 203', 'Official SMART-PDS Bihar · District Code 203')}
        title={t(lang, 'पश्चिम चंपारण राशन डीलर सूची (2,139 FPS)', 'West Champaran Ration Dealers (2,139 FPS)')}
        subtitle={t(
          lang,
          'सभी 18 प्रखंडों के सभी 2,139 वास्तविक राशन डीलरों का नाम, 12-अंकों की FPS ID, जुड़े हुए राशन कार्ड और सटीक Google Maps लोकेशन।',
          'Search all 2,139 verified Fair Price Shops across all 18 West Champaran blocks — exact dealer name, 12-digit FPS ID, ration cards count & GPS Maps pin.'
        )}
      >
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#072D5B] to-[#1D7EC9] px-3 py-1.5 font-bold text-white shadow-sm">
            <Store className="h-3.5 w-3.5 text-[#FFC914]" />
            {data ? formatNumberIN(data.totalBlocksFps) : '2,139'} {t(lang, 'डीलर (FPS)', 'Verified FPS')}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] px-3 py-1.5 font-bold text-[#4338CA] ring-1 ring-[#A5B4FC]/60 dark:bg-[#4F46E5]/20 dark:text-[#C7D2FE]">
            <Users className="h-3.5 w-3.5" />
            {formatNumberIN(totalCardsAll)} {t(lang, 'राशन कार्ड', 'Cards Linked')}
          </span>
          <a
            href={telHref('18003456194')}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1.5 font-bold text-[#047857] ring-1 ring-[#6EE7B7]/70 hover:bg-[#DCFCE7] dark:bg-[#10B981]/20 dark:text-[#6EE7B7]"
          >
            <Phone className="h-3.5 w-3.5" /> 1800-3456-194
          </a>
          <a
            href={telHref('1967')}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF7ED] px-3 py-1.5 font-bold text-[#C2410C] ring-1 ring-[#FDBA74]/70 hover:bg-[#FFEDD5] dark:bg-[#EA580C]/20 dark:text-[#FDBA74]"
          >
            <Phone className="h-3.5 w-3.5" /> 1967
          </a>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
        {/* Verified Live District Snapshot */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {[
            { val: '2,139', subHi: '18 AFSO प्रखंड', subEn: '18 AFSO Blocks', labelHi: 'सत्यापित राशन डीलर', labelEn: 'Official FPS Dealers', grad: 'from-[#072D5B] to-[#1D7EC9]', icon: ShoppingBasket },
            { val: '8.27L+', subHi: '8,27,040 कार्ड', subEn: '8,27,040 total', labelHi: 'जुड़े राशन कार्ड', labelEn: 'Mapped Ration Cards', grad: 'from-[#059669] to-[#10B981]', icon: Users },
            { val: '989', subHi: 'जिला कुल: 2,209', subEn: 'District total: 2,209', labelHi: 'वर्तमान सक्रिय दुकानें', labelEn: 'Active FPS (Snapshot)', grad: 'from-[#2563EB] to-[#06B6D4]', icon: CheckCircle2 },
            { val: '18', subHi: '3 अनुमंडल (SDO)', subEn: '3 Subdivisions (SDO)', labelHi: 'प्रखंड कवर', labelEn: 'Blocks Covered', grad: 'from-[#EA580C] to-[#F59E0B]', icon: Building2 },
          ].map((st) => {
            const Icon = st.icon;
            return (
              <div key={st.val} className="bc-card flex flex-col items-center p-4 text-center sm:p-5">
                <span className={`mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm ${st.grad}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <p className="font-heading text-2xl font-extrabold text-[#072D5B] dark:text-white sm:text-3xl">{st.val}</p>
                <p className="mt-0.5 text-xs font-bold text-[#0B223D] dark:text-[#E8F1FA]">
                  {t(lang, st.labelHi, st.labelEn)}
                </p>
                <p className="text-[11px] text-[#64748B] dark:text-[#9DB8D6]">{t(lang, st.subHi, st.subEn)}</p>
              </div>
            );
          })}
        </section>

        {/* Privacy & IFSC Transparency Note */}
        <div className="flex items-start gap-3 rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-4 text-xs text-[#1E3A8A] dark:border-[#1D4ED8]/40 dark:bg-[#172554]/50 dark:text-[#BFDBFE]">
          <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
          <p className="leading-relaxed">
            <strong>{t(lang, 'सत्यापन व गोपनीयता सूचना:', 'Source & Privacy Note:')}</strong>{' '}
            {t(
              lang,
              'सभी 2,139 डीलर सीधे आधिकारिक बिहार SMART-PDS (epos.bihar.gov.in) से 29 दिसंबर 2026 को लिए गए हैं। निजी मोबाइल नंबर गोपनीयता के कारण जानबूझकर हटा दिए गए हैं। IFSC कोड बैंक शाखा का होता है, राशन डीलर की असली पहचान उसकी 12-अंकों की FPS ID (1203…) और GPS लोकेशन होती है।',
              'All 2,139 records are sourced directly from the official Bihar SMART-PDS portal (epos.bihar.gov.in/dfso_fps_details, synced 29 Dec 2026). Personal mobile numbers are intentionally omitted for privacy. Note: IFSC codes belong to bank branches — ration dealers are identified by their 12-digit FPS ID (1203…) and GPS shop location.'
            )}
          </p>
        </div>

        {/* 18-Block Summary Cards (Click to Filter Directory!) */}
        {data && (
          <Reveal>
            <section>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 text-xl font-extrabold text-[#072D5B] dark:text-white">
                  <Building2 className="h-5 w-5 text-[#1D7EC9]" />
                  {t(lang, 'प्रखंड-वार राशन डीलर संख्या (क्लिक करके सूची खोलें)', 'Block-Wise Dealer Count (Click Any Block)')}
                </h2>
                {blockFilter !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setBlockFilter('all')}
                    className="rounded-full bg-[#EBF4FC] px-3 py-1 text-xs font-bold text-[#072D5B] hover:bg-[#1D7EC9] hover:text-white"
                  >
                    {t(lang, 'सभी 18 प्रखंड दिखाएँ', 'Show All 18 Blocks')}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {data.blocks.map((b) => {
                  const active = blockFilter === b.slug;
                  return (
                    <button
                      key={b.slug}
                      type="button"
                      onClick={() => selectBlockAndScroll(active ? 'all' : b.slug)}
                      className={`rounded-2xl border p-3.5 text-left transition hover:-translate-y-0.5 ${
                        active
                          ? 'border-[#1D7EC9] bg-gradient-to-br from-[#072D5B] to-[#1D7EC9] text-white shadow-md'
                          : 'border-[#DCE7F3] bg-white hover:border-[#1D7EC9]/60 dark:border-[#1D3B60] dark:bg-[#0D223D]'
                      }`}
                    >
                      <p className={`truncate text-xs font-extrabold ${active ? 'text-white' : 'text-[#072D5B] dark:text-white'}`}>
                        {t(lang, b.nameHi.split(' (')[0], b.nameEn.split(' (')[0])}
                      </p>
                      <p className={`mt-1 font-heading text-xl font-extrabold ${active ? 'text-[#FFC914]' : 'text-[#1D7EC9] dark:text-[#6CC0FF]'}`}>
                        {b.fpsCount} <span className={`text-[10px] font-bold ${active ? 'text-white/80' : 'text-[#64748B]'}`}>FPS</span>
                      </p>
                      <p className={`mt-0.5 text-[10.5px] ${active ? 'text-white/80' : 'text-[#64748B] dark:text-[#9DB8D6]'}`}>
                        {formatNumberIN(b.totalCards)} {t(lang, 'कार्ड', 'cards')}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>
          </Reveal>
        )}

        {/* LIVE SEARCHABLE 2,139 DEALER DIRECTORY */}
        <section id="fps-dealer-directory" className="scroll-mt-24">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 text-xl font-extrabold text-[#072D5B] dark:text-white">
                <Store className="h-5 w-5 text-[#EA580C]" />
                {t(lang, 'सभी राशन डीलरों की लाइव सर्चेबल सूची', 'Searchable Ration Dealer Directory')}
              </h2>
              <p className="mt-0.5 text-xs text-[#4F647C] dark:text-[#9DB8D6]">
                {t(
                  lang,
                  `कुल ${formatNumberIN(filteredDealers.length)} दुकानें मिलीं · नाम, FPS ID (1203…) या प्रखंड से तुरंत खोजें।`,
                  `Showing ${formatNumberIN(filteredDealers.length)} shops · search instantly by Dealer Name, 12-digit FPS ID or Block.`
                )}
              </p>
            </div>

            {blockFilter !== 'all' && (
              <Link
                to={`/blocks/${blockFilter}`}
                className="inline-flex items-center gap-1 rounded-xl border border-[#DCE7F3] bg-white px-3 py-1.5 text-xs font-bold text-[#1D7EC9] hover:border-[#1D7EC9] dark:border-[#214169] dark:bg-[#0D223D] dark:text-[#6CC0FF]"
              >
                {t(lang, 'इस प्रखंड की पंचायत व गाँव देखें', 'View Block Panchayats & Villages')} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>

          {/* Search & Filter Toolbar */}
          <div className="mb-5 grid gap-2.5 rounded-2xl border border-[#DCE7F3] bg-white p-3.5 shadow-[0_6px_22px_-16px_rgba(7,45,91,0.22)] sm:grid-cols-12 dark:border-[#1D3B60] dark:bg-[#0D223D]">
            <div className="relative sm:col-span-6">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1D7EC9]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(
                  lang,
                  'डीलर का नाम, FPS ID (1203001...) या PACS खोजें...',
                  'Search dealer name, FPS ID (1203001...) or PACS...'
                )}
                className="w-full rounded-xl border border-[#DCE7F3] bg-[#F4F8FD] py-2.5 pl-10 pr-3 text-sm font-medium text-[#0B223D] focus:border-[#1D7EC9] focus:bg-white focus:outline-none dark:border-[#214169] dark:bg-[#112B4B] dark:text-white"
              />
            </div>

            <select
              value={blockFilter}
              onChange={(e) => setBlockFilter(e.target.value)}
              className="rounded-xl border border-[#DCE7F3] bg-[#F4F8FD] px-3 py-2.5 text-xs font-bold text-[#072D5B] focus:border-[#1D7EC9] focus:outline-none sm:col-span-3 dark:border-[#214169] dark:bg-[#112B4B] dark:text-white"
            >
              <option value="all">{t(lang, 'सभी 18 प्रखंड (2,139)', 'All 18 Blocks (2,139)')}</option>
              {data?.blocks.map((b) => (
                <option key={b.slug} value={b.slug}>
                  {t(lang, `${b.nameHi} (${b.fpsCount})`, `${b.nameEn} (${b.fpsCount})`)}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'fps' | 'cards_desc' | 'name')}
              className="rounded-xl border border-[#DCE7F3] bg-[#F4F8FD] px-3 py-2.5 text-xs font-bold text-[#072D5B] focus:border-[#1D7EC9] focus:outline-none sm:col-span-3 dark:border-[#214169] dark:bg-[#112B4B] dark:text-white"
            >
              <option value="fps">{t(lang, 'क्रम: FPS ID के अनुसार', 'Sort: FPS ID')}</option>
              <option value="cards_desc">{t(lang, 'क्रम: सर्वाधिक राशन कार्ड', 'Sort: Most Cards')}</option>
              <option value="name">{t(lang, 'क्रम: नाम (A–Z)', 'Sort: Dealer Name (A–Z)')}</option>
            </select>
          </div>

          {/* Loading / Error / Results */}
          {loadError ? (
            <div className="bc-card flex items-center gap-3 p-6 text-sm text-[#DC2626]">
              <AlertCircle className="h-5 w-5 shrink-0" />
              <span>{t(lang, 'डेटा लोड नहीं हो सका। कृपया पेज रीफ्रेश करें।', `Could not load dealer directory (${loadError}). Please refresh.`)}</span>
            </div>
          ) : !data ? (
            <div className="bc-card p-10 text-center text-sm font-semibold text-[#4F647C]">
              {t(lang, '2,139 आधिकारिक राशन डीलर लोड हो रहे हैं...', 'Loading 2,139 official Fair Price Shops...')}
            </div>
          ) : pageRows.length === 0 ? (
            <div className="bc-card p-10 text-center">
              <p className="text-base font-bold text-[#072D5B] dark:text-white">
                {t(lang, 'कोई राशन डीलर नहीं मिला', 'No matching ration dealer found')}
              </p>
              <p className="mt-1 text-xs text-[#4F647C]">
                {t(lang, 'अलग नाम या प्रखंड चुनकर फिर से खोजें।', 'Try another name, FPS ID or choose All Blocks.')}
              </p>
            </div>
          ) : (
            <>
              <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {pageRows.map((row) => {
                  const [slug, fpsId, cards, owner, lat, lon] = row;
                  const blk = blockMap.get(slug);
                  const hasGps = lat !== null && lon !== null;
                  const mapsUrl = hasGps
                    ? `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`
                    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${owner} ration shop ${blk?.nameEn || slug} West Champaran Bihar`)}`;

                  return (
                    <div
                      key={fpsId}
                      className="bc-card flex flex-col justify-between overflow-hidden transition hover:-translate-y-0.5 hover:border-[#1D7EC9]/55 hover:shadow-md"
                    >
                      <div className="h-1 w-full bg-gradient-to-r from-[#072D5B] via-[#1D7EC9] to-[#059669]" />
                      <div className="flex flex-1 flex-col p-4">
                        <div className="flex items-start justify-between gap-2">
                          <span className="inline-flex rounded-full bg-[#EBF4FC] px-2.5 py-0.5 text-[10.5px] font-bold text-[#072D5B] dark:bg-[#1D7EC9]/20 dark:text-[#7CC4FA]">
                            {blk ? t(lang, blk.nameHi.split(' (')[0], blk.nameEn.split(' (')[0]) : slug}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[10.5px] font-extrabold text-[#047857] dark:bg-[#10B981]/20 dark:text-[#6EE7B7]">
                            <Users className="h-3 w-3" /> {formatNumberIN(cards)} {t(lang, 'कार्ड', 'cards')}
                          </span>
                        </div>

                        <h3 className="mt-2.5 text-[15px] font-extrabold leading-snug text-[#072D5B] dark:text-white">
                          {owner || t(lang, 'आधिकारिक नाम उपलब्ध नहीं', 'Official Name Pending')}
                        </h3>

                        <div className="mt-2 flex items-center justify-between gap-2 rounded-xl bg-[#F4F8FD] px-3 py-1.5 text-xs dark:bg-[#081A2E]">
                          <span className="font-mono font-bold text-[#0B223D] dark:text-[#E8F1FA]">
                            FPS: {fpsId}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(fpsId, fpsId)}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1D7EC9] hover:text-[#072D5B] dark:text-[#6CC0FF]"
                            title="Copy FPS ID"
                          >
                            {copiedId === fpsId ? <Check className="h-3.5 w-3.5 text-[#059669]" /> : <Copy className="h-3.5 w-3.5" />}
                            {copiedId === fpsId ? t(lang, 'कॉपी', 'Copied') : t(lang, 'कॉपी', 'Copy')}
                          </button>
                        </div>

                        <div className="mt-auto flex items-center justify-between gap-2 pt-3 text-[11px]">
                          <span className="truncate font-mono text-[#64748B] dark:text-[#9DB8D6]">
                            {hasGps ? `${lat.toFixed(4)}, ${lon.toFixed(4)}` : t(lang, 'GPS उपलब्ध नहीं', 'GPS Pending')}
                          </span>
                          <a
                            href={mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#059669] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#047857]"
                          >
                            <MapPin className="h-3 w-3" /> {t(lang, 'मैप खोलें', 'Maps Pin')}
                          </a>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DCE7F3] bg-white px-4 py-3 text-xs dark:border-[#1D3B60] dark:bg-[#0D223D]">
                  <span className="font-semibold text-[#4F647C] dark:text-[#9DB8D6]">
                    {t(
                      lang,
                      `पेज ${safePage} / ${totalPages} (${formatNumberIN((safePage - 1) * PAGE_SIZE + 1)}–${formatNumberIN(Math.min(safePage * PAGE_SIZE, filteredDealers.length))} कुल ${formatNumberIN(filteredDealers.length)} में से)`,
                      `Page ${safePage} of ${totalPages} (showing ${(safePage - 1) * PAGE_SIZE + 1}–${Math.min(safePage * PAGE_SIZE, filteredDealers.length)} of ${formatNumberIN(filteredDealers.length)})`
                    )}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="inline-flex items-center gap-1 rounded-xl border border-[#DCE7F3] bg-[#F4F8FD] px-3 py-1.5 font-bold text-[#072D5B] transition hover:border-[#1D7EC9] disabled:opacity-40 dark:border-[#214169] dark:bg-[#112B4B] dark:text-white"
                    >
                      <ChevronLeft className="h-4 w-4" /> {t(lang, 'पिछला', 'Prev')}
                    </button>
                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      className="inline-flex items-center gap-1 rounded-xl bg-[#072D5B] px-3.5 py-1.5 font-bold text-white transition hover:bg-[#1D7EC9] disabled:opacity-40"
                    >
                      {t(lang, 'अगला', 'Next')} <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </section>

        {/* Interactive Free Ration Calculator (PMGKAY) */}
        <Reveal>
          <section className="overflow-hidden rounded-3xl border border-[#DCE7F3] bg-gradient-to-br from-[#072D5B] via-[#0B3B75] to-[#041D3D] p-6 text-white shadow-[0_16px_38px_-20px_rgba(7,45,91,0.7)] sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFC914] px-3 py-1 text-[11px] font-extrabold text-[#072D5B]">
                  <Calculator className="h-3.5 w-3.5" />
                  {t(lang, 'फ्री राशन कैलकुलेटर (PMGKAY)', 'Free Ration Calculator (PMGKAY)')}
                </span>
                <h2 className="mt-3 text-xl font-extrabold sm:text-2xl">
                  {t(lang, 'हर महीने आपको कितना मुफ्त राशन मिलना चाहिए?', 'How Much Free Ration Should You Get Every Month?')}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-white/80 sm:text-sm">
                  {t(
                    lang,
                    'NFSA / PMGKAY के तहत दिसंबर 2028 तक निःशुल्क अनाज: PHH कार्ड पर 5 किलो प्रति व्यक्ति, AAY (अंत्योदय) कार्ड पर 35 किलो प्रति परिवार।',
                    'Under Govt of India’s NFSA / PMGKAY free foodgrain program (extended through Dec 2028): 5 kg/person for PHH cards, 35 kg/family for AAY cards.'
                  )}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <div className="inline-flex rounded-xl bg-white/10 p-1">
                    <button
                      type="button"
                      onClick={() => setCardType('phh')}
                      className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                        cardType === 'phh' ? 'bg-[#FFC914] text-[#072D5B]' : 'text-white hover:bg-white/10'
                      }`}
                    >
                      {t(lang, 'PHH (पात्र गृहस्थी)', 'PHH Card')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setCardType('aay')}
                      className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                        cardType === 'aay' ? 'bg-[#FFC914] text-[#072D5B]' : 'text-white hover:bg-white/10'
                      }`}
                    >
                      {t(lang, 'AAY (अंत्योदय)', 'AAY Card')}
                    </button>
                  </div>

                  {cardType === 'phh' && (
                    <div className="flex items-center gap-2 rounded-xl bg-white/10 px-3.5 py-1.5 text-xs font-bold">
                      <span>{t(lang, 'सदस्य:', 'Members:')}</span>
                      <button
                        type="button"
                        onClick={() => setFamilyMembers((m) => Math.max(1, m - 1))}
                        className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/15 text-base hover:bg-white/25"
                        aria-label="Decrease members"
                      >
                        −
                      </button>
                      <span className="min-w-[24px] text-center text-base font-extrabold text-[#FFC914]">
                        {familyMembers}
                      </span>
                      <button
                        type="button"
                        onClick={() => setFamilyMembers((m) => Math.min(15, m + 1))}
                        className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/15 text-base hover:bg-white/25"
                        aria-label="Increase members"
                      >
                        +
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-center justify-center rounded-2xl bg-white/10 px-8 py-6 text-center ring-1 ring-white/20 backdrop-blur-sm">
                <Scale className="h-7 w-7 text-[#FFC914]" />
                <p className="mt-2 text-xs font-bold uppercase tracking-wider text-white/80">
                  {t(lang, 'मासिक पात्रता', 'Monthly Entitlement')}
                </p>
                <p className="mt-1 font-heading text-4xl font-extrabold text-[#FFC914] sm:text-5xl">
                  {monthlyKg} <span className="text-xl font-bold text-white">kg</span>
                </p>
                <span className="mt-2 rounded-full bg-[#10B981]/25 px-3 py-0.5 text-xs font-bold text-[#A7F3D0] ring-1 ring-[#34D399]/40">
                  {t(lang, '₹0 मूल्य · बिल्कुल मुफ्त', '₹0 Cost · Free Ration')}
                </span>
              </div>
            </div>
          </section>
        </Reveal>

        {/* 3 Subdivision Licensing Authority (SDO) Contact Cards */}
        <Reveal>
          <section>
            <h2 className="mb-4 flex items-center gap-2 text-xl font-extrabold text-[#072D5B] dark:text-white">
              <Building2 className="h-5 w-5 text-[#7C3AED]" />
              {t(lang, 'अनुमंडल पदाधिकारी (SDO) — PDS लाइसेंसिंग प्राधिकारी', 'Sub-Divisional Officers (SDO) — PDS Licensing Authorities')}
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {subdivisions.map((s) => (
                <div key={s.id} className="bc-card p-5">
                  <span className="inline-flex rounded-full bg-[#F5F3FF] px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#6D28D9] dark:bg-[#7C3AED]/20 dark:text-[#C4B5FD]">
                    {t(lang, `${s.blockSlugs.length} प्रखंड`, `${s.blockSlugs.length} Blocks`)}
                  </span>
                  <h3 className="mt-2.5 text-base font-extrabold text-[#072D5B] dark:text-white">
                    {t(lang, s.nameHi, s.nameEn)}
                  </h3>
                  <div className="mt-3 space-y-2 text-xs">
                    {s.sdoPhoneOffice && (
                      <a href={telHref(s.sdoPhoneOffice)} className="flex items-center gap-2 font-bold text-[#047857] hover:underline">
                        <Phone className="h-3.5 w-3.5" /> {t(lang, 'कार्यालय:', 'Office:')} {s.sdoPhoneOffice}
                      </a>
                    )}
                    {s.sdoMobile && (
                      <a href={telHref(s.sdoMobile)} className="flex items-center gap-2 font-bold text-[#072D5B] hover:underline dark:text-[#E8F1FA]">
                        <Phone className="h-3.5 w-3.5 text-[#1D7EC9]" /> {t(lang, 'मोबाइल:', 'Mobile:')} {s.sdoMobile}
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Official Portals + Helplines + DSO */}
        <Reveal>
          <section className="grid gap-4 sm:grid-cols-2">
            {portals.map((p) => (
              <a
                key={p.url}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bc-card group flex flex-col justify-between overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${p.gradient}`} />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex rounded-full bg-gradient-to-r px-2.5 py-0.5 text-[10.5px] font-extrabold tracking-wide text-white ${p.gradient}`}>
                      {p.badge}
                    </span>
                    <ExternalLink className="h-4 w-4 text-[#64748B] transition group-hover:text-[#1D7EC9]" />
                  </div>
                  <h3 className="mt-3 text-base font-extrabold text-[#072D5B] dark:text-white">
                    {t(lang, p.titleHi, p.titleEn)}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4F647C] dark:text-[#9DB8D6]">
                    {t(lang, p.descHi, p.descEn)}
                  </p>
                </div>
              </a>
            ))}
          </section>
        </Reveal>

        <Reveal>
          <section className="grid gap-4 md:grid-cols-2">
            <div className="bc-card p-6">
              <h3 className="flex items-center gap-2 text-base font-extrabold text-[#072D5B] dark:text-white">
                <ShieldCheck className="h-5 w-5 text-[#059669]" />
                {t(lang, 'बिहार PDS टोल-फ्री हेल्पलाइन', 'Bihar PDS Toll-Free Helplines')}
              </h3>
              <div className="mt-4 space-y-3">
                <a
                  href={telHref('18003456194')}
                  className="flex items-center justify-between rounded-xl border border-[#DCE7F3] bg-[#F4F8FD] px-4 py-3 hover:border-[#059669] dark:border-[#214169] dark:bg-[#0A1C33]"
                >
                  <div>
                    <p className="font-heading text-lg font-extrabold text-[#047857] dark:text-[#6EE7B7]">1800-3456-194</p>
                    <p className="text-xs text-[#4F647C] dark:text-[#9DB8D6]">{t(lang, 'BSFC / खाद्य आपूर्ति हेल्पलाइन', 'Food, Civil Supplies & BSFC Helpdesk')}</p>
                  </div>
                  <span className="rounded-lg bg-[#059669] px-3 py-1.5 text-xs font-bold text-white">{t(lang, 'कॉल', 'Call')}</span>
                </a>
                <a
                  href={telHref('1967')}
                  className="flex items-center justify-between rounded-xl border border-[#DCE7F3] bg-[#F4F8FD] px-4 py-3 hover:border-[#EA580C] dark:border-[#214169] dark:bg-[#0A1C33]"
                >
                  <div>
                    <p className="font-heading text-lg font-extrabold text-[#C2410C] dark:text-[#FDBA74]">1967</p>
                    <p className="text-xs text-[#4F647C] dark:text-[#9DB8D6]">{t(lang, 'राशन व पीडीएस शिकायत नंबर', 'PDS Grievance Number')}</p>
                  </div>
                  <span className="rounded-lg bg-[#EA580C] px-3 py-1.5 text-xs font-bold text-white">{t(lang, 'कॉल', 'Call')}</span>
                </a>
              </div>
            </div>

            <div className="bc-card p-6">
              <h3 className="flex items-center gap-2 text-base font-extrabold text-[#072D5B] dark:text-white">
                <Building2 className="h-5 w-5 text-[#1D7EC9]" />
                {t(lang, 'जिला आपूर्ति कार्यालय (DSO), बेतिया', 'District Supply Office (DSO), Bettiah')}
              </h3>
              <div className="mt-4 space-y-2.5 text-sm text-[#334155] dark:text-[#CBD5E1]">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" />
                  <span>{t(lang, 'समाहरणालय परिसर, बेतिया, पश्चिम चंपारण - 845438', 'Collectorate Campus, Bettiah, West Champaran - 845438')}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-[#059669]" />
                  <a href={telHref('06254242534')} className="font-bold text-[#072D5B] hover:underline dark:text-white">06254-242534</a>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#2563EB]" />
                  <a href="mailto:dm-bettiah.bih@nic.in" className="font-bold text-[#1D7EC9] hover:underline dark:text-[#6CC0FF]">dm-bettiah.bih@nic.in</a>
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <Link
                    to="/directory"
                    className="inline-flex items-center gap-1 rounded-xl border border-[#DCE7F3] bg-[#F4F8FD] px-3 py-1.5 text-xs font-bold text-[#072D5B] hover:border-[#1D7EC9] dark:border-[#214169] dark:bg-[#112B4B] dark:text-[#E8F1FA]"
                  >
                    {t(lang, 'बैंक व IFSC डायरेक्टरी', 'Banks & IFSC Directory')} <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        {/* Source Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#DCE7F3] bg-white px-5 py-3.5 text-xs text-[#4F647C] dark:border-[#1D3B60] dark:bg-[#0D223D] dark:text-[#9DB8D6]">
          <span className="inline-flex items-center gap-1.5">
            <Info className="h-4 w-4 text-[#1D7EC9]" />
            {t(
              lang,
              'स्रोत: SMART-PDS / AePDS Bihar (29 Dec 2026), PIB PMGKAY & westchamparan.nic.in',
              'Sources: SMART-PDS / AePDS Bihar (29 Dec 2026), PIB PMGKAY & westchamparan.nic.in'
            )}
          </span>
          <a
            href="https://epos.bihar.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-[#1D7EC9] hover:underline dark:text-[#6CC0FF]"
          >
            epos.bihar.gov.in ↗
          </a>
        </div>
      </div>
    </div>
  );
}
