import { useState } from 'react';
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
  ClipboardList,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  FileText,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useSEO } from '../hooks/useSEO';
import { t, telHref } from '../lib/utils';
import { PageHeader } from '../components/SharedUI';
import { Reveal } from '../components/MotionPrimitives';

export function RationDealersPage() {
  const { lang, store } = useApp();
  const [query, setQuery] = useState('');
  const [subFilter, setSubFilter] = useState('all');

  useSEO({
    title: 'West Champaran Ration Dealers & ePDS Center | राशन कार्ड व डीलर केंद्र',
    description:
      'Official Bihar SMART-PDS / ePDS portal links, toll-free helplines (1800-3456-194, 1967), DSO Bettiah contact, and 18-block guide to check Fair Price Shop (FPS) dealers, FPS ID, stock & eKYC status across West Champaran.',
    path: '/ration-dealers',
  });

  const blocks = store.blocks || [];
  const q = query.trim().toLowerCase();
  const filteredBlocks = blocks.filter((b) => {
    const okSub = subFilter === 'all' || b.subdivisionSlug === subFilter;
    const okQ =
      !q ||
      b.nameEn.toLowerCase().includes(q) ||
      b.nameHi.toLowerCase().includes(q) ||
      b.pinCode.includes(q);
    return okSub && okQ;
  });

  const portals = [
    {
      titleEn: 'SMART-PDS / AePDS Bihar (Live FPS)',
      titleHi: 'स्मार्ट-पीडीएस / ई-पॉस बिहार (लाइव डीलर)',
      descEn: 'Check live Fair Price Shop (FPS) dealer list, FPS ID, active/inactive status, stock & monthly ration sales.',
      descHi: 'हर प्रखंड के राशन डीलर का नाम, FPS ID, दुकान की स्थिति, अनाज स्टॉक और मासिक वितरण देखें।',
      url: 'https://epos.bihar.gov.in/',
      badge: 'LIVE FPS',
      gradient: 'from-[#072D5B] to-[#1D7EC9]',
    },
    {
      titleEn: 'Bihar ePDS Ration Card Portal',
      titleHi: 'बिहार ePDS राशन कार्ड पोर्टल',
      descEn: 'Check RCMS ration card lists by District → Block → Panchayat → Village and linked PDS dealer.',
      descHi: 'जिला → प्रखंड → पंचायत → गाँव के अनुसार राशन कार्ड सूची और जुड़े हुए डीलर की जानकारी।',
      url: 'https://epds.bihar.gov.in/',
      badge: 'RCMS',
      gradient: 'from-[#059669] to-[#0D9488]',
    },
    {
      titleEn: 'NFSA — Locate Nearest Ration Shop',
      titleHi: 'NFSA — नजदीकी राशन दुकान खोजें',
      descEn: 'National Food Security portal to find nearby Fair Price Shops under One Nation One Ration Card.',
      descHi: 'वन नेशन वन राशन कार्ड के अंतर्गत अपने गाँव/शहर की नजदीकी राशन दुकान खोजें।',
      url: 'https://nfsa.gov.in/',
      badge: 'ONORC',
      gradient: 'from-[#EA580C] to-[#F59E0B]',
    },
    {
      titleEn: 'Bihar Lok Shikayat (PDS Complaint)',
      titleHi: 'बिहार लोक शिकायत (राशन शिकायत)',
      descEn: 'File an official online complaint for less grain, overcharging, closed shop, or dealer issues.',
      descHi: 'कम राशन मिलने, अधिक पैसा लेने या दुकान बंद रहने पर आधिकारिक ऑनलाइन शिकायत दर्ज करें।',
      url: 'https://lokshikayat.bihar.gov.in/',
      badge: 'GRIEVANCE',
      gradient: 'from-[#DC2626] to-[#E11D48]',
    },
  ];

  const steps = [
    {
      hi: 'नीचे "स्मार्ट-पीडीएस / ई-पॉस बिहार" या "बिहार ePDS पोर्टल" बटन खोलें।',
      en: 'Open "SMART-PDS / AePDS Bihar" or "Bihar ePDS Portal" using the official button above.',
    },
    {
      hi: 'मेनू में FPS Details / RCMS Report पर क्लिक करें।',
      en: 'Click on "FPS Details" or "RCMS Report" from the portal menu.',
    },
    {
      hi: 'जिला चुनें: Pashchim Champaran (पश्चिम चंपारण)।',
      en: 'Select District: Pashchim Champaran (West Champaran).',
    },
    {
      hi: 'अपना प्रखंड (जैसे Bettiah, Narkatiaganj, Bagaha-1) और फिर अपनी पंचायत / गाँव चुनें।',
      en: 'Choose your Block (e.g. Bettiah, Narkatiaganj, Bagaha-1) and then your Panchayat / Village.',
    },
    {
      hi: 'तुरंत आपको डीलर का नाम, लाइसेंस/FPS ID, आवंटित अनाज और मासिक बिक्री विवरण मिल जाएगा।',
      en: 'You will see the live dealer name, license/FPS ID, shop status, and monthly grain distribution details.',
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, 'खाद्य एवं उपभोक्ता संरक्षण विभाग · बिहार सरकार', 'Food & Consumer Protection Dept · Govt of Bihar')}
        title={t(lang, 'राशन कार्ड एवं पीडीएस डीलर केंद्र', 'Ration Dealers & ePDS Center')}
        subtitle={t(
          lang,
          'पश्चिम चंपारण के सभी 18 प्रखंडों के लिए आधिकारिक बिहार ePDS / SMART-PDS लिंक, टोल-फ्री हेल्पलाइन और गाँव-वार राशन डीलर जाँचने की आसान गाइड।',
          'Official Bihar SMART-PDS / ePDS access, toll-free helplines, DSO Bettiah contact, and 18-block guide to check real Fair Price Shop (FPS) dealers across West Champaran.'
        )}
      >
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#072D5B] to-[#1D7EC9] px-3 py-1.5 font-bold text-white shadow-sm">
            <ShoppingBasket className="h-3.5 w-3.5 text-[#FFC914]" />
            {t(lang, '~2,000–2,100 अनुमानित FPS दुकानें', '~2,000–2,100 Approx. FPS Outlets')}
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
        {/* Important Integrity Notice (IFSC & Live Data) */}
        <div className="flex items-start gap-3.5 rounded-2xl border border-[#FCD34D]/70 bg-[#FFFBEB] p-5 text-sm text-[#78350F] dark:border-[#D97706]/40 dark:bg-[#451A03]/40 dark:text-[#FDE68A]">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
          <div className="space-y-1 leading-relaxed">
            <p className="font-extrabold">
              {t(lang, 'महत्वपूर्ण सत्यापन सूचना (कोई नकली डेटा नहीं)', 'Important Data Accuracy Notice (Zero Fake Records)')}
            </p>
            <p className="text-xs sm:text-[13px]">
              {t(
                lang,
                'पश्चिम चंपारण में 2,000+ राशन डीलर (FPS) हैं जिनके लाइसेंस समय-समय पर बदलते रहते हैं। बिहार ePDS सर्वर पर ऑटोमेटेड एक्सेस प्रतिबंधित है, इसलिए हम किसी का भी अनुमानित नाम, निजी मोबाइल नंबर या गलत IFSC कोड नहीं डालते। (नोट: IFSC कोड बैंक शाखा का होता है, राशन डीलर की पहचान आधिकारिक FPS ID / लाइसेंस नंबर से होती है।)',
                'West Champaran has ~2,000–2,100 Fair Price Shops (FPS) whose licenses change dynamically. Because Bihar ePDS restricts automated scraping, we never publish guessed dealer names, private phone numbers, or fake IFSC codes. (Note: IFSC codes belong to bank branches — ration dealers are identified by their official FPS ID / License Number.)'
              )}
            </p>
          </div>
        </div>

        {/* Official Portals Grid */}
        <Reveal>
          <section>
            <h2 className="mb-4 flex items-center gap-2 text-xl font-extrabold text-[#072D5B] dark:text-white">
              <ShieldCheck className="h-5 w-5 text-[#1D7EC9]" />
              {t(lang, 'आधिकारिक बिहार राशन व ePDS पोर्टल', 'Official Bihar Ration & ePDS Portals')}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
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
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#1D7EC9] dark:text-[#6CC0FF]">
                      {t(lang, 'आधिकारिक पोर्टल खोलें', 'Open Official Portal')} <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Official Helplines & DSO Bettiah Office */}
        <Reveal>
          <section className="grid gap-4 md:grid-cols-2">
            <div className="bc-card p-6">
              <h3 className="flex items-center gap-2 text-base font-extrabold text-[#072D5B] dark:text-white">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#059669] to-[#10B981] text-white">
                  <Phone className="h-4 w-4" />
                </span>
                {t(lang, 'बिहार PDS टोल-फ्री हेल्पलाइन', 'Bihar PDS Toll-Free Helplines')}
              </h3>
              <div className="mt-4 space-y-3">
                <a
                  href={telHref('18003456194')}
                  className="flex items-center justify-between rounded-xl border border-[#DCE7F3] bg-[#F4F8FD] px-4 py-3 transition hover:border-[#059669] dark:border-[#214169] dark:bg-[#0A1C33]"
                >
                  <div>
                    <p className="font-heading text-lg font-extrabold text-[#047857] dark:text-[#6EE7B7]">1800-3456-194</p>
                    <p className="text-xs text-[#4F647C] dark:text-[#9DB8D6]">
                      {t(lang, 'खाद्य एवं उपभोक्ता संरक्षण / BSFC हेल्पलाइन', 'Food, Civil Supplies & BSFC Helpdesk')}
                    </p>
                  </div>
                  <span className="rounded-lg bg-[#059669] px-3 py-1.5 text-xs font-bold text-white">
                    {t(lang, 'कॉल करें', 'Call')}
                  </span>
                </a>
                <a
                  href={telHref('1967')}
                  className="flex items-center justify-between rounded-xl border border-[#DCE7F3] bg-[#F4F8FD] px-4 py-3 transition hover:border-[#EA580C] dark:border-[#214169] dark:bg-[#0A1C33]"
                >
                  <div>
                    <p className="font-heading text-lg font-extrabold text-[#C2410C] dark:text-[#FDBA74]">1967</p>
                    <p className="text-xs text-[#4F647C] dark:text-[#9DB8D6]">
                      {t(lang, 'राशन कार्ड एवं पीडीएस शिकायत नंबर', 'PDS & Ration Card Grievance Number')}
                    </p>
                  </div>
                  <span className="rounded-lg bg-[#EA580C] px-3 py-1.5 text-xs font-bold text-white">
                    {t(lang, 'कॉल करें', 'Call')}
                  </span>
                </a>
              </div>
            </div>

            <div className="bc-card p-6">
              <h3 className="flex items-center gap-2 text-base font-extrabold text-[#072D5B] dark:text-white">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#072D5B] to-[#1D7EC9] text-white">
                  <Building2 className="h-4 w-4" />
                </span>
                {t(lang, 'जिला आपूर्ति कार्यालय (DSO), बेतिया', 'District Supply Office (DSO), Bettiah')}
              </h3>
              <div className="mt-4 space-y-2.5 text-sm text-[#334155] dark:text-[#CBD5E1]">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EA580C]" />
                  <span>{t(lang, 'जिला आपूर्ति कार्यालय, समाहरणालय परिसर, बेतिया, पश्चिम चंपारण - 845438', 'District Supply Office, Collectorate Campus, Bettiah, West Champaran - 845438')}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-[#059669]" />
                  <a href={telHref('06254242534')} className="font-bold text-[#072D5B] hover:underline dark:text-white">
                    06254-242534
                  </a>
                  <span className="text-xs text-[#64748B]">({t(lang, 'समाहरणालय कार्यालय', 'Collectorate Office')})</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#2563EB]" />
                  <a href="mailto:dm-bettiah.bih@nic.in" className="font-bold text-[#1D7EC9] hover:underline dark:text-[#6CC0FF]">
                    dm-bettiah.bih@nic.in
                  </a>
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <a
                    href="https://westchamparan.nic.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl border border-[#DCE7F3] bg-[#F4F8FD] px-3 py-1.5 text-xs font-bold text-[#072D5B] hover:border-[#1D7EC9] dark:border-[#214169] dark:bg-[#112B4B] dark:text-[#E8F1FA]"
                  >
                    westchamparan.nic.in <ExternalLink className="h-3 w-3" />
                  </a>
                  <Link
                    to="/directory"
                    className="inline-flex items-center gap-1 rounded-xl border border-[#DCE7F3] bg-[#F4F8FD] px-3 py-1.5 text-xs font-bold text-[#072D5B] hover:border-[#1D7EC9] dark:border-[#214169] dark:bg-[#112B4B] dark:text-[#E8F1FA]"
                  >
                    {t(lang, 'बैंक व IFSC देखें', 'Banks & Directory')} <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        {/* Step-by-Step Guide */}
        <Reveal>
          <section className="bc-card p-6 sm:p-7">
            <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#072D5B] dark:text-white">
              <ClipboardList className="h-5 w-5 text-[#F59E0B]" />
              {t(lang, 'अपने गाँव के राशन डीलर का नाम, FPS ID व स्टॉक कैसे देखें?', 'How to Check Your Village Ration Dealer, FPS ID & Stock')}
            </h2>
            <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {steps.map((s, idx) => (
                <li
                  key={idx}
                  className="rounded-2xl border border-[#DCE7F3] bg-[#F8FAFC] p-4 dark:border-[#1D3B60] dark:bg-[#0A1C33]"
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#072D5B] to-[#1D7EC9] text-xs font-extrabold text-white">
                    {idx + 1}
                  </span>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                    {t(lang, s.hi, s.en)}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </Reveal>

        {/* Interactive 18-Block PDS Finder */}
        <Reveal>
          <section>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 text-xl font-extrabold text-[#072D5B] dark:text-white">
                <FileText className="h-5 w-5 text-[#059669]" />
                {t(lang, 'सभी 18 प्रखंड — PDS / राशन आपूर्ति निर्देशिका', 'All 18 Blocks — PDS Supply Lookup')}
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1D7EC9]" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t(lang, 'प्रखंड या पिन कोड...', 'Block or PIN code...')}
                    className="w-48 rounded-xl border border-[#DCE7F3] bg-white py-2 pl-9 pr-3 text-xs font-medium text-[#0B223D] focus:border-[#1D7EC9] focus:outline-none dark:border-[#214169] dark:bg-[#0D223D] dark:text-white"
                  />
                </div>
                <select
                  value={subFilter}
                  onChange={(e) => setSubFilter(e.target.value)}
                  className="rounded-xl border border-[#DCE7F3] bg-white px-3 py-2 text-xs font-semibold text-[#072D5B] dark:border-[#214169] dark:bg-[#0D223D] dark:text-[#E8F1FA]"
                >
                  <option value="all">{t(lang, 'सभी अनुमंडल (3)', 'All Subdivisions (3)')}</option>
                  <option value="bettiah-sadar">{t(lang, 'बेतिया सदर', 'Bettiah Sadar')}</option>
                  <option value="narkatiaganj">{t(lang, 'नरकटियागंज', 'Narkatiaganj')}</option>
                  <option value="bagaha">{t(lang, 'बगहा', 'Bagaha')}</option>
                </select>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredBlocks.map((b) => (
                <div key={b.id} className="bc-card flex flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#EBF4FC] px-2.5 py-0.5 text-[10.5px] font-bold text-[#072D5B] dark:bg-[#1D7EC9]/20 dark:text-[#7CC4FA]">
                        {t(lang, b.subdivisionHi, b.subdivisionEn)}
                      </span>
                      <span className="text-[11px] font-semibold text-[#64748B]">PIN {b.pinCode}</span>
                    </div>
                    <h3 className="mt-2.5 text-base font-extrabold text-[#072D5B] dark:text-white">
                      {t(lang, b.nameHi, b.nameEn)}
                    </h3>
                    <p className="mt-1 flex items-center gap-1 text-xs text-[#4F647C] dark:text-[#9DB8D6]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#059669]" />
                      {t(
                        lang,
                        `${b.panchayatsCount} ग्राम पंचायतें · ब्लॉक आपूर्ति कार्यालय (BSO)`,
                        `${b.panchayatsCount} Gram Panchayats · Block Supply Office (BSO)`
                      )}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 border-t border-[#DCE7F3]/70 pt-3 dark:border-[#1D3B60]">
                    <a
                      href="https://epos.bihar.gov.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-[#072D5B] px-3 py-2 text-[11px] font-bold text-white transition hover:bg-[#1D7EC9]"
                    >
                      {t(lang, 'लाइव FPS सूची', 'Live FPS List')} <ExternalLink className="h-3 w-3" />
                    </a>
                    <Link
                      to={`/blocks/${b.slug}`}
                      className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#DCE7F3] bg-[#F4F8FD] px-3 py-2 text-[11px] font-bold text-[#072D5B] hover:border-[#1D7EC9] dark:border-[#214169] dark:bg-[#112B4B] dark:text-[#E8F1FA]"
                    >
                      {t(lang, 'प्रखंड देखें', 'Block')} <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Source Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#DCE7F3] bg-white px-5 py-3.5 text-xs text-[#4F647C] dark:border-[#1D3B60] dark:bg-[#0D223D] dark:text-[#9DB8D6]">
          <span className="inline-flex items-center gap-1.5">
            <Info className="h-4 w-4 text-[#1D7EC9]" />
            {t(
              lang,
              'स्रोत: Food & Consumer Protection Dept (Bihar), SMART-PDS, NFSA & westchamparan.nic.in',
              'Sources: Food & Consumer Protection Dept (Bihar), SMART-PDS, NFSA & westchamparan.nic.in'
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
