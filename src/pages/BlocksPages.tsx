import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MapPin, ArrowLeft, Hospital, Shield, TrainFront, Store, Building2, Search } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useSEO } from '../hooks/useSEO';
import { t, displayValue } from '../lib/utils';
import { PageHeader, SourceFooter, VerificationBadge, EmptyState } from '../components/SharedUI';
import { DistrictMap } from '../components/DistrictMap';

export function BlocksListPage() {
  const { lang, store } = useApp();
  const [subFilter, setSubFilter] = useState('all');
  const [query, setQuery] = useState('');

  useSEO({
    title: 'All 18 Blocks of West Champaran | सभी 18 प्रखंड',
    description: 'Complete list of all 18 development blocks in West Champaran (Bettiah), Bihar across 3 subdivisions with panchayat & village counts, PIN codes, hospitals, and police stations.',
    path: '/blocks',
  });

  const filtered = store.blocks.filter((b) => {
    const matchesSub = subFilter === 'all' || b.subdivisionSlug === subFilter;
    const q = query.trim().toLowerCase();
    const matchesQ =
      !q ||
      b.nameEn.toLowerCase().includes(q) ||
      b.nameHi.toLowerCase().includes(q) ||
      b.pinCode.includes(q);
    return matchesSub && matchesQ;
  });

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, '3 अनुमंडल · 18 प्रखंड · 303 पंचायतें', '3 Subdivisions · 18 Blocks · 303 Panchayats')}
        title={t(lang, 'पश्चिम चंपारण के सभी 18 प्रखंड', 'All 18 Blocks of West Champaran')}
        subtitle={t(
          lang,
          'प्रत्येक प्रखंड का विवरण, ग्राम पंचायत संख्या, गाँव संख्या, पिन कोड, थाना, अस्पताल, बाजार और रेलवे स्टेशन जानकारी।',
          'Explore every development block with subdivision, Gram Panchayat & village counts, PIN code, police station, hospital, market, and railway connectivity.'
        )}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: t(lang, 'सभी (18)', 'All (18)') },
              ...store.subdivisions.map((s) => ({
                id: s.slug,
                label: t(lang, s.headquartersHi, s.headquartersEn),
              })),
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubFilter(tab.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  subFilter === tab.id
                    ? 'bg-champaran-800 text-white'
                    : 'border border-[#DCE7F3] bg-white text-[#0B223D] hover:bg-[#EBF3FC] dark:border-[#214169] dark:bg-[#0D223D] dark:text-[#CBD5E1]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4F647C]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(lang, 'प्रखंड या पिन कोड खोजें...', 'Filter block or PIN...')}
              className="w-full rounded-xl border border-[#DCE7F3] bg-white py-2 pl-9 pr-3 text-sm focus:border-champaran-600 focus:outline-none dark:border-[#214169] dark:bg-[#0D223D]"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((b) => (
            <Link
              key={b.id}
              to={`/blocks/${b.slug}`}
              className="bc-card group flex flex-col overflow-hidden"
            >
              {b.photoUrl ? (
                <div className="aspect-[16/10] overflow-hidden bg-[#E5EEF8] dark:bg-[#112B4B]">
                  <img
                    src={b.photoUrl}
                    alt={`${b.nameEn} Block, West Champaran`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div className="flex aspect-[16/10] items-center justify-center bg-[#EBF3FC] text-[#072D5B]/30 dark:bg-[#112B4B] dark:text-[#6CC0FF]/30">
                  <Building2 className="h-10 w-10" strokeWidth={1.5} />
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#1D7EC9] dark:text-[#6CC0FF]">
                      {t(lang, b.subdivisionHi, b.subdivisionEn)} {t(lang, 'अनुमंडल', 'Subdivision')}
                    </span>
                    <h2 className="mt-0.5 text-lg font-bold text-[#072D5B] group-hover:text-[#1D7EC9] dark:text-white dark:group-hover:text-[#FFC914]">
                      {t(lang, b.nameHi, b.nameEn)}
                    </h2>
                  </div>
                  <VerificationBadge status={b.verificationStatus} lang={lang} compact />
                </div>

                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#4F647C] dark:text-[#9DB8D6]">
                  {t(lang, b.descriptionHi, b.descriptionEn)}
                </p>

                <div className="mt-auto pt-4">
                  <div className="grid grid-cols-3 gap-2 rounded-xl bg-[#F4F8FD] p-3 text-center dark:bg-[#061529]">
                    <div>
                      <p className="text-base font-bold text-[#072D5B] dark:text-[#6CC0FF]">{b.panchayatsCount ?? '—'}</p>
                      <p className="text-[10px] text-[#4F647C]">{t(lang, 'पंचायतें', 'Panchayats')}</p>
                    </div>
                    <div>
                      <p className="text-base font-bold text-[#072D5B] dark:text-[#6CC0FF]">{b.censusVillagesCount ?? '—'}</p>
                      <p className="text-[10px] text-[#4F647C]">{t(lang, 'गाँव', 'Villages')}</p>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#1D7EC9] dark:text-[#FFC914]">{b.pinCode.split(' ')[0]}</p>
                      <p className="text-[10px] text-[#4F647C]">PIN</p>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function BlockDetailPage() {
  const { slug } = useParams();
  const { lang, store } = useApp();
  const block = store.blocks.find((b) => b.slug === slug);

  useSEO({
    title: block ? `${block.nameEn} Block (${block.nameHi}) – West Champaran` : 'Block Not Found',
    description: block ? block.descriptionEn : 'West Champaran block directory',
    path: `/blocks/${slug || ''}`,
  });

  if (!block) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16">
        <EmptyState title={t(lang, 'प्रखंड नहीं मिला', 'Block Not Found')} description={t(lang, 'कृपया सभी 18 प्रखंडों की सूची से चुनें।', 'Please select from the list of 18 blocks.')} />
        <div className="mt-6 text-center">
          <Link to="/blocks" className="text-sm font-bold text-champaran-800 hover:underline">← {t(lang, 'सभी 18 प्रखंड देखें', 'Back to All 18 Blocks')}</Link>
        </div>
      </div>
    );
  }

  const blockPanchayats = store.panchayats.filter((p) => p.blockSlug === block.slug);
  const blockVillages = store.villages.filter((v) => v.blockSlug === block.slug);
  const blockPolice = store.police_stations.filter((ps) => ps.blockSlug === block.slug);
  const blockHospitals = store.hospitals.filter((h) => h.blockSlug === block.slug);

  return (
    <div>
      <PageHeader
        eyebrow={`${t(lang, block.subdivisionHi, block.subdivisionEn)} ${t(lang, 'अनुमंडल', 'Subdivision')} · PIN ${block.pinCode}`}
        title={`${t(lang, block.nameHi, block.nameEn)} ${t(lang, 'प्रखंड', 'Block')}`}
        subtitle={t(lang, block.descriptionHi, block.descriptionEn)}
      >
        <Link to="/blocks" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D7EC9] hover:underline dark:text-[#FFC914]">
          <ArrowLeft className="h-3.5 w-3.5" /> {t(lang, 'सभी 18 प्रखंडों पर वापस जाएं', 'Back to all 18 blocks')}
        </Link>
      </PageHeader>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {block.photoUrl && (
          <div className="mb-6 overflow-hidden rounded-2xl border border-[#DCE7F3] bg-white dark:border-[#1D3B60] dark:bg-[#0D223D]">
            <img
              src={block.photoUrl}
              alt={`${block.nameEn} Block, West Champaran`}
              className="aspect-[21/9] max-h-[340px] w-full object-cover"
            />
          </div>
        )}
        {/* Key Stats */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: t(lang, 'ग्राम पंचायतें', 'Gram Panchayats'), val: block.panchayatsCount ?? '—' },
            { label: t(lang, 'जनगणना गाँव', 'Census Villages'), val: block.censusVillagesCount ?? '—' },
            { label: t(lang, 'पिन कोड', 'PIN Code'), val: block.pinCode },
            { label: t(lang, 'अनुमंडल', 'Subdivision'), val: t(lang, block.subdivisionHi, block.subdivisionEn) },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-[#DCE7F3] bg-white p-4 shadow-[0_2px_10px_-6px_rgba(23,59,99,0.12)] dark:border-[#1D3B60] dark:bg-[#0D223D]">
              <p className="text-xs text-[#4F647C]">{s.label}</p>
              <p className="mt-1 text-xl font-bold text-champaran-900 dark:text-white">{s.val}</p>
            </div>
          ))}
        </div>

        {block.panchayatsCountNote && (
          <p className="mt-3 rounded-xl bg-amber-50 px-4 py-2 text-xs text-amber-900 ring-1 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-200 dark:ring-amber-900">
            ℹ {block.panchayatsCountNote}
          </p>
        )}

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {/* Key Infrastructure */}
            <div className="rounded-2xl border border-[#DCE7F3] bg-white p-6 shadow-[0_2px_10px_-6px_rgba(23,59,99,0.12)] dark:border-[#1D3B60] dark:bg-[#0D223D]">
              <h2 className="text-lg font-bold text-[#072D5B] dark:text-white">
                {t(lang, 'प्रमुख सरकारी सेवाएँ व संपर्क', 'Key Services & Infrastructure')}
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-[#F4F8FD] p-3.5 dark:bg-[#061529]">
                  <p className="text-[11px] font-semibold text-[#4F647C]">BDO ({t(lang, 'प्रखंड विकास पदाधिकारी', 'Block Dev. Officer')})</p>
                  <p className="mt-1 text-sm font-bold">{displayValue(block.bdoName, lang)}</p>
                </div>
                <div className="rounded-xl bg-[#F4F8FD] p-3.5 dark:bg-[#061529]">
                  <p className="text-[11px] font-semibold text-[#4F647C]">CO ({t(lang, 'अंचलाधिकारी', 'Circle Officer')})</p>
                  <p className="mt-1 text-sm font-bold">{displayValue(block.coName, lang)}</p>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl bg-[#F4F8FD] p-3.5 dark:bg-[#061529]">
                  <Shield className="mt-0.5 h-4 w-4 text-blue-600" />
                  <div>
                    <p className="text-[11px] font-semibold text-[#4F647C]">{t(lang, 'संबंधित थाना', 'Police Station')}</p>
                    <p className="text-sm font-bold">{t(lang, block.policeStationHi, block.policeStationEn)}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl bg-[#F4F8FD] p-3.5 dark:bg-[#061529]">
                  <Hospital className="mt-0.5 h-4 w-4 text-[#D9362F]" />
                  <div>
                    <p className="text-[11px] font-semibold text-[#4F647C]">{t(lang, 'प्रमुख अस्पताल', 'Hospital / PHC')}</p>
                    <p className="text-sm font-bold">{t(lang, block.primaryHospitalHi, block.primaryHospitalEn)}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl bg-[#F4F8FD] p-3.5 dark:bg-[#061529]">
                  <Store className="mt-0.5 h-4 w-4 text-[#FFC914]" />
                  <div>
                    <p className="text-[11px] font-semibold text-[#4F647C]">{t(lang, 'प्रमुख बाजार', 'Major Markets')}</p>
                    <p className="text-sm font-bold">{t(lang, block.majorMarketHi, block.majorMarketEn)}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl bg-[#F4F8FD] p-3.5 dark:bg-[#061529]">
                  <TrainFront className="mt-0.5 h-4 w-4 text-[#15803D]" />
                  <div>
                    <p className="text-[11px] font-semibold text-[#4F647C]">{t(lang, 'रेलवे स्टेशन', 'Railway Station')}</p>
                    <p className="text-sm font-bold">{t(lang, block.railwayStationHi, block.railwayStationEn)}</p>
                  </div>
                </div>
              </div>

              <SourceFooter
                sourceName={block.sourceName}
                sourceUrl={block.sourceUrl}
                lastVerifiedDate={block.lastVerifiedDate}
                status={block.verificationStatus}
                lang={lang}
              />
            </div>

            {/* Panchayats in Block */}
            <div className="rounded-2xl border border-[#DCE7F3] bg-white p-6 shadow-[0_2px_10px_-6px_rgba(23,59,99,0.12)] dark:border-[#1D3B60] dark:bg-[#0D223D]">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-lg font-bold text-[#072D5B] dark:text-white">
                  <Building2 className="h-5 w-5 text-champaran-700" />
                  {t(lang, 'सूचीबद्ध ग्राम पंचायतें', 'Indexed Gram Panchayats')} ({blockPanchayats.length})
                </h2>
                <span className="text-xs text-[#4F647C]">
                  {t(lang, 'स्वचालित स्रोत संबद्ध सूची', 'Source-linked directory')}
                </span>
              </div>
              {blockPanchayats.length === 0 ? (
                <p className="mt-3 text-sm text-[#4F647C]">
                  {t(lang, 'इस प्रखंड की पूरी आधिकारिक पंचायत सूची सत्यापन के उपरांत स्वचालित डेटा पाइपलाइन से जोड़ी जाएगी।', 'Full LGD Gram Panchayat list for this block will be added via the automated verified data pipeline.')}
                </p>
              ) : (
                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
                  {blockPanchayats.map((p) => (
                    <Link
                      key={p.id}
                      to={`/panchayats/${p.slug}`}
                      className="rounded-xl border border-[#DCE7F3] px-3 py-2 text-sm font-semibold text-[#0B223D] transition hover:border-champaran-600 hover:bg-[#15803D]/10 dark:border-[#1D3B60] dark:text-[#CBD5E1] dark:hover:bg-[#112B4B]"
                    >
                      {t(lang, p.nameHi, p.nameEn)}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Villages in Block */}
            <div className="rounded-2xl border border-[#DCE7F3] bg-white p-6 shadow-[0_2px_10px_-6px_rgba(23,59,99,0.12)] dark:border-[#1D3B60] dark:bg-[#0D223D]">
              <h2 className="flex items-center gap-2 text-lg font-bold text-[#072D5B] dark:text-white">
                <MapPin className="h-5 w-5 text-[#FFC914]" />
                {t(lang, 'सूचीबद्ध गाँव', 'Indexed Villages')} ({blockVillages.length})
              </h2>
              {blockVillages.length === 0 ? (
                <p className="mt-3 text-sm text-[#4F647C]">
                  {t(lang, 'अधिक गाँव आधिकारिक स्रोतों से सत्यापन के उपरांत स्वचालित रूप से जोड़े जाएंगे।', 'Additional verified villages will be added automatically from official public sources.')}
                </p>
              ) : (
                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {blockVillages.map((v) => (
                    <Link
                      key={v.id}
                      to={`/villages/${v.slug}`}
                      className="flex items-center justify-between rounded-xl border border-[#DCE7F3] px-3.5 py-2.5 text-sm transition hover:border-champaran-600 hover:bg-[#F4F8FD] dark:border-[#1D3B60] dark:hover:bg-[#112B4B]"
                    >
                      <span className="font-bold">{t(lang, v.nameHi, v.nameEn)}</span>
                      <span className="text-xs text-[#4F647C]">PIN {v.pinCode}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <DistrictMap height="300px" focusCoords={block.coordinates} zoom={11} />

            {blockPolice.length > 0 && (
              <div className="rounded-2xl border border-[#DCE7F3] bg-white p-5 shadow-[0_2px_10px_-6px_rgba(23,59,99,0.12)] dark:border-[#1D3B60] dark:bg-[#0D223D]">
                <h3 className="text-sm font-bold text-[#072D5B] dark:text-white">{t(lang, 'पुलिस थाने', 'Police Stations')}</h3>
                <ul className="mt-3 space-y-2 text-xs">
                  {blockPolice.map((ps) => (
                    <li key={ps.id} className="rounded-xl bg-[#F4F8FD] p-3 dark:bg-[#061529]">
                      <p className="font-bold text-[#0B223D] dark:text-[#E8F1FA]">{t(lang, ps.nameHi, ps.nameEn)}</p>
                      {ps.govtPhone && <a href={`tel:${ps.govtPhone}`} className="mt-1 inline-block font-semibold text-blue-700 hover:underline dark:text-blue-400">☎ {ps.govtPhone}</a>}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {blockHospitals.length > 0 && (
              <div className="rounded-2xl border border-[#DCE7F3] bg-white p-5 shadow-[0_2px_10px_-6px_rgba(23,59,99,0.12)] dark:border-[#1D3B60] dark:bg-[#0D223D]">
                <h3 className="text-sm font-bold text-[#072D5B] dark:text-white">{t(lang, 'अस्पताल', 'Hospitals')}</h3>
                <ul className="mt-3 space-y-2 text-xs">
                  {blockHospitals.map((h) => (
                    <li key={h.id}>
                      <Link to={`/hospitals/${h.slug}`} className="block rounded-xl bg-rose-50 p-3 font-bold text-rose-900 hover:bg-rose-100 dark:bg-rose-950/40 dark:text-rose-200">
                        {t(lang, h.nameHi, h.nameEn)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
