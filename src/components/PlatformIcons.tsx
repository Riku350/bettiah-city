// Clean official-style brand marks (SVG) for social platforms per brand guidelines.

export function InstagramIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="ig-grad" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F58529" />
          <stop offset="0.35" stopColor="#DD2A7B" />
          <stop offset="0.7" stopColor="#8134AF" />
          <stop offset="1" stopColor="#515BD4" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="url(#ig-grad)" />
      <circle cx="12" cy="12" r="4.2" stroke="#fff" strokeWidth="1.9" />
      <circle cx="17.3" cy="6.8" r="1.15" fill="#fff" />
    </svg>
  );
}

export function YouTubeIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <rect x="1.5" y="4.5" width="21" height="15" rx="4.2" fill="#FF0000" />
      <path d="M10 9l5.5 3L10 15V9z" fill="#FFFFFF" />
    </svg>
  );
}

export function FacebookIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <circle cx="12" cy="12" r="10.5" fill="#1877F2" />
      <path
        d="M13.5 19v-6.2h2.1l.35-2.45H13.5V8.78c0-.7.2-1.18 1.2-1.18h1.3V5.4c-.23-.03-1-.1-1.9-.1-1.88 0-3.17 1.15-3.17 3.26v1.8H8.8v2.45h2.13V19h2.57z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <circle cx="12" cy="12" r="10.5" fill="#25D366" />
      <path
        d="M17.2 14.3c-.26-.13-1.56-.77-1.8-.86-.24-.09-.42-.13-.6.13-.18.26-.69.86-.85 1.03-.16.18-.31.2-.58.07-.26-.13-1.12-.41-2.13-1.32-.79-.7-1.32-1.57-1.48-1.83-.15-.26-.02-.4.11-.53.12-.12.26-.31.4-.46.13-.15.17-.26.26-.44.09-.18.04-.33-.02-.46-.07-.13-.6-1.45-.82-1.98-.22-.52-.44-.45-.6-.46h-.51c-.18 0-.46.07-.7.33-.24.26-.93.9-.93 2.2s.95 2.55 1.08 2.72c.13.18 1.87 2.86 4.53 4.01.63.27 1.13.43 1.51.56.63.2 1.21.17 1.66.1.51-.08 1.56-.64 1.78-1.25.22-.62.22-1.14.15-1.25-.06-.11-.24-.18-.5-.31z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
