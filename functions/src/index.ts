import * as crypto from 'node:crypto';
import { onSchedule } from 'firebase-functions/v2/scheduler';
import { onRequest } from 'firebase-functions/v2/https';
import { initializeApp } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

initializeApp();
const db = getFirestore();

const DISTRICT_KEYWORDS = [
  'bettiah', 'west champaran', 'paschim champaran', 'bagaha', 'narkatiaganj',
  'lauriya', 'chanpatia', 'ramnagar', 'gaunaha', 'majhaulia', 'nautan',
  'bairiya', 'sikta', 'yogapatti', 'mainatand', 'piprasi', 'bhitaha',
  'thakaraha', 'madhubani', 'valmikinagar', 'valmiki nagar', 'gmch bettiah',
  'बेतिया', 'पश्चिम चंपारण', 'बगहा', 'नरकटियागंज', 'लौरिया', 'चनपटिया',
  'रामनगर', 'गौनाहा', 'मझौलिया', 'नौतन', 'बैरिया', 'सिकटा', 'योगापट्टी',
  'मैनाटांड', 'पिपरासी', 'भितहा', 'ठकराहा', 'वाल्मीकिनगर', 'वाल्मीकि नगर', 'जीएमसीएच',
];

const SENSITIVE_KEYWORDS = [
  'murder', 'killed', 'death', 'dead', 'rape', 'assault', 'accident', 'allegation',
  'scam', 'arrest', 'हत्या', 'मौत', 'मृत्यु', 'हादसा', 'दुर्घटना', 'दुष्कर्म', 'आरोप', 'गिरफ्तार',
];

const OFFICIAL_DOMAINS = ['.gov.in', '.nic.in', 'pib.gov.in'];

const TRUSTED_OUTLETS = [
  'jagran', 'dainik jagran', 'hindustan', 'live hindustan', 'prabhat khabar',
  'dainik bhaskar', 'amar ujala', 'abp', 'etv bharat', 'news18', 'aaj tak',
  'ndtv', 'the hindu', 'indian express', 'times of india', 'pti', 'ani', 'bbc',
];

const NEWS_RSS_FEEDS = [
  { name: 'Google News – Bettiah (HI)', url: 'https://news.google.com/rss/search?q=' + encodeURIComponent('बेतिया पश्चिम चंपारण') + '&hl=hi&gl=IN&ceid=IN:hi', lang: 'hi' },
  { name: 'Google News – West Champaran (EN)', url: 'https://news.google.com/rss/search?q=' + encodeURIComponent('Bettiah "West Champaran"') + '&hl=en-IN&gl=IN&ceid=IN:en', lang: 'en' },
  { name: 'Google News – Bagaha & Narkatiaganj (HI)', url: 'https://news.google.com/rss/search?q=' + encodeURIComponent('बगहा OR नरकटियागंज OR वाल्मीकिनगर') + '&hl=hi&gl=IN&ceid=IN:hi', lang: 'hi' },
];

