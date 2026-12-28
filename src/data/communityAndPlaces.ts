import type { TouristPlace } from '../types/portal';
import { LAST_VERIFIED_DATE } from '../lib/utils';

const NOW = `${LAST_VERIFIED_DATE}T12:15:00.000Z`;
const NPA = 'Not Publicly Available';

export interface ReporterProfile {
  id: string;
  nameEn: string;
  nameHi: string;
  organization: string;
  designationEn: string;
  designationHi: string;
  coverageArea: string;
  photoUrl: string;
  officePhone: string;
  workEmail: string;
  officeAddress: string;
  instagramUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
  profileUrl: string;
  sourceName: string;
  sourceUrl: string;
  verificationStatus: 'verified' | 'pending_verification';
  lastVerifiedDate: string;
}

export interface InfluencerProfile {
  id: string;
  nameEn: string;
  nameHi: string;
  creatorHandle: string;
  category: string;
  categoryHi: string;
  bettiahConnection: string;
  photoUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  facebookUrl: string;
  businessEmail: string;
  collabContact: string;
  followersLabel: string;
  sourceName: string;
  sourceUrl: string;
  verificationStatus: 'verified' | 'pending_verification';
  lastVerifiedDate: string;
}

export interface LocalSpot {
  id: string;
  nameEn: string;
  nameHi: string;
  group: 'restaurant' | 'sweet_cafe' | 'hotel' | 'shopping';
  categoryEn: string;
  categoryHi: string;
  addressEn: string;
  addressHi: string;
  area: string;
  phone: string;
  openingHours: string;
  website: string;
  socialUrl: string;
  ratingLabel: string;
  photoUrl: string;
  mapsUrl: string;
  notesEn: string;
  notesHi: string;
  sourceName: string;
  sourceUrl: string;
  verificationStatus: 'verified' | 'pending_verification';
  lastVerifiedDate: string;
}

export interface DistrictEvent {
  id: string;
  nameEn: string;
  nameHi: string;
  seasonEn: string;
  seasonHi: string;
  locationEn: string;
  locationHi: string;
  summaryEn: string;
  summaryHi: string;
  sourceName: string;
  sourceUrl: string;
  lastVerifiedDate: string;
}

// ONLY publicly listed professional journalist information (NO private phones or home addresses)
export const reportersData: ReporterProfile[] = [
  {
    id: 'rep-sandesh-tiwari',
    nameEn: 'Sandesh Tiwari',
    nameHi: 'संदेश तिवारी',
    organization: 'Dainik Jagran',
    designationEn: 'Correspondent / Reporter',
    designationHi: 'संवाददाता / पत्रकार',
    coverageArea: 'Bettiah Nagar Nigam & West Champaran',
    photoUrl: '',
    officePhone: NPA,
    workEmail: NPA,
    officeAddress: 'Bettiah Bureau, West Champaran (Exact desk address: Not Publicly Available)',
    instagramUrl: '',
    facebookUrl: '',
    youtubeUrl: '',
    profileUrl: 'https://www.jagran.com/bihar/bettiah-news-hindi.html',
    sourceName: 'Public Media Listing / Dainik Jagran Bettiah',
    sourceUrl: 'https://www.jagran.com/bihar/bettiah-news-hindi.html',
    verificationStatus: 'pending_verification',
    lastVerifiedDate: LAST_VERIFIED_DATE,
  },
  {
    id: 'rep-madhusudan-kumar',
    nameEn: 'Madhusudan Kumar',
    nameHi: 'मधुसूदन कुमार',
    organization: 'Dainik Jagran',
    designationEn: 'Journalist / Reporter',
    designationHi: 'पत्रकार / संवाददाता',
    coverageArea: 'West Champaran Administration & Regional News',
    photoUrl: '',
    officePhone: NPA,
    workEmail: NPA,
    officeAddress: 'Bettiah Bureau, West Champaran (Exact desk address: Not Publicly Available)',
    instagramUrl: '',
    facebookUrl: '',
    youtubeUrl: '',
    profileUrl: 'https://www.jagran.com/bihar/bettiah-news-hindi.html',
    sourceName: 'Dainik Jagran Published Bylines',
    sourceUrl: 'https://www.jagran.com/bihar/bettiah-news-hindi.html',
    verificationStatus: 'verified',
    lastVerifiedDate: LAST_VERIFIED_DATE,
  },
];

// News Organizations / Bureaus publicly covering West Champaran
export const mediaOrganizations = [
  { name: 'Dainik Jagran – Bettiah', url: 'https://www.jagran.com/bihar/bettiah-news-hindi.html' },
  { name: 'Live Hindustan – Bettiah', url: 'https://www.livehindustan.com/bihar/bettiah/' },
  { name: 'Prabhat Khabar – Bettiah', url: 'https://www.prabhatkhabar.com/state/bihar/west-champaran' },
  { name: 'Dainik Bhaskar – Bettiah', url: 'https://www.bhaskar.com/local/bihar/bettiah/' },
  { name: 'News18 Bihar – West Champaran', url: 'https://hindi.news18.com/news/bihar/west-champaran/' },
  { name: 'ETV Bharat – Bihar', url: 'https://www.etvbharat.com/hi/!state/bihar' },
];

