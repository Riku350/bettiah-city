import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  ExternalLink,
  Copy,
  Check,
  Phone,
  ShieldCheck,
  MapPin,
} from 'lucide-react';
import type { Language, VerificationStatus } from '../types/portal';
import { copyToClipboard, getInitials, t, telHref } from '../lib/utils';

export function VerificationBadge({
  status,
  lang,
  compact = false,
}: {
  status: VerificationStatus;
  lang: Language;
  compact?: boolean;
}) {
  if (status === 'verified') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#15803D]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#15803D] dark:bg-[#15803D]/20 dark:text-[#4AD29E]">
        <CheckCircle2 className="h-3 w-3 shrink-0" strokeWidth={2} />
        {!compact && t(lang, 'सत्यापित', 'Verified')}
      </span>
    );
  }
  if (status === 'local_verification_required') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#1D7EC9]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#1D7EC9] dark:bg-[#1D7EC9]/20 dark:text-[#6CC0FF]">
        <MapPin className="h-3 w-3 shrink-0" strokeWidth={2} />
        {!compact && t(lang, 'स्थानीय सत्यापन आवश्यक', 'Local Verification Required')}
      </span>
    );
  }
  if (status === 'pending_verification') {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#D97706]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#D97706] dark:bg-[#D97706]/20 dark:text-[#F4B35B]">
        <Clock className="h-3 w-3 shrink-0" strokeWidth={2} />
        {!compact && t(lang, 'सत्यापन लंबित', 'Pending')}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#DCE7F3] px-2.5 py-0.5 text-[11px] font-medium text-[#4F647C] dark:bg-[#1D3B60] dark:text-[#9DB8D6]">
      <AlertCircle className="h-3 w-3 shrink-0" strokeWidth={2} />
      {!compact && t(lang, 'उपलब्ध नहीं', 'N/A')}
    </span>
  );
}

export function SourceFooter({
  sourceName,
  sourceUrl,
  lastVerifiedDate,
  status,
  lang,
}: {
  sourceName: string;
  sourceUrl: string;
  lastVerifiedDate: string;
  status: VerificationStatus;
  lang: Language;
}) {
  return (
    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#DCE7F3] pt-3 text-xs text-[#4F647C] dark:border-[#1D3B60] dark:text-[#9DB8D6]">
      <div className="flex flex-wrap items-center gap-2">
        <VerificationBadge status={status} lang={lang} />
        <span>
          {t(lang, 'अपडेट', 'Verified')}: <span className="font-medium text-[#0B223D] dark:text-[#E8F1FA]">{lastVerifiedDate}</span>
        </span>
      </div>
      {sourceUrl && (
        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-[#1D7EC9] hover:underline dark:text-[#6CC0FF]"
        >
          <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.85} />
          <span>{sourceName || t(lang, 'स्रोत', 'Source')}</span>
          <ExternalLink className="h-3 w-3" strokeWidth={1.85} />
        </a>
      )}
    </div>
  );
}

export function VerifiedPhoto({
  src,
  alt,
  name,
  lang,
  className = 'h-20 w-20',
  rounded = 'rounded-2xl',
}: {
  src?: string;
  alt: string;
  name: string;
  lang: Language;
  className?: string;
  rounded?: string;
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (src && !failed) {
    return (
      <div className={`${className} ${rounded} relative shrink-0 overflow-hidden bg-[#E5EEF8] dark:bg-[#112B4B]`}>
        {!loaded && <div className="bc-skeleton absolute inset-0" aria-hidden="true" />}
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover object-top transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>
    );
  }

  return (
    <div
      className={`${className} ${rounded} flex shrink-0 flex-col items-center justify-center bg-[#EBF3FC] text-[#072D5B] ring-1 ring-[#DCE7F3] dark:bg-[#112B4B] dark:text-[#A8C4E0] dark:ring-[#214169]`}
      title={t(lang, 'आधिकारिक फोटो उपलब्ध नहीं', 'Official Photo Not Available')}
    >
      <span className="text-sm font-bold tracking-tight">{getInitials(name) || 'BC'}</span>
      <span className="mt-0.5 text-[9px] font-medium text-[#4F647C] dark:text-[#8DA2B8]">
        {t(lang, 'फोटो लंबित', 'No Photo')}
      </span>
    </div>
  );
}

export function PhoneActionButtons({
  phone,
  lang,
  compact = false,
}: {
  phone: string;
  lang: Language;
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  if (!phone) {
    return (
      <span className="text-xs italic text-[#4F647C]">
        {t(lang, 'उपलब्ध नहीं', 'Not Available')}
      </span>
    );
  }

  const onCopy = async () => {
    const ok = await copyToClipboard(phone);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="inline-flex flex-wrap items-center gap-2">
      <a
        href={telHref(phone)}
        className={`bc-btn-primary inline-flex items-center gap-1.5 ${
          compact ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'
        }`}
      >
        <Phone className="h-3.5 w-3.5" strokeWidth={1.9} />
        <span>{compact ? phone : t(lang, `कॉल: ${phone}`, `Call ${phone}`)}</span>
      </a>
      <button
        type="button"
        onClick={onCopy}
        className={`inline-flex items-center gap-1 rounded-xl border border-[#DCE7F3] bg-white font-medium text-[#0B223D] transition hover:border-[#1D7EC9]/40 hover:bg-[#F4F8FD] dark:border-[#214169] dark:bg-[#0D223D] dark:text-[#E8F1FA] ${
          compact ? 'px-2.5 py-1.5 text-xs' : 'px-3 py-2 text-sm'
        }`}
        aria-label="Copy phone number"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-[#15803D]" /> : <Copy className="h-3.5 w-3.5 text-[#4F647C]" />}
        <span>{copied ? t(lang, 'कॉपी', 'Copied') : t(lang, 'कॉपी', 'Copy')}</span>
      </button>
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="border-b border-[#DCE7F3] bg-white dark:border-[#1D3B60] dark:bg-[#0A1C33]">
      <div className="mx-auto max-w-6xl px-4 py-9 sm:px-6 lg:px-8 lg:py-12">
        {eyebrow && (
          <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#1D7EC9] dark:text-[#6CC0FF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FFC914]" aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <h1 className="text-2xl font-bold tracking-tight text-[#072D5B] dark:text-white sm:text-3xl lg:text-[2.1rem]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#4F647C] dark:text-[#9DB8D6]">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-5">{children}</div>}
      </div>
    </section>
  );
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-white px-6 py-12 text-center dark:border-[#244772] dark:bg-[#0D223D]">
      <AlertCircle className="mx-auto h-8 w-8 text-[#4F647C]" strokeWidth={1.6} />
      <h3 className="mt-3 text-sm font-semibold text-[#0B223D] dark:text-[#E8F1FA]">{title}</h3>
      <p className="mx-auto mt-1 max-w-md text-xs text-[#4F647C] dark:text-[#9DB8D6]">{description}</p>
    </div>
  );
}
