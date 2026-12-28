import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Hospital, ArrowLeft, Phone, Mail, Globe, MapPin, ShieldCheck, Droplets, Ambulance, HeartPulse, Clock, Stethoscope } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { useSEO } from '../hooks/useSEO';
import { t, displayValue, telHref } from '../lib/utils';
import { PageHeader, SourceFooter, VerificationBadge, PhoneActionButtons, EmptyState } from '../components/SharedUI';
import { DistrictMap } from '../components/DistrictMap';

export function HospitalsListPage() {
  const { lang, store } = useApp();
  const [typeFilter, setTypeFilter] = useState('all');

  useSEO({
    title: 'GMCH Bettiah & Hospitals Directory – West Champaran',
    description: 'Complete hospitals directory of West Champaran: GMCH Bettiah, District Sadar Hospital, SDH Bagaha & Narkatiaganj, PHCs, CHCs, Blood Bank & Ayushman Bharat details.',
    path: '/hospitals',
  });

  const types = [
    { id: 'all', hi: `सभी (${store.hospitals.length})`, en: `All (${store.hospitals.length})` },
    { id: 'Medical College', hi: 'मेडिकल कॉलेज', en: 'Medical College' },
    { id: 'District Sadar Hospital', hi: 'जिला सदर अस्पताल', en: 'District Sadar Hospital' },
    { id: 'Sub-Divisional Hospital', hi: 'अनुमंडलीय अस्पताल', en: 'Sub-Divisional Hospital' },
    { id: 'PHC', hi: 'प्राथमिक स्वास्थ्य केंद्र (PHC)', en: 'PHC' },
  ];
  const filtered = store.hospitals.filter((h) => typeFilter === 'all' || h.type === typeFilter);

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, '1 मेडिकल कॉलेज · 1 सदर · 2 अनुमंडलीय · 18 पीएचसी · 554 उप-स्वास्थ्य केंद्र', '1 Medical College · 1 Sadar · 2 SDH · 18 PHCs · 554 Sub-Centres')}
        title={t(lang, 'GMCH बेतिया एवं जिला अस्पताल निर्देशिका', 'GMCH Bettiah & Hospitals Directory')}
        subtitle={t(lang, 'पश्चिम चंपारण के सरकारी मेडिकल कॉलेज, अनुमंडलीय अस्पताल, प्राथमिक स्वास्थ्य केंद्र, ब्लड बैंक और आयुष्मान भारत सूचीबद्ध केंद्र।', 'Government Medical College, Sadar Hospital, Sub-Divisional Hospitals, PHCs, Blood Bank & Ayushman Bharat facilities across West Champaran.')}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap gap-2">
          {types.map((tp) => (
            <button
              key={tp.id}
              type="button"
              onClick={() => setTypeFilter(tp.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                typeFilter === tp.id
                  ? 'bg-[#072D5B] text-white'
                  : 'border border-[#DCE7F3] bg-white text-[#0B223D] hover:bg-[#F4F8FD] dark:border-[#214169] dark:bg-[#0D223D] dark:text-[#CBD5E1]'
              }`}
            >
              {t(lang, tp.hi, tp.en)}
            </button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((h) => (
            <Link
              key={h.id}
              to={`/hospitals/${h.slug}`}
              className={`flex flex-col rounded-2xl border p-5 shadow-[0_2px_10px_-6px_rgba(23,59,99,0.12)] transition hover:shadow-md ${
                h.isFeatured
                  ? 'border-rose-300 bg-gradient-to-br from-rose-50 via-white to-white dark:border-rose-900/60 dark:from-rose-950/30 dark:via-stone-900 dark:to-stone-900'
                  : 'border-[#DCE7F3] bg-white hover:border-rose-400 dark:border-[#1D3B60] dark:bg-[#0D223D]'
              }`}
            >
              {h.photoUrl && (
                <div className="mb-3 aspect-[16/9] overflow-hidden rounded-lg bg-[#EBF3FC]">
                  <img src={h.photoUrl} alt={h.nameEn} loading="lazy" className="h-full w-full object-cover" />
                </div>
              )}
              <div className="flex items-start justify-between gap-2">
                <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[10px] font-bold text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                  {t(lang, h.typeHi, h.type)}
                </span>
                <VerificationBadge status={h.verificationStatus} lang={lang} compact />
              </div>
              <h2 className="mt-3 text-base font-bold text-[#072D5B] dark:text-white">{t(lang, h.nameHi, h.nameEn)}</h2>
              <p className="mt-1 text-xs text-[#4F647C]">{t(lang, h.addressHi, h.addressEn)}</p>
              <div className="mt-3 flex flex-wrap gap-1.5 text-[10px] font-semibold">
                {h.bloodBankAvailable && <span className="rounded-md bg-rose-50 px-2 py-0.5 text-rose-700 dark:bg-rose-950 dark:text-rose-300">🩸 Blood Bank</span>}
                {h.icuAvailable && <span className="rounded-md bg-blue-50 px-2 py-0.5 text-blue-700 dark:bg-blue-950 dark:text-blue-300">ICU</span>}
                {h.ayushmanBharatEmpanelled && <span className="rounded-md bg-amber-50 px-2 py-0.5 text-amber-800 dark:bg-amber-950 dark:text-amber-300">PM-JAY</span>}
              </div>
              <div className="mt-auto flex items-center justify-between pt-4 text-xs font-bold text-rose-700 dark:text-[#F87171]">
                <span>{h.phone || h.emergencyPhone || '102'}</span>
                <span>{t(lang, 'प्रोफाइल देखें →', 'View Details →')}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HospitalDetailPage() {
  const { slug } = useParams();
  const { lang, store } = useApp();
  const hospital = store.hospitals.find((h) => h.slug === slug);

  useSEO({
    title: hospital ? `${hospital.nameEn} – West Champaran` : 'Hospital Profile',
    description: hospital ? `${hospital.nameEn}. Address: ${hospital.addressEn}. OPD, 24/7 emergency, blood bank & Ayushman Bharat details.` : 'Hospital profile',
    path: `/hospitals/${slug || ''}`,
    jsonLd: hospital
      ? {
          '@type': 'Hospital',
          name: hospital.nameEn,
          address: hospital.addressEn,
          telephone: hospital.phone || hospital.emergencyPhone,
          url: hospital.website,
        }
      : undefined,
  });

  if (!hospital) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16">
        <EmptyState title={t(lang, 'अस्पताल नहीं मिला', 'Hospital Not Found')} description={t(lang, 'कृपया अस्पताल निर्देशिका से चुनें।', 'Please browse the hospitals directory.')} />
      </div>
    );
  }

  const doctors = store.doctors.filter((d) => d.hospitalSlug === hospital.slug);

  return (
    <div>
      <PageHeader
        eyebrow={`${t(lang, hospital.typeHi, hospital.type)} · ${hospital.ownership}`}
        title={t(lang, hospital.nameHi, hospital.nameEn)}
        subtitle={t(lang, hospital.addressHi, hospital.addressEn)}
      >
        <div className="flex flex-wrap items-center gap-4">
          <Link to="/hospitals" className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" /> {t(lang, 'सभी अस्पताल देखें', 'All Hospitals')}
          </Link>
          <a href={hospital.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/25">
            <MapPin className="h-3.5 w-3.5" /> Google Maps →
          </a>
        </div>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Verified Real Photos Gallery (GMCH / Hospital) */}
        {(hospital.photoUrl || hospital.campusPhotoUrl) && (
          <div className="mb-6 grid gap-4 sm:grid-cols-2">
            {hospital.photoUrl && (
              <figure className="overflow-hidden rounded-xl border border-[#DCE7F3] bg-white dark:border-[#1D3B60] dark:bg-[#0D223D]">
                <div className="aspect-[16/9] bg-[#EBF3FC]">
                  <img src={hospital.photoUrl} alt={`${hospital.nameEn} Hospital`} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <figcaption className="px-3.5 py-2 text-[11px] text-[#4F647C]">
                  {t(lang, 'अस्पताल भवन', 'Hospital Building')} · {hospital.photoCredit}
                </figcaption>
              </figure>
            )}
            {hospital.campusPhotoUrl && (
              <figure className="overflow-hidden rounded-xl border border-[#DCE7F3] bg-white dark:border-[#1D3B60] dark:bg-[#0D223D]">
                <div className="aspect-[16/9] bg-[#EBF3FC]">
                  <img src={hospital.campusPhotoUrl} alt={`${hospital.nameEn} Academic Block`} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <figcaption className="px-3.5 py-2 text-[11px] text-[#4F647C]">
                  {t(lang, 'मेडिकल कॉलेज अकादमिक ब्लॉक', 'Medical College Academic Block')} · {hospital.photoCredit}
                </figcaption>
              </figure>
            )}
          </div>
        )}

        {/* Highlight Badges */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { icon: HeartPulse, label: t(lang, 'आपातकालीन / ICU', 'Emergency & ICU'), val: hospital.icuAvailable ? '24/7 Available' : 'Primary / Referral', cls: 'text-[#D9362F]' },
            { icon: Droplets, label: t(lang, 'ब्लड बैंक', 'Blood Bank'), val: hospital.bloodBankAvailable ? '24/7 Available' : 'Check SDH/GMCH', cls: 'text-red-600' },
            { icon: Ambulance, label: t(lang, 'एम्बुलेंस', 'Ambulance'), val: hospital.ambulanceAvailable ? '102 Available' : 'Dial 102', cls: 'text-[#15803D]' },
            { icon: ShieldCheck, label: t(lang, 'आयुष्मान भारत', 'Ayushman (PM-JAY)'), val: hospital.ayushmanBharatEmpanelled ? t(lang, 'सूचीबद्ध', 'Empanelled') : 'Verify', cls: 'text-[#FFC914]' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="rounded-2xl border border-[#DCE7F3] bg-white p-4 shadow-[0_2px_10px_-6px_rgba(23,59,99,0.12)] dark:border-[#1D3B60] dark:bg-[#0D223D]">
                <Icon className={`h-5 w-5 ${item.cls}`} />
                <p className="mt-2 text-xs text-[#4F647C]">{item.label}</p>
                <p className="text-sm font-bold text-[#072D5B] dark:text-white">{item.val}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {/* Contacts & Timings */}
            <div className="rounded-2xl border border-[#DCE7F3] bg-white p-6 shadow-[0_2px_10px_-6px_rgba(23,59,99,0.12)] dark:border-[#1D3B60] dark:bg-[#0D223D]">
              <h2 className="flex items-center gap-2 text-lg font-bold text-[#072D5B] dark:text-white">
                <Hospital className="h-5 w-5 text-[#D9362F]" /> {t(lang, 'संपर्क, ओपीडी समय एवं प्रशासन', 'Contacts, OPD Timing & Administration')}
              </h2>

              <div className="mt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F4F8FD] p-3.5 dark:bg-[#061529]">
                  <span className="text-xs font-semibold text-[#4F647C]">{t(lang, 'कार्यालय / पूछताछ', 'Office / Enquiry')}</span>
                  <PhoneActionButtons phone={hospital.phone} lang={lang} compact />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-rose-50 p-3.5 dark:bg-rose-950/30">
                  <span className="text-xs font-semibold text-rose-800 dark:text-rose-300">{t(lang, 'आपातकालीन संपर्क', 'Emergency Phone')}</span>
                  <PhoneActionButtons phone={hospital.emergencyPhone} lang={lang} compact />
                </div>
                {hospital.principalPhone && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F4F8FD] p-3.5 dark:bg-[#061529]">
                    <span className="text-xs font-semibold text-[#4F647C]">{t(lang, 'प्राचार्य कार्यालय', 'Principal Contact')}</span>
                    <PhoneActionButtons phone={hospital.principalPhone} lang={lang} compact />
                  </div>
                )}
                {hospital.superintendentPhone && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F4F8FD] p-3.5 dark:bg-[#061529]">
                    <span className="text-xs font-semibold text-[#4F647C]">{t(lang, 'अधीक्षक कार्यालय', 'Superintendent Contact')}</span>
                    <PhoneActionButtons phone={hospital.superintendentPhone} lang={lang} compact />
                  </div>
                )}
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-[#F4F8FD] p-3.5 dark:bg-[#061529]">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-[#4F647C]"><Clock className="h-3.5 w-3.5" /> {t(lang, 'ओपीडी समय', 'OPD Timing')}</p>
                  <p className="mt-1 text-xs font-semibold leading-relaxed">{t(lang, hospital.opdTimingHi, hospital.opdTimingEn)}</p>
                </div>
                <div className="rounded-xl bg-[#F4F8FD] p-3.5 dark:bg-[#061529]">
                  <p className="text-xs font-bold text-[#4F647C]">{t(lang, 'बेड क्षमता', 'Bed Capacity')}</p>
                  <p className="mt-1 text-xs font-semibold">{hospital.bedsNote || displayValue(hospital.bedsCount, lang)}</p>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-[#F4F8FD] p-3.5 text-xs dark:bg-[#061529]">
                  <Mail className="h-4 w-4 shrink-0 text-champaran-700" />
                  <span className="break-all font-semibold">{displayValue(hospital.email, lang)}</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-[#F4F8FD] p-3.5 text-xs dark:bg-[#061529]">
                  <Globe className="h-4 w-4 shrink-0 text-champaran-700" />
                  {hospital.website ? (
                    <a href={hospital.website} target="_blank" rel="noopener noreferrer" className="break-all font-bold text-champaran-700 hover:underline dark:text-[#6CC0FF]">
                      {hospital.website}
                    </a>
                  ) : (
                    <span>{displayValue('', lang)}</span>
                  )}
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950/30">
                <h3 className="text-sm font-bold text-amber-900 dark:text-amber-300">
                  {t(lang, 'आयुष्मान भारत (PM-JAY) योजना जानकारी', 'Ayushman Bharat (PM-JAY) Details')}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-amber-900/90 dark:text-amber-100/90">
                  {t(lang, hospital.ayushmanDetailsHi, hospital.ayushmanDetailsEn)}
                </p>
              </div>
            </div>

            {/* Departments */}
            <div className="rounded-2xl border border-[#DCE7F3] bg-white p-6 shadow-[0_2px_10px_-6px_rgba(23,59,99,0.12)] dark:border-[#1D3B60] dark:bg-[#0D223D]">
              <h2 className="text-lg font-bold text-[#072D5B] dark:text-white">
                {t(lang, 'उपलब्ध विभाग', 'Available Departments')} ({hospital.departmentsEn.length})
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {(lang === 'hi' ? hospital.departmentsHi : hospital.departmentsEn).map((dept) => (
                  <span key={dept} className="rounded-xl bg-[#15803D]/10 px-3 py-1.5 text-xs font-semibold text-champaran-800 ring-1 ring-emerald-200 dark:bg-[#1D7EC9]/20/60 dark:text-[#4AD29E] dark:ring-emerald-900">
                    {dept}
                  </span>
                ))}
              </div>
            </div>

            {/* Facilities & Schemes */}
            <div className="rounded-2xl border border-[#DCE7F3] bg-white p-6 shadow-[0_2px_10px_-6px_rgba(23,59,99,0.12)] dark:border-[#1D3B60] dark:bg-[#0D223D]">
              <h2 className="text-lg font-bold text-[#072D5B] dark:text-white">
                {t(lang, 'सुविधाएँ एवं सरकारी स्वास्थ्य योजनाएँ', 'Facilities & Public Health Schemes')}
              </h2>
              <ul className="mt-3 list-inside list-disc space-y-1.5 text-sm text-[#0B223D] dark:text-[#CBD5E1]">
                {(lang === 'hi' ? hospital.facilitiesHi : hospital.facilitiesEn).map((f) => <li key={f}>{f}</li>)}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {(lang === 'hi' ? hospital.schemesHi : hospital.schemesEn).map((s) => (
                  <span key={s} className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-200">{s}</span>
                ))}
              </div>

              <SourceFooter
                sourceName={hospital.sourceName}
                sourceUrl={hospital.sourceUrl}
                lastVerifiedDate={hospital.lastVerifiedDate}
                status={hospital.verificationStatus}
                lang={lang}
              />
            </div>

            {/* Doctors Directory */}
            <div className="rounded-2xl border border-[#DCE7F3] bg-white p-6 shadow-[0_2px_10px_-6px_rgba(23,59,99,0.12)] dark:border-[#1D3B60] dark:bg-[#0D223D]">
              <h2 className="flex items-center gap-2 text-lg font-bold text-[#072D5B] dark:text-white">
                <Stethoscope className="h-5 w-5 text-champaran-700" />
                {t(lang, 'डॉक्टर एवं प्रशासनिक अधिकारी निर्देशिका', 'Doctors & Key Faculty Directory')}
              </h2>
              <p className="mt-1 text-xs text-[#4F647C]">
                {t(lang, 'गलत या अप्रमाणित डॉक्टर नाम/डिग्री/नंबर नहीं जोड़े जाते। वर्तमान रोस्टर के लिए अस्पताल पूछताछ डेस्क से पुष्टि करें।', 'Only publicly documented entries are listed; no unverified doctors or fake phone numbers are fabricated. Verify live OPD roster at hospital inquiry desk.')}
              </p>
              {doctors.length === 0 ? (
                <p className="mt-4 rounded-xl bg-[#F4F8FD] p-4 text-xs italic text-[#4F647C] dark:bg-[#061529]">
                  {t(lang, 'आधिकारिक जानकारी उपलब्ध नहीं — कृपया अस्पताल पूछताछ डेस्क से वर्तमान रोस्टर की पुष्टि करें।', 'Official Information Not Available — Please verify the live roster at the hospital inquiry desk.')}
                </p>
              ) : (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {doctors.map((doc) => (
                    <div key={doc.id} className="rounded-xl border border-[#DCE7F3] p-4 dark:border-[#1D3B60]">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-bold text-[#072D5B] dark:text-white">{t(lang, doc.nameHi, doc.nameEn)}</h3>
                          <p className="text-xs font-semibold text-champaran-700 dark:text-[#6CC0FF]">{t(lang, doc.designationHi, doc.designationEn)}</p>
                          <p className="mt-1 text-xs text-[#4F647C]">{t(lang, doc.departmentHi, doc.departmentEn)}</p>
                        </div>
                        <VerificationBadge status={doc.verificationStatus} lang={lang} compact />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <DistrictMap height="320px" focusCoords={hospital.coordinates} zoom={14} />

            <div className="rounded-2xl border border-[#DCE7F3] bg-white p-5 shadow-[0_2px_10px_-6px_rgba(23,59,99,0.12)] dark:border-[#1D3B60] dark:bg-[#0D223D]">
              <h3 className="text-sm font-bold">{t(lang, 'त्वरित आपातकालीन नंबर', 'Quick Emergency Lines')}</h3>
              <div className="mt-3 space-y-2 text-xs">
                <a href={telHref('102')} className="flex items-center justify-between rounded-xl bg-rose-50 px-3 py-2.5 font-bold text-rose-800 dark:bg-rose-950/40 dark:text-rose-200">
                  <span>{t(lang, 'सरकारी एम्बुलेंस', 'Govt Ambulance')}</span><span>102</span>
                </a>
                <a href={telHref('112')} className="flex items-center justify-between rounded-xl bg-[#15803D]/10 px-3 py-2.5 font-bold text-[#15803D] dark:bg-[#1D7EC9]/20/40 dark:text-[#4AD29E]">
                  <span>{t(lang, 'एकीकृत आपातकालीन सेवा', 'Unified ERSS')}</span><span>112</span>
                </a>
                <a href={telHref('104')} className="flex items-center justify-between rounded-xl bg-blue-50 px-3 py-2.5 font-bold text-blue-800 dark:bg-blue-950/40 dark:text-blue-200">
                  <span>{t(lang, 'स्वास्थ्य सलाह', 'Health Helpline')}</span><span>104</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
