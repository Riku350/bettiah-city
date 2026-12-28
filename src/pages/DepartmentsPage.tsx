import { useState } from 'react';
import { Phone, Mail, Globe, MapPin, AlertCircle, Search, Building2 } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useSEO } from '../hooks/useSEO';
import { t, telHref } from '../lib/utils';
import { PageHeader, SourceFooter, VerificationBadge, EmptyState } from '../components/SharedUI';

export function DepartmentsPage() {
  const { lang, store } = useApp();
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');

  useSEO({
    title: 'All Government Departments – West Champaran (Bettiah)',
    description: 'Complete contact directory for 35+ West Champaran government departments: DM, ADM, DDC, Lok Shikayat, RTPS, SP, Cyber Cell, GMCH, DEO, NBPDCL, PHED, VTR Forest, Nagar Nigam, Land Records, DTO, Treasury & Registry.',
    path: '/departments',
  });

  const categoryLabelsHi: Record<string, string> = {
    'District Administration': 'जिला प्रशासन',
    Police: 'पुलिस विभाग',
    Health: 'स्वास्थ्य विभाग',
    Education: 'शिक्षा विभाग',
    'Civic & Municipal': 'नगर निकाय',
    'Utilities & Infrastructure': 'बिजली, जल एवं परिवहन',
    'Revenue & Legal': 'राजस्व एवं पंजीयन',
    'Welfare & Agriculture': 'कृषि एवं कल्याण',
    'Local Bodies': 'स्थानीय निकाय',
  };

  const categories = ['all', ...Array.from(new Set(store.departments.map((d) => d.category)))];
  const q = query.trim().toLowerCase();

  const filtered = store.departments.filter((d) => {
    const okCat = category === 'all' || d.category === category;
    const okQ =
      !q ||
      d.nameEn.toLowerCase().includes(q) ||
      d.nameHi.toLowerCase().includes(q) ||
      d.headDesignationEn.toLowerCase().includes(q) ||
      d.headName.toLowerCase().includes(q) ||
      d.servicesEn.join(' ').toLowerCase().includes(q) ||
      d.officialEmail.toLowerCase().includes(q) ||
      d.contactPhone.includes(q);
    return okCat && okQ;
  });

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, `${store.departments.length} सरकारी विभाग · एकीकृत संपर्क निर्देशिका`, `${store.departments.length} Government Departments · Unified Directory`)}
        title={t(lang, 'सभी सरकारी विभाग', 'Every Government Department')}
        subtitle={t(
          lang,
          'ईमेल, फोन, टोल-फ्री, समय, वेबसाइट, मैप और ऑनलाइन शिकायत लिंक। जहाँ विभाग का अलग ईमेल प्रकाशित नहीं है वहाँ स्पष्ट टिप्पणी के साथ जिला पोर्टल ईमेल दिखाया गया है।',
          'Verified emails, phones, toll-free numbers, office hours, websites, Google Maps, and complaint links. Central Collectorate email is clearly noted wherever a dedicated email is not published.'
        )}
      />

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  category === cat
                    ? 'bg-[#072D5B] text-white'
                    : 'border border-[#DCE7F3] bg-white text-[#4F647C] hover:bg-[#F4F8FD] dark:border-[#214169] dark:bg-[#0D223D] dark:text-[#CBD5E1]'
                }`}
              >
                {cat === 'all' ? t(lang, `सभी (${store.departments.length})`, `All (${store.departments.length})`) : t(lang, categoryLabelsHi[cat] || cat, cat)}
              </button>
            ))}
          </div>

          <div className="relative lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4F647C]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(lang, 'विभाग, सेवा या ईमेल खोजें...', 'Search dept, service or email...')}
              className="w-full rounded-xl border border-[#DCE7F3] bg-white py-2 pl-9 pr-3 text-sm focus:border-[#1D7EC9] focus:outline-none dark:border-[#214169] dark:bg-[#0D223D]"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState title={t(lang, 'कोई विभाग नहीं मिला', 'No Departments Found')} description={t(lang, 'अन्य श्रेणी या कीवर्ड चुनें।', 'Try another category or keyword.')} />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {filtered.map((dept) => (
              <article key={dept.id} className="flex flex-col rounded-xl border border-[#DCE7F3] bg-white p-5 transition hover:border-[#CBD5E1] dark:border-[#1D3B60] dark:bg-[#0D223D]">
                <div className="flex items-start gap-3">
                  {dept.buildingPhotoUrl ? (
                    <img
                      src={dept.buildingPhotoUrl}
                      alt={dept.nameEn}
                      loading="lazy"
                      className="h-14 w-14 shrink-0 rounded-lg object-cover bg-[#EBF3FC]"
                    />
                  ) : (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#1D7EC9]/10 text-[#1D7EC9] dark:bg-[#1D7EC9]/20/60 dark:text-[#6CC0FF]">
                      <Building2 className="h-5 w-5" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-[#1D7EC9] dark:text-[#6CC0FF]">
                        {t(lang, dept.categoryHi, dept.category)}
                      </span>
                      <VerificationBadge status={dept.verificationStatus} lang={lang} compact />
                    </div>
                    <h2 className="mt-0.5 text-base font-bold text-[#072D5B] dark:text-white">
                      {t(lang, dept.nameHi, dept.nameEn)}
                    </h2>
                    <p className="text-xs text-[#4F647C]">
                      {t(lang, dept.headDesignationHi, dept.headDesignationEn)}
                      {dept.headName && !dept.headName.includes('Not Available') ? ` · ${dept.headName}` : ''}
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-1 text-xs text-[#4F647C] dark:text-[#4F647C]">
                  <p>{t(lang, dept.officeAddressHi, dept.officeAddressEn)}</p>
                  <p className="text-[#4F647C]">{dept.officeTiming}</p>
                  {dept.tollFreeNumber && (
                    <p><strong>{t(lang, 'टोल-फ्री', 'Toll-Free')}:</strong> <span className="font-semibold text-[#1D7EC9] dark:text-[#6CC0FF]">{dept.tollFreeNumber}</span></p>
                  )}
                  {dept.mobilePhone && (
                    <p><strong>{t(lang, 'मोबाइल', 'Mobile')}:</strong> {dept.mobilePhone}</p>
                  )}
                  {dept.emailNote && (
                    <p className="text-[11px] italic text-[#4F647C]">ℹ {dept.emailNote}</p>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(lang === 'hi' ? dept.servicesHi : dept.servicesEn).slice(0, 4).map((srv) => (
                    <span key={srv} className="rounded-md bg-[#EBF3FC] px-2 py-0.5 text-[11px] text-[#4F647C] dark:bg-[#112B4B] dark:text-[#CBD5E1]">
                      {srv}
                    </span>
                  ))}
                </div>

                {/* Required 5 Action Buttons: Call / Email / Website / Maps / Complaint */}
                <div className="mt-4 flex flex-wrap gap-2">
                  <a href={telHref(dept.tollFreeNumber || dept.contactPhone || dept.mobilePhone || '')} className="inline-flex items-center gap-1 rounded-lg bg-[#072D5B] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#041D3D]">
                    <Phone className="h-3.5 w-3.5" /> {t(lang, 'कॉल', 'Call')}
                  </a>
                  <a href={`mailto:${dept.officialEmail}`} className="inline-flex items-center gap-1 rounded-lg border border-[#DCE7F3] px-3 py-1.5 text-xs font-medium text-[#0B223D] hover:bg-[#F4F8FD] dark:border-[#214169] dark:text-[#CBD5E1]">
                    <Mail className="h-3.5 w-3.5" /> {t(lang, 'ईमेल', 'Email')}
                  </a>
                  <a href={dept.officialWebsite} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg border border-[#DCE7F3] px-3 py-1.5 text-xs font-medium text-[#0B223D] hover:bg-[#F4F8FD] dark:border-[#214169] dark:text-[#CBD5E1]">
                    <Globe className="h-3.5 w-3.5" /> {t(lang, 'वेबसाइट', 'Website')}
                  </a>
                  <a href={dept.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg border border-[#DCE7F3] px-3 py-1.5 text-xs font-medium text-[#0B223D] hover:bg-[#F4F8FD] dark:border-[#214169] dark:text-[#CBD5E1]">
                    <MapPin className="h-3.5 w-3.5" /> Maps
                  </a>
                  <a href={dept.complaintUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-3 py-1.5 text-xs font-medium text-sky-800 hover:bg-sky-100 dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-300">
                    <AlertCircle className="h-3.5 w-3.5" /> {t(lang, 'शिकायत', 'Complaint')}
                  </a>
                </div>

                <div className="mt-auto pt-1">
                  <SourceFooter sourceName={dept.sourceName} sourceUrl={dept.sourceUrl} lastVerifiedDate={dept.lastVerifiedDate} status={dept.verificationStatus} lang={lang} />
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
