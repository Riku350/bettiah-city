import { useApp } from '../contexts/AppContext';
import { useSEO } from '../hooks/useSEO';
import { t } from '../lib/utils';
import { PageHeader } from '../components/SharedUI';
import { VideoGalleryGrid } from '../components/VideoGallerySection';

export function GalleryPage() {
  const { lang } = useApp();

  useSEO({
    title: 'Bettiah City Gallery – Aerial Drone Views | गैलरी',
    description: 'Watch 24×7 looping aerial drone views of Bettiah City, West Champaran, Bihar.',
    path: '/gallery',
  });

  return (
    <div>
      <PageHeader
        eyebrow={t(lang, 'बेतिया शहर · ड्रोन दृश्य', 'Bettiah City · Aerial Views')}
        title={t(lang, 'गैलरी', 'Gallery')}
        subtitle={t(
          lang,
          'बेतिया शहर के 9:16 लाइव लूपिंग ड्रोन दृश्य।',
          'Continuous 24×7 silent 9:16 aerial views of Bettiah City.'
        )}
      />

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <VideoGalleryGrid />
      </div>
    </div>
  );
}
