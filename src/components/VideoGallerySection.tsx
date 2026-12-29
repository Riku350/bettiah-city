import { useEffect, useRef } from 'react';

export const GALLERY_VIDEOS = [
  'https://res.cloudinary.com/may4tite/video/upload/v1798545957/Bettiah_city_view....._music_bhojpuri_trading_viral_droneshots_explore.mp4',
  'https://res.cloudinary.com/may4tite/video/upload/v1798545961/Bettiah_Drone_view._youtubeshorts_bettiah_explore_viralvideo.mp4',
] as const;

function AlwaysLiveVideo({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    let retryTimer: number | undefined;

    const ensurePlaying = () => {
      el.muted = true;
      el.defaultMuted = true;
      el.loop = true;
      el.playsInline = true;
      if (el.paused) {
        el.play().catch(() => {});
      }
    };

    const handleEnded = () => {
      el.currentTime = 0;
      ensurePlaying();
    };

    const handlePause = () => {
      if (document.visibilityState === 'visible') {
        ensurePlaying();
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        ensurePlaying();
      }
    };

    const handleRecover = () => {
      if (retryTimer) window.clearTimeout(retryTimer);
      retryTimer = window.setTimeout(() => {
        ensurePlaying();
      }, 1500);
    };

    // Apply immediately on mount
    ensurePlaying();

    el.addEventListener('canplay', ensurePlaying);
    el.addEventListener('loadeddata', ensurePlaying);
    el.addEventListener('ended', handleEnded);
    el.addEventListener('pause', handlePause);
    el.addEventListener('stalled', handleRecover);
    el.addEventListener('waiting', handleRecover);
    el.addEventListener('error', handleRecover);
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('focus', ensurePlaying);
    window.addEventListener('pageshow', ensurePlaying);

    // Light watchdog to keep both streams alive 24x7
    const watchdog = window.setInterval(() => {
      if (document.visibilityState === 'visible' && el.paused) {
        ensurePlaying();
      }
    }, 3000);

    return () => {
      if (retryTimer) window.clearTimeout(retryTimer);
      window.clearInterval(watchdog);
      el.removeEventListener('canplay', ensurePlaying);
      el.removeEventListener('loadeddata', ensurePlaying);
      el.removeEventListener('ended', handleEnded);
      el.removeEventListener('pause', handlePause);
      el.removeEventListener('stalled', handleRecover);
      el.removeEventListener('waiting', handleRecover);
      el.removeEventListener('error', handleRecover);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('focus', ensurePlaying);
      window.removeEventListener('pageshow', ensurePlaying);
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      src={src}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      disablePictureInPicture
      aria-label="Bettiah City aerial drone view"
      className="h-full w-full object-cover"
    />
  );
}

export function VideoGalleryGrid() {
  return (
    <div className="mx-auto grid max-w-3xl grid-cols-2 gap-3 sm:gap-5">
      {GALLERY_VIDEOS.map((src) => (
        <div
          key={src}
          className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl border border-[#DCE7F3] bg-[#061529] shadow-[0_12px_32px_-18px_rgba(7,45,91,0.45)] sm:rounded-3xl dark:border-[#1D3B60]"
        >
          <AlwaysLiveVideo src={src} />
        </div>
      ))}
    </div>
  );
}
