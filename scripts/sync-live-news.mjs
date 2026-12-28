import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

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

const TRUSTED_OUTLETS = [
  'jagran', 'dainik jagran', 'hindustan', 'live hindustan', 'prabhat khabar',
  'dainik bhaskar', 'amar ujala', 'abp', 'etv bharat', 'news18', 'aaj tak',
  'ndtv', 'the hindu', 'indian express', 'times of india', 'pti', 'ani', 'bbc',
];

const FEEDS = [
  { name: 'Google News – Bettiah (HI)', url: 'https://news.google.com/rss/search?q=' + encodeURIComponent('बेतिया पश्चिम चंपारण') + '&hl=hi&gl=IN&ceid=IN:hi', lang: 'hi' },
  { name: 'Google News – West Champaran (EN)', url: 'https://news.google.com/rss/search?q=' + encodeURIComponent('Bettiah "West Champaran"') + '&hl=en-IN&gl=IN&ceid=IN:en', lang: 'en' },
  { name: 'Google News – Bagaha & Narkatiaganj (HI)', url: 'https://news.google.com/rss/search?q=' + encodeURIComponent('बगहा OR नरकटियागंज OR वाल्मीकिनगर') + '&hl=hi&gl=IN&ceid=IN:hi', lang: 'hi' },
];

