import type { BannerSlide } from '../types/portal';
import { LAST_VERIFIED_DATE } from '../lib/utils';

const NOW = `${LAST_VERIFIED_DATE}T13:40:00.000Z`;

// Single official BETTIAH CITY hero banner (16:9, custom brand artwork supplied by site owner).
export const bannerSlidesData: BannerSlide[] = [
  {
    id: 'bettiah-city-official-banner',
    nameEn: 'BETTIAH CITY – Your District, Our Pride',
    nameHi: 'बेतिया सिटी – आपका जिला, हमारा गौरव',
    altEn: 'BETTIAH CITY official banner featuring Bettiah Raj Palace, Valmiki Tiger, Ashoka Pillar and Gandak Bridge',
    altHi: 'बेतिया सिटी आधिकारिक बैनर — बेतिया राज पैलेस, वाल्मीकि बाघ, अशोक स्तंभ और गंडक पुल',
    imageUrl: '/images/brand/bettiah-city-banner.webp',
    order: 1,
    enabled: true,
    license: 'Site Owner Supplied Artwork',
    objectPosition: 'center',
    sourceUrl: 'https://bettiahcity.in/',
    sourceName: 'BETTIAH CITY / RIKZEN',
    verificationStatus: 'verified',
    lastVerifiedDate: LAST_VERIFIED_DATE,
    updatedAt: NOW,
  },
];
