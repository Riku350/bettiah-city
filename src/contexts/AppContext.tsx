import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import type { Language } from '../types/portal';
import { isFirebaseConfigured, db } from '../lib/firebase';
import { collection, getDocs, doc, getDoc } from 'firebase/firestore';
import liveNewsJson from '../data/liveNewsSnapshot.json';
import liveWeatherJson from '../data/liveWeatherSnapshot.json';
import {
  districtData,
  subdivisionsData,
  blocksData,
  panchayatsData,
  villagesData,
  hamletsData,
  populationRecordsData,
  representativesData,
  electionsData,
  officersData,
  departmentsData,
  policeStationsData,
  cyberCellData,
  helplinesData,
  hospitalsData,
  doctorsData,
  educationData,
  businessData,
  touristPlacesData,
  extraTouristPlaces,
  imagesData,
  bannerSlidesData,
  schemesData,
  newsData,
  dataSourcesData,
  verificationRecordsData,
  reportersData,
  influencersData,
  localSpotsData,
  eventsData,
  personalitiesData,
} from '../data/portalData';

export interface LiveNewsArticle {
  id: string;
  title: string;
  summaryHi: string;
  summaryEn: string;
  categoryKey: string;
  categoryEn: string;
  categoryHi: string;
  sourceName: string;
  sourceUrl: string;
  language: string;
  publishedAt: string;
  isBreaking?: boolean;
  isSensitive?: boolean;
  isOfficial?: boolean;
  verificationStatus: 'verified' | 'pending_verification';
  corroboratedSources?: string[];
  archived?: boolean;
  lastCheckedAt: string;
}

export interface LiveWeather {
  locationEn?: string;
  locationHi?: string;
  temperatureC?: number | null;
  humidityPct?: number | null;
  windSpeedKmh?: number | null;
  weatherCode?: number | null;
  observedAt?: string;
  sourceUrl?: string;
  sourceName?: string;
  lastCheckedAt?: string;
}

export interface PortalStore {
  districts: typeof districtData;
  subdivisions: typeof subdivisionsData;
  blocks: typeof blocksData;
  panchayats: typeof panchayatsData;
  villages: typeof villagesData;
  hamlets: typeof hamletsData;
  population_records: typeof populationRecordsData;
  representatives: typeof representativesData;
  elections: typeof electionsData;
  officers: typeof officersData;
  departments: typeof departmentsData;
  police_stations: typeof policeStationsData;
  cyber_cells: typeof cyberCellData;
  helplines: typeof helplinesData;
  hospitals: typeof hospitalsData;
  doctors: typeof doctorsData;
  schools: typeof educationData;
  colleges: typeof educationData;
  institutions: typeof educationData;
  banks: typeof businessData;
  businesses: typeof businessData;
  tourist_places: typeof touristPlacesData;
  images: typeof imagesData;
  banner_slides: typeof bannerSlidesData;
  government_schemes: typeof schemesData;
  news: typeof newsData;
  live_news: LiveNewsArticle[];
  news_checked_at: string;
  live_weather: LiveWeather;
  reporters: typeof reportersData;
  influencers: typeof influencersData;
  local_spots: typeof localSpotsData;
  events: typeof eventsData;
  personalities: typeof personalitiesData;
  data_sources: typeof dataSourcesData;
  verification_records: typeof verificationRecordsData;
}