function decodeXml(s) {
  return String(s || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function hashId(s) {
  return crypto.createHash('sha256').update(s.toLowerCase().trim()).digest('hex').slice(0, 16);
}

function categorize(text) {
  const s = text.toLowerCase();
  if (/पुलिस|थाना|गिरफ्तार|अपराध|हत्या|लूट|शराब|crime|police|arrest|fir|murder/.test(s)) return { key: 'crime_police', en: 'Crime & Police Updates', hi: 'अपराध एवं पुलिस अपडेट' };
  if (/अस्पताल|डॉक्टर|gmch|स्वास्थ्य|टीका|मरीज|health|hospital|doctor|medical/.test(s)) return { key: 'health', en: 'Health', hi: 'स्वास्थ्य' };
  if (/भर्ती|नौकरी|वैकेंसी|job|recruitment|vacancy|exam|परिणाम/.test(s)) return { key: 'govt_jobs', en: 'Government Jobs', hi: 'सरकारी नौकरी' };
  if (/स्कूल|कॉलेज|शिक्षा|छात्र|विश्वविद्यालय|school|college|education|student/.test(s)) return { key: 'education', en: 'Education', hi: 'शिक्षा' };
  if (/बाढ़|मौसम|बारिश|आपदा|ठंड|कोहरा|weather|flood|rain|storm|disaster/.test(s)) return { key: 'weather_disaster', en: 'Weather & Disaster Alerts', hi: 'मौसम एवं आपदा अलर्ट' };
  if (/विधायक|सांसद|चुनाव|सरकार|मंत्री|politics|mla|mp|election|minister/.test(s)) return { key: 'politics', en: 'Politics', hi: 'राजनीति' };
  if (/क्रिकेट|खेल|टूर्नामेंट|मैच|sport|cricket|match/.test(s)) return { key: 'sports', en: 'Sports', hi: 'खेल' };
  if (/बाजार|व्यापार|चीनी मिल|उद्योग|बैंक|business|market|bank|industry|sugar/.test(s)) return { key: 'business', en: 'Business', hi: 'व्यापार' };
  if (/महोत्सव|मेला|पर्व|छठ|त्योहार|कार्यक्रम|event|festival|fair/.test(s)) return { key: 'events', en: 'Events & Festivals', hi: 'कार्यक्रम एवं त्योहार' };
  if (/सड़क|नाली|बिजली|पानी|जलजमाव|road|water|electricity|drainage/.test(s)) return { key: 'public_problems', en: 'Public Problems', hi: 'जन समस्याएँ' };
  if (/पंचायत|गांव|गाँव|प्रखंड|मुखिया|village|panchayat|block/.test(s)) return { key: 'village', en: 'Village News', hi: 'ग्रामीण समाचार' };
  if (/बेतिया|bettiah/.test(s)) return { key: 'bettiah_latest', en: 'Bettiah Latest News', hi: 'बेतिया ताज़ा खबरें' };
  return { key: 'west_champaran', en: 'West Champaran News', hi: 'पश्चिम चंपारण समाचार' };
}

function parseRss(xml) {
  return xml.split('<item>').slice(1).map((block) => {
    const pick = (tag) => {
      const m = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'));
      return m ? decodeXml(m[1]) : '';
    };
    const rawTitle = pick('title');
    const source = pick('source') || 'News Source';
    const title = rawTitle.replace(new RegExp(`\\s*-\\s*${source.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i'), '').trim() || rawTitle;
    return { title, link: pick('link'), pubDate: pick('pubDate'), source };
  });
}

async function run() {
  const checkedAt = new Date().toISOString();
  const map = new Map();
  let totalFetched = 0;
  let skippedUnrelated = 0;
  let duplicates = 0;

  for (const feed of FEEDS) {
    try {
      const res = await fetch(feed.url, { headers: { 'User-Agent': 'BettiahCityPortal/2.0' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const xml = await res.text();
      const items = parseRss(xml).slice(0, 35);
      totalFetched += items.length;
      for (const it of items) {
        if (!it.title || !it.link) continue;
        const lower = it.title.toLowerCase();
        if (!DISTRICT_KEYWORDS.some((kw) => lower.includes(kw))) {
          skippedUnrelated++;
          continue;
        }
        const key = hashId(it.title.replace(/[^\p{L}\p{N}]+/gu, ' ').slice(0, 72));
        if (map.has(key)) {
          const prev = map.get(key);
          if (!prev.corroboratedSources.includes(it.source)) {
            prev.corroboratedSources.push(it.source);
            if (prev.corroboratedSources.length >= 2) prev.verificationStatus = 'verified';
          }
          duplicates++;
          continue;
        }
        const isSensitive = SENSITIVE_KEYWORDS.some((kw) => lower.includes(kw));
        const isOfficial = /\.gov\.in|\.nic\.in/i.test(it.link);
        const isTrusted = isOfficial || TRUSTED_OUTLETS.some((o) => it.source.toLowerCase().includes(o));
        const cat = categorize(lower);
        const publishedAt = it.pubDate && !Number.isNaN(Date.parse(it.pubDate)) ? new Date(it.pubDate).toISOString() : checkedAt;
        const ageDays = (Date.now() - Date.parse(publishedAt)) / (24 * 3600 * 1000);
        map.set(key, {
          id: key,
          title: it.title,
          summaryHi: `${it.source} द्वारा प्रकाशित पश्चिम चंपारण समाचार। पूरा विवरण पढ़ने के लिए मूल स्रोत लिंक खोलें।`,
          summaryEn: `Reported by ${it.source} covering West Champaran. Open the original article link for the full report.`,
          categoryKey: cat.key,
          categoryEn: cat.en,
          categoryHi: cat.hi,
          sourceName: it.source,
          sourceUrl: it.link,
          language: feed.lang,
          publishedAt,
          isBreaking: ageDays < 2,
          isSensitive,
          isOfficial,
          verificationStatus: isOfficial ? 'verified' : isSensitive ? 'pending_verification' : isTrusted ? 'verified' : 'pending_verification',
          corroboratedSources: [it.source],
          archived: ageDays > 30,
          lastCheckedAt: checkedAt,
        });
      }
    } catch (err) {
      console.error('Feed error:', feed.name, err.message);
    }
  }

  const newsList = Array.from(map.values()).sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt)).slice(0, 40);

  let weather = null;
  try {
    const wRes = await fetch('https://api.open-meteo.com/v1/forecast?latitude=26.8016&longitude=84.5028&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=Asia/Kolkata');
    const wData = await wRes.json();
    weather = {
      locationEn: 'Bettiah, West Champaran',
      locationHi: 'बेतिया, पश्चिम चंपारण',
      temperatureC: wData?.current?.temperature_2m ?? null,
      humidityPct: wData?.current?.relative_humidity_2m ?? null,
      windSpeedKmh: wData?.current?.wind_speed_10m ?? null,
      weatherCode: wData?.current?.weather_code ?? null,
      observedAt: wData?.current?.time || checkedAt,
      sourceUrl: 'https://open-meteo.com/',
      sourceName: 'Open-Meteo Weather API',
      lastCheckedAt: checkedAt,
    };
  } catch (err) {
    console.error('Weather fetch error:', err.message);
  }

  const outDir = path.resolve(process.cwd(), 'src', 'data');
  fs.writeFileSync(path.join(outDir, 'liveNewsSnapshot.json'), JSON.stringify({ checkedAt, stats: { totalFetched, saved: newsList.length, duplicates, skippedUnrelated }, items: newsList }, null, 2));
  fs.writeFileSync(path.join(outDir, 'liveWeatherSnapshot.json'), JSON.stringify(weather || {}, null, 2));
  console.log(`Synced ${newsList.length} verified/filtered Bettiah news items (${duplicates} dupes merged, ${skippedUnrelated} unrelated skipped) + live weather.`);
}

run();