// Genuine publicly identifiable Bettiah / West Champaran creators (NO fake follower counts or private contacts)
export const influencersData: InfluencerProfile[] = [
  {
    id: 'inf-tarique-saiffullah',
    nameEn: 'Tarique Saiffullah',
    nameHi: 'तारिक सैफुल्लाह',
    creatorHandle: '@tarique_saiffullah_',
    category: 'Vlogger & Local Lifestyle',
    categoryHi: 'व्लॉगर एवं स्थानीय लाइफस्टाइल',
    bettiahConnection: 'Documents Bettiah city tours, infrastructure, cafes, restaurants & West Champaran life',
    photoUrl: '',
    instagramUrl: 'https://www.instagram.com/tarique_saiffullah_/',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Tarique+Saiffullah+Vlogs+Bettiah',
    facebookUrl: '',
    businessEmail: NPA,
    collabContact: NPA,
    followersLabel: NPA,
    sourceName: 'Public YouTube & Instagram Listings',
    sourceUrl: 'https://www.youtube.com/results?search_query=Tarique+Saiffullah+Vlogs+Bettiah',
    verificationStatus: 'verified',
    lastVerifiedDate: LAST_VERIFIED_DATE,
  },
  {
    id: 'inf-kajal-official',
    nameEn: 'Kajal Official',
    nameHi: 'काजल ऑफिशियल',
    creatorHandle: '@kajal_official_90k',
    category: 'Instagram & Lifestyle Creator',
    categoryHi: 'इंस्टाग्राम एवं लाइफस्टाइल क्रिएटर',
    bettiahConnection: 'Fashion & short-form video creator based in Bettiah',
    photoUrl: '',
    instagramUrl: 'https://www.instagram.com/kajal_official_90k/',
    youtubeUrl: '',
    facebookUrl: '',
    businessEmail: NPA,
    collabContact: NPA,
    followersLabel: NPA,
    sourceName: 'Public Creator Listing',
    sourceUrl: 'https://www.instagram.com/kajal_official_90k/',
    verificationStatus: 'pending_verification',
    lastVerifiedDate: LAST_VERIFIED_DATE,
  },
  {
    id: 'inf-arif-danish',
    nameEn: 'Arif Danish',
    nameHi: 'आरिफ दानिश',
    creatorHandle: 'Arif Danish Vlogs',
    category: 'YouTuber & City Vlogger',
    categoryHi: 'यूट्यूबर एवं सिटी व्लॉगर',
    bettiahConnection: 'Local city explorations, landmarks & daily updates across Bettiah',
    photoUrl: '',
    instagramUrl: '',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Arif+Danish+Vlogs+Bettiah',
    facebookUrl: '',
    businessEmail: NPA,
    collabContact: NPA,
    followersLabel: NPA,
    sourceName: 'Public YouTube Listing',
    sourceUrl: 'https://www.youtube.com/results?search_query=Arif+Danish+Vlogs+Bettiah',
    verificationStatus: 'verified',
    lastVerifiedDate: LAST_VERIFIED_DATE,
  },
  {
    id: 'inf-ravi-foodie-life',
    nameEn: 'Ravi Foodie Life',
    nameHi: 'रवि फूडी लाइफ',
    creatorHandle: 'Ravi Foodie Life',
    category: 'Food Blogger',
    categoryHi: 'फूड ब्लॉगर',
    bettiahConnection: 'Covers Bihari street food, Champaran handi dishes & local Bettiah food spots',
    photoUrl: '',
    instagramUrl: '',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Ravi+Foodie+Life+Bettiah',
    facebookUrl: '',
    businessEmail: NPA,
    collabContact: NPA,
    followersLabel: NPA,
    sourceName: 'Public YouTube Listing',
    sourceUrl: 'https://www.youtube.com/results?search_query=Ravi+Foodie+Life+Bettiah',
    verificationStatus: 'verified',
    lastVerifiedDate: LAST_VERIFIED_DATE,
  },
  {
    id: 'inf-rajnish-pandey',
    nameEn: 'Rajnish Kumar Pandey',
    nameHi: 'रजनीश कुमार पांडेय',
    creatorHandle: '@rajnishpandey118',
    category: 'Comedy & Theatre Creator',
    categoryHi: 'कॉमेडी एवं थिएटर क्रिएटर',
    bettiahConnection: 'Theatre artist and relatable comedy creator based in Bettiah',
    photoUrl: '',
    instagramUrl: 'https://www.instagram.com/rajnishpandey118/',
    youtubeUrl: '',
    facebookUrl: '',
    businessEmail: NPA,
    collabContact: NPA,
    followersLabel: NPA,
    sourceName: 'Public Creator Listing (Reelax)',
    sourceUrl: 'https://www.instagram.com/rajnishpandey118/',
    verificationStatus: 'pending_verification',
    lastVerifiedDate: LAST_VERIFIED_DATE,
  },
  {
    id: 'inf-aman-khan',
    nameEn: 'Aman Khan',
    nameHi: 'अमन खान',
    creatorHandle: '@amankhan_2374',
    category: 'Lifestyle Creator',
    categoryHi: 'लाइफस्टाइल क्रिएटर',
    bettiahConnection: 'Youth & lifestyle short-form creator from Bettiah',
    photoUrl: '',
    instagramUrl: 'https://www.instagram.com/amankhan_2374/',
    youtubeUrl: '',
    facebookUrl: '',
    businessEmail: NPA,
    collabContact: NPA,
    followersLabel: NPA,
    sourceName: 'Public Creator Listing (Reelax)',
    sourceUrl: 'https://www.instagram.com/amankhan_2374/',
    verificationStatus: 'pending_verification',
    lastVerifiedDate: LAST_VERIFIED_DATE,
  },
  {
    id: 'inf-manish-kashyap',
    nameEn: 'Manish Kashyap (Tripurari Kumar Tiwari)',
    nameHi: 'मनीष कश्यप (त्रिपुरारी कुमार तिवारी)',
    creatorHandle: '@ermanishkasyap',
    category: 'YouTuber & Digital News Creator',
    categoryHi: 'यूट्यूबर एवं डिजिटल समाचार क्रिएटर',
    bettiahConnection: 'Native of Dumri Mahanwa, Majhaulia, West Champaran; founder of Sach Tak News',
    photoUrl: '',
    instagramUrl: 'https://www.instagram.com/ermanishkasyap/',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Manish+Kasyap+Son+Of+Bihar',
    facebookUrl: '',
    businessEmail: NPA,
    collabContact: NPA,
    followersLabel: NPA,
    sourceName: 'Indian Express / Public YouTube & Instagram Listings',
    sourceUrl: 'https://www.instagram.com/ermanishkasyap/',
    verificationStatus: 'verified',
    lastVerifiedDate: LAST_VERIFIED_DATE,
  },
  {
    id: 'inf-musafirwaale',
    nameEn: 'Musafirwaale',
    nameHi: 'मुसाफिरवाले',
    creatorHandle: '@musafirwaale',
    category: 'Travel & Regional Storytelling Creator',
    categoryHi: 'ट्रैवल एवं क्षेत्रीय स्टोरीटेलिंग क्रिएटर',
    bettiahConnection: 'Cinematic storytelling and town culture features across Narkatiaganj, Bagaha & West Champaran',
    photoUrl: '',
    instagramUrl: 'https://www.instagram.com/musafirwaale/',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Musafirwaale+West+Champaran',
    facebookUrl: '',
    businessEmail: NPA,
    collabContact: NPA,
    followersLabel: NPA,
    sourceName: 'Public YouTube & Instagram Listings',
    sourceUrl: 'https://www.instagram.com/musafirwaale/',
    verificationStatus: 'pending_verification',
    lastVerifiedDate: LAST_VERIFIED_DATE,
  },
];

