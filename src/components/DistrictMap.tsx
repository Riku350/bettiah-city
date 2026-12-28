import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { useApp } from '../contexts/AppContext';
import { t } from '../lib/utils';

export function DistrictMap({
  height = '420px',
  focusCoords,
  zoom = 9,
}: {
  height?: string;
  focusCoords?: { lat: number; lng: number };
  zoom?: number;
}) {
  const mapEl = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const { store, lang } = useApp();

  useEffect(() => {
    if (!mapEl.current) return;
    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }

    const center: [number, number] = focusCoords
      ? [focusCoords.lat, focusCoords.lng]
      : [26.98, 84.36];

    const map = L.map(mapEl.current, { scrollWheelZoom: false }).setView(center, zoom);
    mapRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    const makeIcon = (color: string) =>
      L.divIcon({
        className: 'custom-pin',
        html: `<div style="width:14px;height:14px;border-radius:9999px;background:${color};border:2.5px solid #fff;box-shadow:0 2px 6px rgba(23,59,99,0.35);"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });

    store.blocks.forEach((b) => {
      L.marker([b.coordinates.lat, b.coordinates.lng], { icon: makeIcon('#072D5B') })
        .addTo(map)
        .bindPopup(
          `<div style="font-family:inherit;min-width:160px;line-height:1.5;">
            <strong style="font-size:13px;color:#072D5B;">${t(lang, b.nameHi, b.nameEn)}</strong><br/>
            <span style="font-size:11px;color:#4F647C;">${t(lang, b.subdivisionHi, b.subdivisionEn)} · PIN ${b.pinCode}</span><br/>
            <a href="/blocks/${b.slug}" style="font-size:11px;color:#1D7EC9;font-weight:600;text-decoration:underline;">${t(lang, 'प्रखंड प्रोफाइल देखें', 'View Block Profile')} →</a>
          </div>`
        );
    });

    const gmch = store.hospitals.find((h) => h.slug === 'gmch-bettiah');
    if (gmch) {
      L.marker([gmch.coordinates.lat, gmch.coordinates.lng], { icon: makeIcon('#D9362F') })
        .addTo(map)
        .bindPopup(
          `<div style="font-family:inherit;min-width:170px;line-height:1.5;">
            <strong style="font-size:13px;color:#072D5B;">${t(lang, 'जीएमसीएच बेतिया', 'GMCH Bettiah')}</strong><br/>
            <span style="font-size:11px;color:#4F647C;">${gmch.phone}</span><br/>
            <a href="/hospitals/gmch-bettiah" style="font-size:11px;color:#1D7EC9;font-weight:600;text-decoration:underline;">${t(lang, 'अस्पताल विवरण', 'Hospital Profile')} →</a>
          </div>`
        );
    }

    store.tourist_places.forEach((tp) => {
      L.marker([tp.coordinates.lat, tp.coordinates.lng], { icon: makeIcon('#FFC914') })
        .addTo(map)
        .bindPopup(
          `<div style="font-family:inherit;min-width:170px;line-height:1.5;">
            <strong style="font-size:13px;color:#072D5B;">${t(lang, tp.nameHi, tp.nameEn)}</strong><br/>
            <span style="font-size:11px;color:#4F647C;">${t(lang, tp.categoryHi, tp.category)}</span><br/>
            <a href="/tourism/${tp.slug}" style="font-size:11px;color:#1D7EC9;font-weight:600;text-decoration:underline;">${t(lang, 'पर्यटन विवरण', 'Explore Place')} →</a>
          </div>`
        );
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [store.blocks, store.hospitals, store.tourist_places, lang, focusCoords, zoom]);

  return (
    <div className="overflow-hidden rounded-2xl border border-[#DCE7F3] bg-white dark:border-[#1D3B60] dark:bg-[#0D223D]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE7F3] px-4 py-3 text-xs dark:border-[#1D3B60]">
        <span className="font-semibold text-[#072D5B] dark:text-white">
          {t(lang, 'पश्चिम चंपारण इंटरैक्टिव मानचित्र', 'West Champaran Interactive Map')}
        </span>
        <div className="flex flex-wrap items-center gap-3 text-[#4F647C] dark:text-[#9DB8D6]">
          <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#072D5B]" /> {t(lang, '18 प्रखंड', '18 Blocks')}</span>
          <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#D9362F]" /> {t(lang, 'जीएमसीएच', 'GMCH')}</span>
          <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-[#FFC914]" /> {t(lang, 'पर्यटन', 'Tourism')}</span>
        </div>
      </div>
      <div ref={mapEl} style={{ height }} className="w-full bg-[#EBF3FC] dark:bg-[#112B4B]" />
    </div>
  );
}