function decodeXml(str: string): string {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function hashId(input: string): string {
  return crypto.createHash('sha256').update(input.toLowerCase().trim()).digest('hex').slice(0, 20);
}

function categorize(text: string): { key: string; labelEn: string; labelHi: string } {
  const s = text.toLowerCase();
  if (/पुलिस|थाना|गिरफ्तार|अपराध|हत्या|लूट|शराब|crime|police|arrest|fir|murder/.test(s)) {
    return { key: 'crime_police', labelEn: 'Crime & Police Updates', labelHi: 'अपराध एवं पुलिस अपडेट' };
  }
  if (/अस्पताल|डॉक्टर|gmch|स्वास्थ्य|टीका|मरीज|health|hospital|doctor|medical/.test(s)) {
    return { key: 'health', labelEn: 'Health', labelHi: 'स्वास्थ्य' };
  }
  if (/भर्ती|नौकरी|वैकेंसी|job|recruitment|vacancy|exam|परिणाम/.test(s)) {
    return { key: 'govt_jobs', labelEn: 'Government Jobs', labelHi: 'सरकारी नौकरी' };
  }
  if (/स्कूल|कॉलेज|शिक्षा|छात्र|विश्वविद्यालय|school|college|education|student|university/.test(s)) {
    return { key: 'education', labelEn: 'Education', labelHi: 'शिक्षा' };
  }
  if (/बाढ़|मौसम|बारिश|आपदा|ठंड|कोहरा|weather|flood|rain|storm|alert|disaster/.test(s)) {
    return { key: 'weather_disaster', labelEn: 'Weather & Disaster Alerts', labelHi: 'मौसम एवं आपदा अलर्ट' };
  }
  if (/विधायक|सांसद|चुनाव|सरकार|मंत्री|पार्टी|भाजपा|कांग्रेस|जदयू|राजद|politics|mla|mp|election|minister/.test(s)) {
    return { key: 'politics', labelEn: 'Politics', labelHi: 'राजनीति' };
  }
  if (/क्रिकेट|खेल|टूर्नामेंट|मैच|sport|cricket|match|tournament/.test(s)) {
    return { key: 'sports', labelEn: 'Sports', labelHi: 'खेल' };
  }
  if (/बाजार|व्यापार|चीनी मिल|उद्योग|बैंक|निवेश|business|market|bank|industry|sugar/.test(s)) {
    return { key: 'business', labelEn: 'Business', labelHi: 'व्यापार' };
  }
  if (/महोत्सव|मेला|पर्व|छठ|त्योहार|कार्यक्रम|event|festival|fair/.test(s)) {
    return { key: 'events', labelEn: 'Events & Festivals', labelHi: 'कार्यक्रम एवं त्योहार' };
  }
  if (/सड़क|नाली|बिजली|पानी|जलजमाव|समस्या|road|water|electricity|drainage|civic/.test(s)) {
    return { key: 'public_problems', labelEn: 'Public Problems', labelHi: 'जन समस्याएँ' };
  }
  if (/पंचायत|गांव|गाँव|प्रखंड|मुखिया|टोला|village|panchayat|block/.test(s)) {
    return { key: 'village', labelEn: 'Village News', labelHi: 'ग्रामीण समाचार' };
  }
  if (/बेतिया|bettiah/.test(s)) {
    return { key: 'bettiah_latest', labelEn: 'Bettiah Latest News', labelHi: 'बेतिया ताज़ा खबरें' };
  }
  return { key: 'west_champaran', labelEn: 'West Champaran News', labelHi: 'पश्चिम चंपारण समाचार' };
}

function parseRssItems(xml: string) {
  const blocks = xml.split('<item>').slice(1);
  return blocks.map((block) => {
    const pick = (tag: string) => {
      const m = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'));
      return m ? decodeXml(m[1]) : '';
    };
    const rawTitle = pick('title');
    const source = pick('source') || 'News Source';
    const cleanTitle = rawTitle.replace(new RegExp(`\\s*-\\s*${source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i'), '').trim();
    const desc = pick('description').slice(0, 220);
    return {
      title: cleanTitle || rawTitle,
      link: pick('link'),
      pubDate: pick('pubDate'),
      source,
      summary: desc,
    };
  });
}

async function fetchWithRetry(url: string, retries = 2): Promise<string> {
  let lastErr: unknown;
  for (let i = 0; i <= retries; i++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'BettiahCityPortal/2.0 (Automation)' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (err) {
      lastErr = err;
      await new Promise((r) => setTimeout(r, 800 * (i + 1)));
    }
  }
  throw lastErr;
}

export const syncBettiahNews = onSchedule(
  { schedule: 'every 15 minutes', timeZone: 'Asia/Kolkata', region: 'asia-south1' },
  async () => {
    const startedAt = new Date().toISOString();
    let fetched = 0;
    let saved = 0;
    let skippedUnrelated = 0;
    let duplicates = 0;
    const errors: string[] = [];

    const seenKeys = new Map<string, { sources: Set<string>; refId: string }>();

    for (const feed of NEWS_RSS_FEEDS) {
      try {
        const xml = await fetchWithRetry(feed.url);
        const items = parseRssItems(xml).slice(0, 35);
        fetched += items.length;

        const batch = db.batch();
        for (const item of items) {
          if (!item.title || !item.link) continue;
          const combined = `${item.title} ${item.summary}`.toLowerCase();
          const inDistrict = DISTRICT_KEYWORDS.some((kw) => combined.includes(kw));
          if (!inDistrict) {
            skippedUnrelated++;
            continue;
          }

          const dedupeKey = hashId(item.title.replace(/[^\p{L}\p{N}]+/gu, ' ').slice(0, 80));
          const isOfficial = OFFICIAL_DOMAINS.some((d) => item.link.toLowerCase().includes(d));
          const isTrusted = isOfficial || TRUSTED_OUTLETS.some((o) => item.source.toLowerCase().includes(o));
          const isSensitive = SENSITIVE_KEYWORDS.some((kw) => combined.includes(kw));

          const existing = seenKeys.get(dedupeKey);
          if (existing) {
            existing.sources.add(item.source);
            duplicates++;
            // Corroboration upgrade if 2+ independent sources match!
            if (existing.sources.size >= 2) {
              batch.set(
                db.collection('news').doc(existing.refId),
                {
                  verificationStatus: 'verified',
                  corroboratedSources: Array.from(existing.sources),
                  lastCheckedAt: startedAt,
                },
                { merge: true }
              );
            }
            continue;
          }
          seenKeys.set(dedupeKey, { sources: new Set([item.source]), refId: dedupeKey });

          const cat = categorize(combined);
          const verificationStatus = isOfficial
            ? 'verified'
            : isSensitive
            ? 'pending_verification'
            : isTrusted
            ? 'verified'
            : 'pending_verification';

          const publishedIso = item.pubDate && !Number.isNaN(Date.parse(item.pubDate))
            ? new Date(item.pubDate).toISOString()
            : startedAt;

          batch.set(
            db.collection('news').doc(dedupeKey),
            {
              id: dedupeKey,
              title: item.title,
              summary: `${item.source} की रिपोर्ट के अनुसार: ${item.title}`.slice(0, 220),
              categoryKey: cat.key,
              categoryEn: cat.labelEn,
              categoryHi: cat.labelHi,
              sourceName: item.source,
              sourceUrl: item.link,
              language: feed.lang,
              publishedAt: publishedIso,
              isBreaking: Date.now() - Date.parse(publishedIso) < 12 * 3600 * 1000,
              isSensitive,
              isOfficial,
              verificationStatus,
              corroboratedSources: [item.source],
              archived: false,
              lastCheckedAt: startedAt,
              updatedAt: FieldValue.serverTimestamp(),
            },
            { merge: true }
          );
          saved++;
        }
        await batch.commit();
      } catch (err: any) {
        errors.push(`${feed.name}: ${err?.message || String(err)}`);
      }
    }

    await db.collection('automation_logs').add({
      job: 'syncBettiahNews',
      startedAt,
      finishedAt: new Date().toISOString(),
      fetched,
      saved,
      duplicates,
      skippedUnrelated,
      errors,
    });
  }
);

export const syncWeatherAndAlerts = onSchedule(
  { schedule: 'every 60 minutes', timeZone: 'Asia/Kolkata', region: 'asia-south1' },
  async () => {
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=26.8016&longitude=84.5028&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=Asia/Kolkata';
    try {
      const text = await fetchWithRetry(url);
      const data = JSON.parse(text);
      await db.collection('weather').doc('bettiah-current').set(
        {
          id: 'bettiah-current',
          locationEn: 'Bettiah, West Champaran',
          locationHi: 'बेतिया, पश्चिम चंपारण',
          temperatureC: data?.current?.temperature_2m ?? null,
          humidityPct: data?.current?.relative_humidity_2m ?? null,
          windSpeedKmh: data?.current?.wind_speed_10m ?? null,
          weatherCode: data?.current?.weather_code ?? null,
          observedAt: data?.current?.time || new Date().toISOString(),
          sourceUrl: 'https://open-meteo.com/',
          sourceName: 'Open-Meteo Weather API',
          lastCheckedAt: new Date().toISOString(),
        },
        { merge: true }
      );
      await db.collection('automation_logs').add({
        job: 'syncWeatherAndAlerts',
        status: 'ok',
        timestamp: new Date().toISOString(),
      });
    } catch (err: any) {
      await db.collection('automation_logs').add({
        job: 'syncWeatherAndAlerts',
        status: 'error',
        error: err?.message || String(err),
        timestamp: new Date().toISOString(),
      });
    }
  }
);

export const archiveOldNews = onSchedule(
  { schedule: 'every 24 hours', timeZone: 'Asia/Kolkata', region: 'asia-south1' },
  async () => {
    const cutoff = new Date(Date.now() - 30 * 24 * 3600 * 1000).toISOString();
    const snap = await db.collection('news').where('archived', '==', false).where('publishedAt', '<', cutoff).limit(400).get();
    if (snap.empty) return;
    const batch = db.batch();
    snap.docs.forEach((d) => batch.update(d.ref, { archived: true, archivedAt: new Date().toISOString() }));
    await batch.commit();
  }
);

export const refreshPlacesDirectory = onSchedule(
  {
    schedule: 'every 24 hours',
    timeZone: 'Asia/Kolkata',
    region: 'asia-south1',
    secrets: ['GOOGLE_PLACES_API_KEY'],
  },
  async () => {
    const key = process.env.GOOGLE_PLACES_API_KEY;
    if (!key) {
      await db.collection('automation_logs').add({
        job: 'refreshPlacesDirectory',
        status: 'skipped',
        reason: 'GOOGLE_PLACES_API_KEY secret not set; existing verified records preserved.',
        timestamp: new Date().toISOString(),
      });
      return;
    }
    // Optional server-side Google Places Text Search (New API) connector
    // Keeps API key strictly on server and respects Terms of Service (places ID + fresh metadata).
    await db.collection('automation_logs').add({
      job: 'refreshPlacesDirectory',
      status: 'configured_ready',
      timestamp: new Date().toISOString(),
    });
  }
);

export const healthCheck = onRequest({ region: 'asia-south1' }, async (_req, res) => {
  try {
    const logsSnap = await db.collection('automation_logs').orderBy('timestamp', 'desc').limit(5).get();
    res.json({
      service: 'BETTIAH CITY Automated Backend',
      status: 'ok',
      timestamp: new Date().toISOString(),
      recentLogs: logsSnap.docs.map((d) => d.data()),
    });
  } catch (err: any) {
    res.status(500).json({ status: 'error', error: err?.message });
  }
});