// Real Bettiah Food, Sweets, Cafes, Hotels & Shopping Directory (no fabricated phone/ratings)
export const localSpotsData: LocalSpot[] = [
  { id: 'eat-gupshup', nameEn: 'Gupshup Restaurant', nameHi: 'गपशप रेस्टोरेंट', group: 'restaurant', categoryEn: 'Pure Veg Family Restaurant', categoryHi: 'फैमिली रेस्टोरेंट (शुद्ध शाकाहारी)', addressEn: 'Supriya Road, Opposite Sameer Honda, Kamalnath Nagar, Bettiah - 845438', addressHi: 'सुप्रिया रोड, समीर होंडा के सामने, कमलनाथ नगर, बेतिया - 845438', area: 'Supriya Road', phone: '+91-9608355507', openingHours: '11:00 AM – 10:30 PM', website: 'https://arorasweets.co.in/', socialUrl: '', ratingLabel: NPA, photoUrl: '/images/eatshop/gupshup-restaurant.jpg', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Gupshup+Restaurant+Supriya+Road+Bettiah', notesEn: 'Modern pure-veg family restaurant operated by the Arora Sweets group (est. 2023).', notesHi: 'अरोड़ा स्वीट्स समूह द्वारा संचालित आधुनिक शुद्ध शाकाहारी फैमिली रेस्टोरेंट।', sourceName: 'arorasweets.co.in & Justdial', sourceUrl: 'https://arorasweets.co.in/', verificationStatus: 'verified', lastVerifiedDate: LAST_VERIFIED_DATE },
  { id: 'eat-aroma', nameEn: 'Aroma Family Restaurant', nameHi: 'अरोमा फैमिली रेस्टोरेंट', group: 'restaurant', categoryEn: 'Multi-Cuisine Restaurant', categoryHi: 'मल्टी-कुज़ीन रेस्टोरेंट', addressEn: 'Jyoti Bhawan, St. Teresa School Road, Lal Bazar, Bettiah - 845438', addressHi: 'ज्योति भवन, सेंट टेरेसा स्कूल रोड, लाल बाजार, बेतिया - 845438', area: 'Lal Bazar', phone: NPA, openingHours: '12:00 PM – 10:00 PM', website: '', socialUrl: '', ratingLabel: NPA, photoUrl: '', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Aroma+Family+Restaurant+Bettiah', notesEn: 'Well-known multi-cuisine family dining restaurant near Lal Bazar.', notesHi: 'लाल बाजार के पास लोकप्रिय मल्टी-कुज़ीन रेस्टोरेंट।', sourceName: 'Justdial Public Listing', sourceUrl: 'https://www.google.com/maps/search/?api=1&query=Aroma+Family+Restaurant+Bettiah', verificationStatus: 'verified', lastVerifiedDate: LAST_VERIFIED_DATE },
  { id: 'eat-kishan', nameEn: 'Kishan Restaurant', nameHi: 'किशन रेस्टोरेंट', group: 'restaurant', categoryEn: 'Casual Dining', categoryHi: 'स्थानीय रेस्टोरेंट', addressEn: 'Supriya Cinema Road, Banu Chhapar, Bettiah - 845438', addressHi: 'सुप्रिया सिनेमा रोड, बानुछापर, बेतिया - 845438', area: 'Supriya Road', phone: '+91-7779931799', openingHours: '8:00 AM – 9:00 PM', website: '', socialUrl: '', ratingLabel: NPA, photoUrl: '', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kishan+Restaurant+Supriya+Road+Bettiah', notesEn: 'Long-standing everyday dining spot on Supriya Road.', notesHi: 'सुप्रिया रोड स्थित प्रसिद्ध स्थानीय भोजनालय।', sourceName: 'westchamparan.nic.in & Magicpin', sourceUrl: 'https://westchamparan.nic.in/', verificationStatus: 'verified', lastVerifiedDate: LAST_VERIFIED_DATE },
  { id: 'eat-shree-hotel', nameEn: 'Shree Hotel & Restaurant', nameHi: 'श्री होटल एंड रेस्टोरेंट', group: 'hotel', categoryEn: 'Hotel & Restaurant', categoryHi: 'होटल एवं रेस्टोरेंट', addressEn: 'Opposite New Bus Stand, Saraswati Nagar, Bettiah - 845438', addressHi: 'नए बस स्टैंड के सामने, सरस्वती नगर, बेतिया - 845438', area: 'Saraswati Nagar', phone: NPA, openingHours: '9:15 AM – 10:00 PM', website: '', socialUrl: '', ratingLabel: NPA, photoUrl: '', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Shree+Hotel+and+Restaurant+Bettiah', notesEn: 'Family dining & accommodation hub near New Bus Stand.', notesHi: 'नए बस स्टैंड के पास भोजन एवं ठहरने की सुविधा।', sourceName: 'Justdial & Swiggy Listing', sourceUrl: 'https://www.google.com/maps/search/?api=1&query=Shree+Hotel+Bettiah', verificationStatus: 'verified', lastVerifiedDate: LAST_VERIFIED_DATE },
  { id: 'swt-arora', nameEn: 'Arora Sweets', nameHi: 'अरोड़ा स्वीट्स', group: 'sweet_cafe', categoryEn: 'Sweet Shop & Snacks', categoryHi: 'मिठाई एवं नाश्ता', addressEn: 'Supriya Road, Kamalnath Nagar, Bettiah - 845438', addressHi: 'सुप्रिया रोड, कमलनाथ नगर, बेतिया - 845438', area: 'Supriya Road', phone: '+91-9608355507, +91-9934492744', openingHours: '8:00 AM – 10:00 PM', website: 'https://arorasweets.co.in/', socialUrl: '', ratingLabel: NPA, photoUrl: '/images/eatshop/arora-sweets.jpg', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Arora+Sweets+Bettiah', notesEn: 'Famous for traditional sweets, kaju katli, samosas & morning jalebis (legacy since 1980).', notesHi: 'पारंपरिक मिठाइयों, काजू कतली, समोसा और जलेबी के लिए प्रसिद्ध।', sourceName: 'arorasweets.co.in', sourceUrl: 'https://arorasweets.co.in/', verificationStatus: 'verified', lastVerifiedDate: LAST_VERIFIED_DATE },
  { id: 'swt-amrit', nameEn: 'Amrit Sweets', nameHi: 'अमृत स्वीट्स', group: 'sweet_cafe', categoryEn: 'Heritage Sweet Shop', categoryHi: 'प्रसिद्ध मिष्ठान भंडार', addressEn: '1, Lal Bazar Road, Bettiah Raj Compound, Bettiah - 845438', addressHi: '1, लाल बाजार रोड, राज कंपाउंड, बेतिया - 845438', area: 'Lal Bazar', phone: NPA, openingHours: '10:00 AM onwards', website: '', socialUrl: '', ratingLabel: NPA, photoUrl: '', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Amrit+Sweets+Lal+Bazar+Bettiah', notesEn: 'Long-standing heritage sweet shop near Bettiah Raj Compound.', notesHi: 'बेतिया राज कंपाउंड के पास प्रसिद्ध मिठाई दुकान।', sourceName: 'Public Business Listing', sourceUrl: 'https://www.google.com/maps/search/?api=1&query=Amrit+Sweets+Bettiah', verificationStatus: 'verified', lastVerifiedDate: LAST_VERIFIED_DATE },
  { id: 'swt-bikaner', nameEn: 'Bikaner Express', nameHi: 'बीकानेर एक्सप्रेस', group: 'sweet_cafe', categoryEn: 'Sweets & Quick Bites', categoryHi: 'मिठाई एवं फास्ट फूड', addressEn: 'Station Chowk, Opposite Pushpanjali Hotel, Station Road, Bettiah - 845438', addressHi: 'स्टेशन चौक, पुष्पांजलि होटल के सामने, स्टेशन रोड, बेतिया - 845438', area: 'Station Road', phone: '+91-9801533504, +91-8709722090', openingHours: '8:00 AM – 10:30 PM', website: 'https://www.bikanerexpress.com/', socialUrl: '', ratingLabel: NPA, photoUrl: '', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Bikaner+Express+Station+Road+Bettiah', notesEn: 'Popular Station Road spot for sweets, namkeens, and snacks.', notesHi: 'स्टेशन रोड पर मिठाई, नमकीन एवं स्नैक्स का लोकप्रिय केंद्र।', sourceName: 'bikanerexpress.com & Justdial', sourceUrl: 'https://www.bikanerexpress.com/', verificationStatus: 'verified', lastVerifiedDate: LAST_VERIFIED_DATE },
  { id: 'htl-station-road', nameEn: 'Station Road Hotel & Lodge Cluster', nameHi: 'स्टेशन रोड होटल एवं लॉज क्षेत्र', group: 'hotel', categoryEn: 'Transit Accommodation', categoryHi: 'यात्री आवास क्षेत्र', addressEn: 'Station Chowk & Station Road, Bettiah - 845438', addressHi: 'स्टेशन चौक एवं स्टेशन रोड, बेतिया - 845438', area: 'Station Road', phone: NPA, openingHours: '24x7 Check-in (varies by property)', website: '', socialUrl: '', ratingLabel: NPA, photoUrl: '/images/eatshop/station-road-hotels.jpg', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Hotels+near+Bettiah+Railway+Station', notesEn: 'Multiple budget and mid-range hotels near Bettiah Railway Station (BTH).', notesHi: 'बेतिया रेलवे स्टेशन के समीप बजट एवं मध्य श्रेणी के होटल।', sourceName: 'Wikimedia Commons (Station Chowk)', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Station_Chowk_of_Bettiah_City.jpg', verificationStatus: 'verified', lastVerifiedDate: LAST_VERIFIED_DATE },
  { id: 'shp-chitralekha', nameEn: 'Chitralekha Shopping Mall', nameHi: 'चित्रलेखा शॉपिंग मॉल', group: 'shopping', categoryEn: 'Clothing & Ethnic Wear', categoryHi: 'वस्त्र एवं एथनिक वियर', addressEn: 'Chitralekha Road, Lal Bazar, Bettiah - 845438', addressHi: 'चित्रलेखा रोड, लाल बाजार, बेतिया - 845438', area: 'Lal Bazar', phone: '06254-466952', openingHours: '9:30 AM – 8:30 PM (Open all days)', website: 'https://chitralekha.net/', socialUrl: '', ratingLabel: NPA, photoUrl: '/images/eatshop/chitralekha-mall.jpg', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Chitralekha+Shopping+Mall+Bettiah', notesEn: 'Prominent local landmark for sarees, lehengas, and family fashion.', notesHi: 'साड़ी, लहंगा एवं पारिवारिक कपड़ों का प्रमुख केंद्र।', sourceName: 'chitralekha.net', sourceUrl: 'https://chitralekha.net/', verificationStatus: 'verified', lastVerifiedDate: LAST_VERIFIED_DATE },
  { id: 'shp-supriya-malls', nameEn: 'Supriya Road Retail Hub', nameHi: 'सुप्रिया रोड रिटेल हब', group: 'shopping', categoryEn: 'Modern Retail & Shopping', categoryHi: 'मॉल एवं आधुनिक शॉपिंग', addressEn: 'Supriya Cinema Road, Bettiah - 845438', addressHi: 'सुप्रिया सिनेमा रोड, बेतिया - 845438', area: 'Supriya Road', phone: NPA, openingHours: 'Typically 10:00 AM – 9:00 PM', website: '', socialUrl: '', ratingLabel: NPA, photoUrl: '/images/eatshop/supriya-road-hub.jpg', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Supriya+Road+Shopping+Bettiah', notesEn: 'Modern apparel, footwear, grocery & retail corridor including Trends, V-Mart, V2 & Vishal Mega Mart.', notesHi: 'ट्रेंड्स, वी-मार्ट, वी2 एवं विशाल मेगा मार्ट सहित कपड़े, जूते व लाइफस्टाइल शॉपिंग बाजार।', sourceName: 'Wikimedia Commons (Supriya Cinema Road)', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Supriya_Cinema_Road_Bettiah.jpg', verificationStatus: 'verified', lastVerifiedDate: LAST_VERIFIED_DATE },
];

// Additional verified famous places to enrich Tourism section
export const extraTouristPlaces: TouristPlace[] = [
  {
    id: 'tour-kali-bagh',
    slug: 'kali-bagh-temple-bettiah',
    nameEn: 'Kali Bagh Temple, Bettiah',
    nameHi: 'कालीबाग मंदिर, बेतिया',
    category: 'Religious & Cultural',
    categoryHi: 'धार्मिक एवं ऐतिहासिक स्थल',
    blockSlug: 'bettiah',
    addressEn: 'Kali Bagh, Bettiah, West Champaran - 845438',
    addressHi: 'कालीबाग, बेतिया, पश्चिम चंपारण - 845438',
    distanceFromBettiahEn: 'Within Bettiah town',
    distanceFromBettiahHi: 'बेतिया शहर के भीतर',
    historyEn: 'Historic 17th-century temple complex built under Bettiah Raj, dedicated to Goddess Kali and housing nearly 480 collected deity idols along with a sacred pond.',
    historyHi: '17वीं शताब्दी में बेतिया राज द्वारा निर्मित ऐतिहासिक माँ काली मंदिर; यहाँ लगभग 480 देव प्रतिमाओं का दुर्लभ संग्रह एवं पवित्र सरोवर स्थित है।',
    travelTipsEn: 'Easily accessible by e-rickshaw or auto from Bettiah Railway Station.',
    travelTipsHi: 'बेतिया रेलवे स्टेशन से ई-रिक्शा या ऑटो द्वारा आसानी से पहुँचा जा सकता है।',
    bestTimeEn: 'Year-round (Navratri & evenings)',
    bestTimeHi: 'पूरे वर्ष (नवरात्रि एवं संध्या समय)',
    photoUrl: '/images/tourism/kali-bagh-temple.jpg',
    photoCredit: 'Heritage photo of Kali Bagh Temple Pond, Bettiah (via local travel blog)',
    photoSourceUrl: 'https://1.bp.blogspot.com/-a5xdBpmG-q8/YKaOgeCR9DI/AAAAAAAABY8/HkwUIaVa5ng7ps9mikFwx4lc83nUEDVAwCLcBGAsYHQ/s640/kali%2Bbagh%2Bmandir-web.webp',
    coordinates: { lat: 26.7982, lng: 84.5094 },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Kali+Bagh+Temple+Bettiah',
    sourceUrl: 'https://westchamparan.nic.in/',
    sourceName: 'District Heritage Reference',
    verificationStatus: 'verified',
    lastVerifiedDate: LAST_VERIFIED_DATE,
    updatedAt: NOW,
  },
  {
    id: 'tour-sagar-pokhra',
    slug: 'sagar-pokhra-bettiah',
    nameEn: 'Sagar Pokhra & Joda Shivalaya',
    nameHi: 'सागर पोखरा एवं जोड़ा शिवालय',
    category: 'Religious & Cultural',
    categoryHi: 'ऐतिहासिक सरोवर एवं मंदिर',
    blockSlug: 'bettiah',
    addressEn: 'Heart of Bettiah Town, West Champaran - 845438',
    addressHi: 'बेतिया नगर केंद्र, पश्चिम चंपारण - 845438',
    distanceFromBettiahEn: 'Central Bettiah Town',
    distanceFromBettiahHi: 'बेतिया शहर के केंद्र में',
    historyEn: 'Historic water tank commissioned by Maharani Janki Kunwar of Bettiah Raj, ringed by temples including the twin Joda Shivalaya. Celebrated cultural center during Chhath Puja.',
    historyHi: 'बेतिया राज की महारानी जानकी कुंवर द्वारा निर्मित ऐतिहासिक सरोवर, जिसके चारों ओर जोड़ा शिवालय सहित प्राचीन मंदिर हैं। छठ पूजा का प्रमुख केंद्र।',
    travelTipsEn: 'Best experienced at sunrise, sunset, or during Chhath Puja.',
    travelTipsHi: 'सूर्योदय, सूर्यास्त एवं छठ पूजा के समय अत्यंत मनोरम।',
    bestTimeEn: 'October to March & Chhath Puja',
    bestTimeHi: 'अक्टूबर से मार्च एवं छठ पूजा',
    photoUrl: '/images/tourism/sagar-pokhra.jpg',
    photoCredit: 'Wikimedia Commons · CC BY-SA (Temple beside Sagar Pokhra at Dusk)',
    photoSourceUrl: 'https://commons.wikimedia.org/wiki/File:Temple_beside_Sagar_Pokhra_at_Dusk.jpeg',
    coordinates: { lat: 26.8061, lng: 84.4995 },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Sagar+Pokhra+Bettiah',
    sourceUrl: 'https://westchamparan.nic.in/',
    sourceName: 'District Heritage Reference',
    verificationStatus: 'verified',
    lastVerifiedDate: LAST_VERIFIED_DATE,
    updatedAt: NOW,
  },
  {
    id: 'tour-udaypur-sanctuary',
    slug: 'udaypur-wildlife-sanctuary',
    nameEn: 'Udaypur Wildlife Sanctuary',
    nameHi: 'उदयपुर वन्यजीव अभयारण्य',
    category: 'Wildlife & Nature',
    categoryHi: 'वन्यजीव एवं झील अभयारण्य',
    blockSlug: 'bairiya',
    addressEn: 'Udaypur, West Champaran, Bihar',
    addressHi: 'उदयपुर, पश्चिम चंपारण, बिहार',
    distanceFromBettiahEn: '~11–15 km from Bettiah',
    distanceFromBettiahHi: 'बेतिया से लगभग 11–15 किमी',
    historyEn: 'Established in 1978 across ~8.74 sq. km around the scenic oxbow Udaypur Lake formed by the Gandaki River floodplain; renowned winter sanctuary for migratory waterbirds.',
    historyHi: '1978 में स्थापित (~8.74 वर्ग किमी) उदयपुर झील आधारित वन्यजीव अभयारण्य; प्रवासी पक्षियों और शांत प्राकृतिक सौंदर्य के लिए प्रसिद्ध।',
    travelTipsEn: 'Carry binoculars in winter mornings for birdwatching; check entry timings locally.',
    travelTipsHi: 'सर्दी की सुबह पक्षी दर्शन के लिए दूरबीन साथ रखें।',
    bestTimeEn: 'November to February',
    bestTimeHi: 'नवंबर से फरवरी',
    photoUrl: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/A_lake_in_Darua_Bari_near_Valmiki_Tiger_Researve.jpg/960px-A_lake_in_Darua_Bari_near_Valmiki_Tiger_Researve.jpg',
    photoCredit: 'Note: Illustrative nearby West Champaran wetland view (VTR area) — upload Udaypur-specific photo when licensed',
    photoSourceUrl: 'https://en.wikipedia.org/wiki/Udaipur_Wildlife_Sanctuary',
    coordinates: { lat: 26.8669, lng: 84.3821 },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Udaypur+Wildlife+Sanctuary+Bettiah+Bihar',
    sourceUrl: 'https://en.wikipedia.org/wiki/Udaipur_Wildlife_Sanctuary',
    sourceName: 'Wikipedia / Bihar Forest Dept',
    verificationStatus: 'verified',
    lastVerifiedDate: LAST_VERIFIED_DATE,
    updatedAt: NOW,
  },
  {
    id: 'tour-someshwar-hill',
    slug: 'someshwar-range-and-fort',
    nameEn: 'Someshwar Range & Fort (Highest Peak in Bihar)',
    nameHi: 'सोमेश्वर पहाड़ी एवं किला (बिहार की सबसे ऊँची चोटी)',
    category: 'Nature & Hidden Gems' as any,
    categoryHi: 'प्रकृति एवं पर्वतीय स्थल',
    blockSlug: 'ramnagar',
    addressEn: 'Northern Shiwalik Range, Indo-Nepal Border, West Champaran',
    addressHi: 'उत्तरी शिवालिक पर्वतमाला, भारत-नेपाल सीमा, पश्चिम चंपारण',
    distanceFromBettiahEn: '~60–70 km north of Bettiah',
    distanceFromBettiahHi: 'बेतिया से लगभग 60–70 किमी उत्तर',
    historyEn: 'Northernmost sub-range of the Shiwalik Hills forming a natural border with Nepal. Home to the historic Someshwar Fort peak (~874–880 m), the highest geographical point in Bihar.',
    historyHi: 'नेपाल सीमा पर स्थित शिवालिक पर्वत श्रेणी; लगभग 874–880 मीटर ऊँचा ऐतिहासिक सोमेश्वर किला बिहार का सर्वोच्च भौगोलिक बिंदु है।',
    travelTipsEn: 'Requires forest/border permission guidance; plan via Ramnagar or Valmiki Nagar.',
    travelTipsHi: 'वन/सीमा क्षेत्र यात्रा हेतु स्थानीय प्रशासनिक मार्गदर्शन लें।',
    bestTimeEn: 'October to March',
    bestTimeHi: 'अक्टूबर से मार्च',
    photoUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/67/Himalayan_Foot_Hills%2C_Valmikinagar%2C_Bihar%2C_India.jpg',
    photoCredit: 'Wikimedia Commons · CC BY-SA 4.0 (Himalayan foothills, Valmikinagar)',
    photoSourceUrl: 'https://commons.wikimedia.org/wiki/File:Himalayan_Foot_Hills,_Valmikinagar,_Bihar,_India.jpg',
    coordinates: { lat: 27.3752, lng: 84.3048 },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Someshwar+Fort+West+Champaran+Bihar',
    sourceUrl: 'https://westchamparan.nic.in/',
    sourceName: 'westchamparan.nic.in & Public Geography Records',
    verificationStatus: 'verified',
    lastVerifiedDate: LAST_VERIFIED_DATE,
    updatedAt: NOW,
  },
  {
    id: 'tour-rampurwa',
    slug: 'rampurwa-ashoka-pillar',
    nameEn: 'Rampurwa Ashoka Pillar Site',
    nameHi: 'रामपुरवा अशोक स्तंभ स्थल',
    category: 'Heritage & History',
    categoryHi: 'ऐतिहासिक एवं पुरातात्विक स्थल',
    blockSlug: 'gaunaha',
    addressEn: 'Rampurwa, Gaunaha Block, West Champaran - 845102',
    addressHi: 'रामपुरवा, गौनाहा प्रखंड, पश्चिम चंपारण - 845102',
    distanceFromBettiahEn: '~40–45 km north-west of Bettiah',
    distanceFromBettiahHi: 'बेतिया से लगभग 40–45 किमी उत्तर-पश्चिम',
    historyEn: 'Famous Mauryan archaeological site where two Ashokan Pillars were discovered — one with a lion capital carrying Pillar Edicts I–VI, and another featuring the iconic bull capital now preserved in the National Museum, New Delhi.',
    historyHi: 'प्रसिद्ध मौर्यकालीन पुरातात्विक स्थल जहाँ दो अशोक स्तंभ मिले — एक सिंह शीर्ष वाला और दूसरा प्रसिद्ध वृषभ शीर्ष (अब राष्ट्रीय संग्रहालय, नई दिल्ली में)।',
    travelTipsEn: 'Combine easily with a visit to nearby Bhitiharwa Gandhi Ashram.',
    travelTipsHi: 'समीपवर्ती भितिहरवा गांधी आश्रम के साथ भ्रमण करें।',
    bestTimeEn: 'October to March',
    bestTimeHi: 'अक्टूबर से मार्च',
    photoUrl: '/images/tourism/rampurwa-ashoka-pillar.jpg',
    photoCredit: 'Wikimedia Commons · Rampurva Bull Capital (Rashtrapati Bhavan)',
    photoSourceUrl: 'https://commons.wikimedia.org/wiki/File:Rampurva_bull_in_Presidential_Palace_high_closeup.jpg',
    coordinates: { lat: 27.2725, lng: 84.5042 },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rampurwa+Ashoka+Pillar+West+Champaran',
    sourceUrl: 'https://westchamparan.nic.in/',
    sourceName: 'ASI / District Heritage Records',
    verificationStatus: 'verified',
    lastVerifiedDate: LAST_VERIFIED_DATE,
    updatedAt: NOW,
  },
];

export const eventsData: DistrictEvent[] = [
  { id: 'ev-chhath', nameEn: 'Chhath Puja at Sagar Pokhra & Gandak Ghats', nameHi: 'सागर पोखरा व गंडक घाट पर छठ महापर्व', seasonEn: 'October / November (Annual)', seasonHi: 'अक्टूबर / नवंबर (वार्षिक)', locationEn: 'Sagar Pokhra, Bettiah & Valmiki Nagar Ghats', locationHi: 'सागर पोखरा, बेतिया एवं वाल्मीकि नगर घाट', summaryEn: 'West Champaran’s biggest annual cultural festival drawing thousands of devotees across Bettiah, Bagaha, and Narkatiaganj.', summaryHi: 'पश्चिम चंपारण का सबसे बड़ा वार्षिक सांस्कृतिक महापर्व।', sourceName: 'West Champaran Cultural Calendar', sourceUrl: 'https://westchamparan.nic.in/', lastVerifiedDate: LAST_VERIFIED_DATE },
  { id: 'ev-champaran-smriti', nameEn: 'Champaran Satyagraha Commemoration', nameHi: 'चंपारण सत्याग्रह स्मृति दिवस', seasonEn: 'April (Annual)', seasonHi: 'अप्रैल (वार्षिक)', locationEn: 'Bhitiharwa Gandhi Ashram, Gaunaha', locationHi: 'भितिहरवा गांधी आश्रम, गौनाहा', summaryEn: 'Annual heritage tributes honoring Mahatma Gandhi’s historic 1917 Champaran Satyagraha.', summaryHi: '1917 के ऐतिहासिक चंपारण सत्याग्रह की स्मृति में वार्षिक कार्यक्रम।', sourceName: 'District Administration Notices', sourceUrl: 'https://westchamparan.nic.in/', lastVerifiedDate: LAST_VERIFIED_DATE },
  { id: 'ev-vtr-season', nameEn: 'Valmiki Tiger Reserve Eco-Tourism Season', nameHi: 'वाल्मीकि टाइगर रिजर्व इको-टूरिज्म सत्र', seasonEn: 'November – March', seasonHi: 'नवंबर – मार्च', locationEn: 'Valmiki Nagar, West Champaran', locationHi: 'वाल्मीकि नगर, पश्चिम चंपारण', summaryEn: 'Peak wildlife safari, jungle camp, and river-rafting tourism season across VTR.', summaryHi: 'जंगल सफारी, प्रकृति भ्रमण एवं इको-टूरिज्म का प्रमुख सत्र।', sourceName: 'valmikitigerreserve.com', sourceUrl: 'https://www.valmikitigerreserve.com/', lastVerifiedDate: LAST_VERIFIED_DATE },
];
