import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, AlertTriangle, Mail, ExternalLink, Search, Phone } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useSEO } from '../hooks/useSEO';
import { t, displayValue, telHref } from '../lib/utils';
import { PageHeader, SourceFooter, VerificationBadge, PhoneActionButtons, VerifiedPhoto } from '../components/SharedUI';

export function AdministrationPage() {
  const { lang, store } = useApp();
  const [cat, setCat] = useState('all');

  useSEO({
    title: 'District Administration & Officers – West Champaran (Bettiah)',
    description: 'Official contact directory of West Champaran District Magistrate (DM), DDC, SP Bettiah, SP Bagaha, ADM, DEO, Civil Surgeon, DTO, DPRO, and SDOs.',
    path: '/administration',
  });

  const sorted = [...store.officers].sort((a, b) => a.sortOrder - b.sortOrder);
  const filtered = sorted.filter((o) => cat === 'all' || o.category === cat);

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, 'जिला समाहरणालय, बेतिया · westchamparan.nic.in', 'District Collectorate, Bettiah · westchamparan.nic.in')}
        title={t(lang, 'जिला प्रशासन एवं अधिकारी निर्देशिका', 'District Administration & Officers')}
        subtitle={t(
          lang,
          'DM, DDC, SP, ADM, DEO, सिविल सर्जन, DTO, DPRO और SDO के सत्यापित सरकारी कार्यालय नंबर एवं ईमेल। जहाँ वर्तमान अधिकारी का नाम सार्वजनिक रूप से उपलब्ध नहीं है वहाँ अनुमान नहीं लगाया गया है।',
          'Verified office numbers and emails for DM, DDC, SP, ADM, DEO, Civil Surgeon, DTO, DPRO & SDOs. Individual officer names are never guessed when not publicly verified.'
        )}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap gap-2">
          {[
            ['all', t(lang, 'सभी अधिकारी', 'All Officers')],
            ['district', t(lang, 'जिला स्तरीय', 'District')],
            ['police', t(lang, 'पुलिस (SP)', 'Police')],
            ['subdivision', t(lang, 'अनुमंडल (SDO)', 'Subdivisions')],
            ['health', t(lang, 'स्वास्थ्य', 'Health')],
            ['education', t(lang, 'शिक्षा', 'Education')],
          ].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setCat(id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                cat === id
                  ? 'bg-champaran-800 text-white'
                  : 'border border-[#DCE7F3] bg-white text-[#0B223D] hover:bg-[#EBF3FC] dark:border-[#214169] dark:bg-[#0D223D] dark:text-[#CBD5E1]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((o) => (
            <div key={o.id} className="flex flex-col rounded-2xl border border-[#DCE7F3] bg-white p-5 shadow-[0_2px_10px_-6px_rgba(23,59,99,0.12)] dark:border-[#1D3B60] dark:bg-[#0D223D]">
              <div className="flex items-start gap-3">
                <VerifiedPhoto src={o.photoUrl} alt={o.designationEn} name={o.nameEn.includes('Not Available') ? o.designationEn : o.nameEn} lang={lang} className="h-14 w-14" rounded="rounded-xl" />
                <div className="min-w-0 flex-1">
                  <VerificationBadge status={o.verificationStatus} lang={lang} compact />
                  <h2 className="mt-1 text-sm font-bold text-champaran-800 dark:text-[#6CC0FF]">
                    {t(lang, o.designationHi, o.designationEn)}
                  </h2>
                  <p className="text-sm font-bold text-[#072D5B] dark:text-white">{t(lang, o.nameHi, o.nameEn)}</p>
                </div>
              </div>

              <div className="mt-4 space-y-1.5 text-xs text-[#4F647C] dark:text-[#4F647C]">
                <p><strong className="text-[#0B223D] dark:text-[#CBD5E1]">{t(lang, 'कार्यालय', 'Office')}:</strong> {t(lang, o.officeAddressHi, o.officeAddressEn)}</p>
                {o.officePhone && (
                  <p><strong className="text-[#0B223D] dark:text-[#CBD5E1]">{t(lang, 'लैंडलाइन', 'Landline')}:</strong> <a href={telHref(o.officePhone)} className="font-bold text-champaran-700 hover:underline dark:text-[#6CC0FF]">{o.officePhone}</a></p>
                )}
                {o.officialMobile && (
                  <p><strong className="text-[#0B223D] dark:text-[#CBD5E1]">{t(lang, 'मोबाइल (CUG)', 'Mobile (CUG)')}:</strong> <a href={telHref(o.officialMobile)} className="font-bold text-champaran-700 hover:underline dark:text-[#6CC0FF]">{o.officialMobile}</a></p>
                )}
                {o.officialEmail && (
                  <p className="flex items-center gap-1 break-all">
                    <Mail className="h-3.5 w-3.5 shrink-0" />
                    <a href={`mailto:${o.officialEmail}`} className="font-semibold hover:underline">{o.officialEmail}</a>
                  </p>
                )}
              </div>

              <div className="mt-auto pt-2">
                <SourceFooter sourceName={o.sourceName} sourceUrl={o.sourceUrl} lastVerifiedDate={o.lastVerifiedDate} status={o.verificationStatus} lang={lang} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PoliceDirectoryPage() {
  const { lang, store } = useApp();
  const [dist, setDist] = useState('all');
  const [query, setQuery] = useState('');

  useSEO({
    title: 'Police Stations Directory – Bettiah & Bagaha Police Districts',
    description: 'West Champaran police directory: SP Bettiah, SP Bagaha, Cyber Crime PS, Mahila Thana, SDPOs, and verified CUG mobile numbers from westchamparan.nic.in.',
    path: '/police',
  });

  const q = query.trim().toLowerCase();
  const filtered = store.police_stations.filter((ps) => {
    const okD = dist === 'all' || ps.policeDistrict === dist || (dist === 'Cyber' && ps.stationType === 'Cyber');
    const okQ = !q || ps.nameEn.toLowerCase().includes(q) || ps.nameHi.toLowerCase().includes(q) || ps.govtPhone.includes(q);
    return okD && okQ;
  });

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, 'दो पुलिस जिले: बेतिया और बगहा', 'Two Police Districts: Bettiah & Bagaha')}
        title={t(lang, 'पुलिस विभाग एवं थाना निर्देशिका', 'Police Stations & Officers Directory')}
        subtitle={t(lang, 'SP कार्यालय, SDPO, साइबर क्राइम थाना, महिला थाना एवं प्रमुख थानों के सत्यापित सरकारी नंबर।', 'Verified official CUG and landline contacts for SP Offices, SDPOs, Cyber Crime PS, Mahila Thana, and police stations.')}
      >
        <Link to="/police/cyber-cell" className="inline-flex items-center gap-2 rounded-xl bg-[#D9362F] px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-rose-700">
          <AlertTriangle className="h-4 w-4" /> {t(lang, 'साइबर क्राइम सेल एवं 1930 शिकायत प्रक्रिया →', 'Cyber Crime Cell & 1930 Guide →')}
        </Link>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {[
              ['all', t(lang, `सभी (${store.police_stations.length})`, `All (${store.police_stations.length})`)],
              ['Bettiah', t(lang, 'बेतिया पुलिस जिला', 'Bettiah Police Dist.')],
              ['Bagaha', t(lang, 'बगहा पुलिस जिला', 'Bagaha Police Dist.')],
              ['Cyber', t(lang, 'साइबर थाना', 'Cyber Crime')],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setDist(id)}
                className={`rounded-xl px-4 py-2 text-xs font-bold ${dist === id ? 'bg-blue-700 text-white' : 'border border-[#DCE7F3] bg-white text-[#0B223D] dark:border-[#214169] dark:bg-[#0D223D] dark:text-[#CBD5E1]'}`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="relative sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4F647C]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(lang, 'थाना या नंबर खोजें...', 'Search station or phone...')}
              className="w-full rounded-xl border border-[#DCE7F3] bg-white py-2 pl-9 pr-3 text-sm dark:border-[#214169] dark:bg-[#0D223D]"
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ps) => (
            <div key={ps.id} className="flex flex-col rounded-2xl border border-[#DCE7F3] bg-white p-5 shadow-[0_2px_10px_-6px_rgba(23,59,99,0.12)] dark:border-[#1D3B60] dark:bg-[#0D223D]">
              <div className="flex items-start justify-between gap-2">
                <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${ps.stationType === 'Cyber' ? 'bg-rose-100 text-rose-800' : 'bg-blue-50 text-blue-800 dark:bg-blue-950 dark:text-blue-300'}`}>
                  {ps.policeDistrict} · {ps.stationType}
                </span>
                <VerificationBadge status={ps.verificationStatus} lang={lang} compact />
              </div>
              <h2 className="mt-2.5 text-base font-bold text-[#072D5B] dark:text-white">{t(lang, ps.nameHi, ps.nameEn)}</h2>
              <p className="mt-1 text-xs text-[#4F647C]">{t(lang, ps.jurisdictionHi, ps.jurisdictionEn)}</p>
              <div className="mt-3 space-y-2">
                {ps.govtPhone && <PhoneActionButtons phone={ps.govtPhone} lang={lang} compact />}
                {ps.landlinePhone && <p className="text-xs text-[#4F647C] dark:text-[#4F647C]">☎ {t(lang, 'लैंडलाइन', 'Landline')}: <strong>{ps.landlinePhone}</strong></p>}
                {ps.officialEmail && <p className="break-all text-xs text-[#4F647C] dark:text-[#4F647C]">✉ {ps.officialEmail}</p>}
              </div>
              <div className="mt-auto pt-2">
                <SourceFooter sourceName={ps.sourceName} sourceUrl={ps.sourceUrl} lastVerifiedDate={ps.lastVerifiedDate} status={ps.verificationStatus} lang={lang} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CyberCellPage() {
  const { lang, store } = useApp();
  const cell = store.cyber_cells[0];

  useSEO({
    title: 'Cyber Crime Police Station Bettiah & 1930 Helpline Guide',
    description: 'Report UPI fraud, bank scam, online harassment & social media hacking in West Champaran. Dial 1930 or visit cybercrime.gov.in.',
    path: '/police/cyber-cell',
  });

  if (!cell) return null;

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, 'राष्ट्रीय साइबर अपराध रिपोर्टिंग · 1930', 'National Cyber Crime Reporting · 1930')}
        title={t(lang, cell.nameHi, cell.nameEn)}
        subtitle={t(lang, 'ऑनलाइन फ्रॉड, यूपीआई स्कैम, बैंक ठगी या सोशल मीडिया हैकिंग की स्थिति में तुरंत 1930 पर कॉल करें और साक्ष्य सुरक्षित रखें।', 'Call 1930 immediately for online fraud, UPI/bank scams, or social media hacking and preserve all evidence.')}
      >
        <div className="flex flex-wrap gap-3">
          <a href="tel:1930" className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-stone-950 hover:bg-amber-300">
            <Phone className="h-4 w-4" /> {t(lang, 'तुरंत 1930 पर कॉल करें', 'Call 1930 Immediately')}
          </a>
          <a href={cell.portalUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-5 py-3 text-sm font-bold text-white ring-1 ring-white/25 hover:bg-white/25">
            cybercrime.gov.in <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-6 dark:border-rose-900 dark:bg-rose-950/30">
            <h2 className="flex items-center gap-2 text-lg font-bold text-rose-900 dark:text-rose-200">
              <Shield className="h-5 w-5" /> {t(lang, 'साइबर थाना संपर्क विवरण', 'Direct Cyber Cell Contacts')}
            </h2>
            <div className="mt-4 space-y-3 text-sm">
              <div>
                <p className="text-xs text-[#4F647C]">{t(lang, 'राष्ट्रीय साइबर हेल्पलाइन (24x7)', 'National Cyber Helpline (24x7)')}</p>
                <div className="mt-1"><PhoneActionButtons phone={cell.helplineNumber} lang={lang} /></div>
              </div>
              <div>
                <p className="text-xs text-[#4F647C]">{t(lang, 'डीएसपी (साइबर क्राइम), बेतिया', 'Dy. S.P. (Cyber Crime), Bettiah')}</p>
                <div className="mt-1"><PhoneActionButtons phone={cell.dspPhone} lang={lang} compact /></div>
              </div>
              <p className="text-xs text-[#4F647C] dark:text-[#CBD5E1]">{t(lang, cell.addressHi, cell.addressEn)}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#DCE7F3] bg-white p-6 dark:border-[#1D3B60] dark:bg-[#0D223D]">
            <h2 className="text-lg font-bold text-[#072D5B] dark:text-white">{t(lang, 'शिकायत की श्रेणियाँ', 'Reportable Cyber Crimes')}</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {(lang === 'hi' ? cell.fraudCategoriesHi : cell.fraudCategoriesEn).map((cat) => (
                <span key={cat} className="rounded-xl bg-[#EBF3FC] px-3 py-1.5 text-xs font-bold text-[#0B223D] dark:bg-[#112B4B] dark:text-[#CBD5E1]">
                  {cat}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-[#DCE7F3] bg-white p-6 dark:border-[#1D3B60] dark:bg-[#0D223D]">
          <h2 className="text-lg font-bold text-[#072D5B] dark:text-white">
            {t(lang, 'चरण-दर-चरण शिकायत प्रक्रिया', 'Step-by-Step Complaint Process')}
          </h2>
          <ol className="mt-4 space-y-3">
            {(lang === 'hi' ? cell.complaintStepsHi : cell.complaintStepsEn).map((step, i) => (
              <li key={i} className="flex items-start gap-3 rounded-xl bg-[#F4F8FD] p-4 text-sm leading-relaxed dark:bg-[#061529]">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-champaran-800 text-xs font-bold text-white">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <SourceFooter sourceName={cell.sourceName} sourceUrl={cell.sourceUrl} lastVerifiedDate={cell.lastVerifiedDate} status={cell.verificationStatus} lang={lang} />
        </div>
      </div>
    </div>
  );
}

export const _unusedDisplay = displayValue;