const defaultStore: PortalStore = {
  districts: districtData,
  subdivisions: subdivisionsData,
  blocks: blocksData,
  panchayats: panchayatsData,
  villages: villagesData,
  hamlets: hamletsData,
  population_records: populationRecordsData,
  representatives: representativesData,
  elections: electionsData,
  officers: officersData,
  departments: departmentsData,
  police_stations: policeStationsData,
  cyber_cells: cyberCellData,
  helplines: helplinesData,
  hospitals: hospitalsData,
  doctors: doctorsData,
  schools: educationData.filter((e) => e.category.includes('School')),
  colleges: educationData.filter((e) => !e.category.includes('School')),
  institutions: educationData,
  banks: businessData.filter((b) => b.category === 'Bank' || b.category === 'ATM'),
  businesses: businessData,
  tourist_places: [...touristPlacesData, ...extraTouristPlaces],
  images: imagesData,
  banner_slides: bannerSlidesData,
  government_schemes: schemesData,
  news: newsData,
  live_news: (liveNewsJson?.items || []) as LiveNewsArticle[],
  news_checked_at: liveNewsJson?.checkedAt || '',
  live_weather: (liveWeatherJson || {}) as LiveWeather,
  reporters: reportersData,
  influencers: influencersData,
  local_spots: localSpotsData,
  events: eventsData,
  personalities: personalitiesData,
  data_sources: dataSourcesData,
  verification_records: verificationRecordsData,
};

interface AppContextValue {
  lang: Language;
  setLang: (l: Language) => void;
  toggleLang: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  store: PortalStore;
  dataMode: 'firebase-auto' | 'snapshot-auto';
  isLoadingData: boolean;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('bettiah_lang_v2');
      if (saved === 'hi' || saved === 'en') return saved;
      return 'en';
    } catch {
      return 'en';
    }
  });

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem('bettiah_theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return 'light';
    } catch {
      return 'light';
    }
  });

  const [store, setStore] = useState<PortalStore>(defaultStore);
  const [isLoadingData, setIsLoadingData] = useState<boolean>(isFirebaseConfigured);
  const [searchOpen, setSearchOpen] = useState(false);

  const dataMode: 'firebase-auto' | 'snapshot-auto' = isFirebaseConfigured
    ? 'firebase-auto'
    : 'snapshot-auto';

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('bettiah_lang_v2', lang);
    } catch {}
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem('bettiah_theme', theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  // Read-only public sync from Cloud Firestore (populated exclusively by backend Cloud Functions)
  useEffect(() => {
    if (!isFirebaseConfigured || !db) {
      setIsLoadingData(false);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const [newsSnap, repSnap, infSnap, weatherDoc] = await Promise.all([
          getDocs(collection(db!, 'news')),
          getDocs(collection(db!, 'reporters')),
          getDocs(collection(db!, 'influencers')),
          getDoc(doc(db!, 'weather', 'bettiah-current')),
        ]);
        if (cancelled) return;
        setStore((prev) => ({
          ...prev,
          live_news: !newsSnap.empty
            ? (newsSnap.docs
                .map((d) => ({ id: d.id, ...d.data() } as LiveNewsArticle))
                .sort((a, b) => Date.parse(b.publishedAt || '') - Date.parse(a.publishedAt || '')))
            : prev.live_news,
          reporters: !repSnap.empty ? (repSnap.docs.map((d) => ({ id: d.id, ...d.data() })) as any) : prev.reporters,
          influencers: !infSnap.empty ? (infSnap.docs.map((d) => ({ id: d.id, ...d.data() })) as any) : prev.influencers,
          live_weather: weatherDoc.exists() ? (weatherDoc.data() as LiveWeather) : prev.live_weather,
        }));
      } catch (err) {
        console.warn('Firestore read fallback to synced live snapshot:', err);
      } finally {
        if (!cancelled) setIsLoadingData(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const setLang = useCallback((l: Language) => setLangState(l), []);
  const toggleLang = useCallback(() => setLangState((p) => (p === 'hi' ? 'en' : 'hi')), []);
  const toggleTheme = useCallback(() => setTheme((p) => (p === 'light' ? 'dark' : 'light')), []);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      toggleLang,
      theme,
      toggleTheme,
      store,
      dataMode,
      isLoadingData,
      searchOpen,
      setSearchOpen,
    }),
    [lang, setLang, toggleLang, theme, toggleTheme, store, dataMode, isLoadingData, searchOpen]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
