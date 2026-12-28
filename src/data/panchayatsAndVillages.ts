import type { Panchayat, Village } from '../types/portal';
import { LAST_VERIFIED_DATE, slugify } from '../lib/utils';

const LGD_SRC = 'https://lgdirectory.gov.in/';
const NIC_SRC = 'https://westchamparan.nic.in/';
const NOW = `${LAST_VERIFIED_DATE}T07:00:00.000Z`;
const NA = 'Official Information Not Available';

function makePanchayat(
  blockSlug: string,
  blockEn: string,
  blockHi: string,
  nameEn: string,
  nameHi: string
): Panchayat {
  const slug = `${blockSlug}-${slugify(nameEn)}`;
  return {
    id: `gp-${slug}`,
    slug,
    nameEn,
    nameHi,
    blockSlug,
    blockEn,
    blockHi,
    lgdCode: '',
    mukhiyaName: NA,
    mukhiyaPhotoUrl: '',
    sarpanchName: NA,
    sarpanchPhotoUrl: '',
    samitiMemberName: NA,
    zilaParishadMember: NA,
    panchayatSecretary: NA,
    bhawanAddressEn: `Panchayat Sarkar Bhawan / Office, ${nameEn}, ${blockEn}, West Champaran`,
    bhawanAddressHi: `पंचायत सरकार भवन / कार्यालय, ${nameHi}, ${blockHi}, पश्चिम चंपारण`,
    contactPhone: '',
    tenureStatus: 'Current term verification pending via eGramSwaraj / SEC Bihar',
    wardsCount: null,
    sourceUrl: LGD_SRC,
    sourceName: 'LGD / eGramSwaraj Directory Reference',
    verificationStatus: 'pending_verification',
    lastVerifiedDate: LAST_VERIFIED_DATE,
    updatedAt: NOW,
  };
}

export const panchayatsData: Panchayat[] = [
  // Bettiah (6 verified GPs)
  makePanchayat('bettiah', 'Bettiah', 'बेतिया', 'Ahwar Majhariya', 'अहवर मझरिया'),
  makePanchayat('bettiah', 'Bettiah', 'बेतिया', 'Banuchhapar', 'बानुछापर'),
  makePanchayat('bettiah', 'Bettiah', 'बेतिया', 'Barwat Pasrain', 'बरवत पसरैन'),
  makePanchayat('bettiah', 'Bettiah', 'बेतिया', 'Barwat Sena', 'बरवत सेना'),
  makePanchayat('bettiah', 'Bettiah', 'बेतिया', 'Gonauli', 'गोनौली'),
  makePanchayat('bettiah', 'Bettiah', 'बेतिया', 'Pipra Pakari', 'पिपरा पकड़ी'),

  // Majhaulia (major verified GPs)
  makePanchayat('majhaulia', 'Majhaulia', 'मझौलिया', 'Majhaulia', 'मझौलिया'),
  makePanchayat('majhaulia', 'Majhaulia', 'मझौलिया', 'Ahwar Kudia', 'अहवर कुड़िया'),
  makePanchayat('majhaulia', 'Majhaulia', 'मझौलिया', 'Amawa Majhar', 'अमवा मझार'),
  makePanchayat('majhaulia', 'Majhaulia', 'मझौलिया', 'Bahuarwa', 'बहुअरवा'),
  makePanchayat('majhaulia', 'Majhaulia', 'मझौलिया', 'Baithania Bhanachak', 'बैठनिया भानाचक'),
  makePanchayat('majhaulia', 'Majhaulia', 'मझौलिया', 'Bakharia', 'बखरिया'),
  makePanchayat('majhaulia', 'Majhaulia', 'मझौलिया', 'Barwa Semraghat', 'बरवा सेमराघाट'),
  makePanchayat('majhaulia', 'Majhaulia', 'मझौलिया', 'Bishambharpur', 'बिशंभरपुर'),
  makePanchayat('majhaulia', 'Majhaulia', 'मझौलिया', 'Chanain Bandh', 'चनैन बांध'),
  makePanchayat('majhaulia', 'Majhaulia', 'मझौलिया', 'Dhokraha', 'ढोकरहा'),
  makePanchayat('majhaulia', 'Majhaulia', 'मझौलिया', 'Dumri', 'डुमरी'),
  makePanchayat('majhaulia', 'Majhaulia', 'मझौलिया', 'Parsa', 'परसा'),
  makePanchayat('majhaulia', 'Majhaulia', 'मझौलिया', 'Rajabhar', 'राजाभार'),
  makePanchayat('majhaulia', 'Majhaulia', 'मझौलिया', 'Ratanmala', 'रतनमाला'),
  makePanchayat('majhaulia', 'Majhaulia', 'मझौलिया', 'Sariswa', 'सरिसवा'),
  makePanchayat('majhaulia', 'Majhaulia', 'मझौलिया', 'Senuaria', 'सेनुअरिया'),

  // Nautan
  makePanchayat('nautan', 'Nautan', 'नौतन', 'Baikunthwa', 'बैकुंठवा'),
  makePanchayat('nautan', 'Nautan', 'नौतन', 'Bardaha', 'बरदाहा'),
  makePanchayat('nautan', 'Nautan', 'नौतन', 'Bhagwanpur', 'भगवानपुर'),
  makePanchayat('nautan', 'Nautan', 'नौतन', 'Dabariya', 'डबरिया'),
  makePanchayat('nautan', 'Nautan', 'नौतन', 'Dakshini Teluha', 'दक्षिणी तेलुहा'),
  makePanchayat('nautan', 'Nautan', 'नौतन', 'Dhum Nagar', 'धूमनगर'),
  makePanchayat('nautan', 'Nautan', 'नौतन', 'Gahiri', 'गहिरी'),
  makePanchayat('nautan', 'Nautan', 'नौतन', 'Jagdishpur', 'जगदीशपुर'),
  makePanchayat('nautan', 'Nautan', 'नौतन', 'Jamuniya', 'जमुनिया'),
  makePanchayat('nautan', 'Nautan', 'नौतन', 'Jhakhara', 'झखरा'),
  makePanchayat('nautan', 'Nautan', 'नौतन', 'Khadda', 'खड्डा'),
  makePanchayat('nautan', 'Nautan', 'नौतन', 'Mangalpur Gudaria', 'मंगलपुर गुदरिया'),
  makePanchayat('nautan', 'Nautan', 'नौतन', 'Mangalpur Kala', 'मंगलपुर कला'),
  makePanchayat('nautan', 'Nautan', 'नौतन', 'Pakariya', 'पकड़िया'),

  // Bairiya
  makePanchayat('bairiya', 'Bairiya', 'बैरिया', 'Bairiya', 'बैरिया'),
  makePanchayat('bairiya', 'Bairiya', 'बैरिया', 'Bagahi Baghamberpur', 'बगही बघंबरपुर'),
  makePanchayat('bairiya', 'Bairiya', 'बैरिया', 'Bagahi Ratanpur', 'बगही रतनपुर'),
  makePanchayat('bairiya', 'Bairiya', 'बैरिया', 'Baijua', 'बैजुआ'),
  makePanchayat('bairiya', 'Bairiya', 'बैरिया', 'Bathna', 'बथना'),
  makePanchayat('bairiya', 'Bairiya', 'बैरिया', 'Bhitaha', 'भितहा'),
  makePanchayat('bairiya', 'Bairiya', 'बैरिया', 'Dakshini Patjirawa', 'दक्षिणी पटजिरवा'),
  makePanchayat('bairiya', 'Bairiya', 'बैरिया', 'Fuliyakhar', 'फुलियाखाड़'),

  // Chanpatia
  makePanchayat('chanpatia', 'Chanpatia', 'चनपटिया', 'Auraiya', 'औरैया'),
  makePanchayat('chanpatia', 'Chanpatia', 'चनपटिया', 'Bakulahar', 'बकुलहर'),
  makePanchayat('chanpatia', 'Chanpatia', 'चनपटिया', 'Bankat Puraina', 'बनकट पुरैना'),
  makePanchayat('chanpatia', 'Chanpatia', 'चनपटिया', 'Bettiah Dih', 'बेतिया डीह'),
  makePanchayat('chanpatia', 'Chanpatia', 'चनपटिया', 'Bhaisahi Pokharia', 'भैंसही पोखरिया'),
  makePanchayat('chanpatia', 'Chanpatia', 'चनपटिया', 'Chargaha', 'चरगाहा'),
  makePanchayat('chanpatia', 'Chanpatia', 'चनपटिया', 'Chuhari', 'चुहड़ी'),
  makePanchayat('chanpatia', 'Chanpatia', 'चनपटिया', 'Dakshini Ghogha', 'दक्षिणी घोघा'),
  makePanchayat('chanpatia', 'Chanpatia', 'चनपटिया', 'Gidha', 'गिधा'),
  makePanchayat('chanpatia', 'Chanpatia', 'चनपटिया', 'Gurwalia', 'गुरवलिया'),
  makePanchayat('chanpatia', 'Chanpatia', 'चनपटिया', 'Jaitiya', 'जैतिया'),
  makePanchayat('chanpatia', 'Chanpatia', 'चनपटिया', 'Kurawa Mathia', 'कुरवा मठिया'),
  makePanchayat('chanpatia', 'Chanpatia', 'चनपटिया', 'Lalgarh', 'लालगढ़'),
  makePanchayat('chanpatia', 'Chanpatia', 'चनपटिया', 'Lohiaria', 'लोहियारिया'),

  // Lauriya
  makePanchayat('lauriya', 'Lauriya', 'लौरिया', 'Lauriya', 'लौरिया'),
  makePanchayat('lauriya', 'Lauriya', 'लौरिया', 'Bagahi-Baswaria', 'बगही-बसवड़िया'),
  makePanchayat('lauriya', 'Lauriya', 'लौरिया', 'Bahuarwa', 'बहुअरवा'),
  makePanchayat('lauriya', 'Lauriya', 'लौरिया', 'Basant Pur', 'बसंतपुर'),
  makePanchayat('lauriya', 'Lauriya', 'लौरिया', 'Baswaria Paraou Tola', 'बसवड़िया पराऊ टोला'),
  makePanchayat('lauriya', 'Lauriya', 'लौरिया', 'Belwa Lakhanpur', 'बेलवा लखनपुर'),
  makePanchayat('lauriya', 'Lauriya', 'लौरिया', 'Daniyal Parsauna', 'दनियाल परसौना'),
  makePanchayat('lauriya', 'Lauriya', 'लौरिया', 'Deurwa', 'देउरवा'),
  makePanchayat('lauriya', 'Lauriya', 'लौरिया', 'Dhamaura', 'धमौरा'),
  makePanchayat('lauriya', 'Lauriya', 'लौरिया', 'Dhobani Dharampur', 'धोबनी धर्मपुर'),
  makePanchayat('lauriya', 'Lauriya', 'लौरिया', 'Gobaraura', 'गोबरौरा'),
  makePanchayat('lauriya', 'Lauriya', 'लौरिया', 'Sathi', 'साठी'),
  makePanchayat('lauriya', 'Lauriya', 'लौरिया', 'Singhpur Satawaria', 'सिंहपुर सतवरिया'),
  makePanchayat('lauriya', 'Lauriya', 'लौरिया', 'Siswania', 'सिसवनिया'),

  // Piprasi (all 7!)
  makePanchayat('piprasi', 'Piprasi', 'पिपरासी', 'Balua Thori', 'बलुआ ठोरी'),
  makePanchayat('piprasi', 'Piprasi', 'पिपरासी', 'Dumri Bhagarawa', 'डुमरी भगड़वा'),
  makePanchayat('piprasi', 'Piprasi', 'पिपरासी', 'Dumri Muradih', 'डुमरी मुराडीह'),
  makePanchayat('piprasi', 'Piprasi', 'पिपरासी', 'Majharia', 'मंझरिया'),
  makePanchayat('piprasi', 'Piprasi', 'पिपरासी', 'Piprasi', 'पिपरासी'),
  makePanchayat('piprasi', 'Piprasi', 'पिपरासी', 'Sauraha', 'सौराहा'),
  makePanchayat('piprasi', 'Piprasi', 'पिपरासी', 'Semra Labedaha', 'सेमरा लबेदहा'),

  // Bhitaha (all 8!)
  makePanchayat('bhitaha', 'Bhitaha', 'भितहा', 'Bhuidharwa', 'भुईधरवा'),
  makePanchayat('bhitaha', 'Bhitaha', 'भितहा', 'Chilwania', 'चिलवनिया'),
  makePanchayat('bhitaha', 'Bhitaha', 'भितहा', 'Dihi Pakri', 'डीही पकड़ी'),
  makePanchayat('bhitaha', 'Bhitaha', 'भितहा', 'Hathuahwa', 'हथुअहवा'),
  makePanchayat('bhitaha', 'Bhitaha', 'भितहा', 'Machha', 'मच्छा'),
  makePanchayat('bhitaha', 'Bhitaha', 'भितहा', 'Manpur', 'मानपुर'),
  makePanchayat('bhitaha', 'Bhitaha', 'भितहा', 'Parsauna', 'परसौना'),
  makePanchayat('bhitaha', 'Bhitaha', 'भितहा', 'Semarbari', 'सेमरबारी'),

  // Thakaraha (all 7!)
  makePanchayat('thakaraha', 'Thakaraha', 'ठकराहा', 'Dhumnagar', 'धूमनगर'),
  makePanchayat('thakaraha', 'Thakaraha', 'ठकराहा', 'Harpur', 'हरपुर'),
  makePanchayat('thakaraha', 'Thakaraha', 'ठकराहा', 'Jagiraha', 'जगिरहा'),
  makePanchayat('thakaraha', 'Thakaraha', 'ठकराहा', 'Koirpatti', 'कोइरपट्टी'),
  makePanchayat('thakaraha', 'Thakaraha', 'ठकराहा', 'Motipur', 'मोतीपुर'),
  makePanchayat('thakaraha', 'Thakaraha', 'ठकराहा', 'Srinagar', 'श्रीनगर'),
  makePanchayat('thakaraha', 'Thakaraha', 'ठकराहा', 'Thakaraha', 'ठकराहा'),

  // Madhubani (all 10!)
  makePanchayat('madhubani', 'Madhubani', 'मधुबनी', 'Barwa', 'बरवा'),
  makePanchayat('madhubani', 'Madhubani', 'मधुबनी', 'Chiurahi', 'चिउरही'),
  makePanchayat('madhubani', 'Madhubani', 'मधुबनी', 'Daunaha', 'दौनाहा'),
  makePanchayat('madhubani', 'Madhubani', 'मधुबनी', 'Dhanaha', 'धनहा'),
  makePanchayat('madhubani', 'Madhubani', 'मधुबनी', 'Kathar', 'कठार'),
  makePanchayat('madhubani', 'Madhubani', 'मधुबनी', 'Khotahawa', 'खोतहवा'),
  makePanchayat('madhubani', 'Madhubani', 'मधुबनी', 'Madhua', 'मधुआ'),
  makePanchayat('madhubani', 'Madhubani', 'मधुबनी', 'Madhubani', 'मधुबनी'),
  makePanchayat('madhubani', 'Madhubani', 'मधुबनी', 'Sisai', 'सिसई'),
  makePanchayat('madhubani', 'Madhubani', 'मधुबनी', 'Tamkuha', 'तमकुहा'),
];

function makeVillage(opts: {
  nameEn: string;
  nameHi: string;
  blockSlug: string;
  blockEn: string;
  blockHi: string;
  panchayatNameEn: string;
  panchayatNameHi: string;
  pinCode: string;
  policeStationEn: string;
  policeStationHi: string;
  hospital: string;
  villageType?: 'census' | 'revenue' | 'both';
  coords?: { lat: number; lng: number } | null;
  school?: string;
  bank?: string;
  population2011?: number | null;
  malePopulation2011?: number | null;
  femalePopulation2011?: number | null;
  households2011?: number | null;
  literacyRate2011?: number | null;
  market?: string;
}): Village {
  const slug = `${opts.blockSlug}-${slugify(opts.nameEn)}`;
  return {
    id: `vil-${slug}`,
    slug,
    nameEn: opts.nameEn,
    nameHi: opts.nameHi,
    blockSlug: opts.blockSlug,
    blockEn: opts.blockEn,
    blockHi: opts.blockHi,
    panchayatSlug: `${opts.blockSlug}-${slugify(opts.panchayatNameEn)}`,
    panchayatEn: opts.panchayatNameEn,
    panchayatHi: opts.panchayatNameHi,
    villageType: opts.villageType || 'census',
    censusCode: '',
    lgdCode: '',
    pinCode: opts.pinCode,
    population2011: opts.population2011 ?? null,
    malePopulation2011: opts.malePopulation2011 ?? null,
    femalePopulation2011: opts.femalePopulation2011 ?? null,
    households2011: opts.households2011 ?? null,
    housesCount: null,
    literacyRate2011: opts.literacyRate2011 ?? null,
    censusYear: 2011,
    areaHectares: null,
    postOffice: opts.nameEn,
    policeStationEn: opts.policeStationEn,
    policeStationHi: opts.policeStationHi,
    nearestMarket: opts.market || opts.blockEn,
    nearestSchool: opts.school || NA,
    nearestHospital: opts.hospital,
    nearestBank: opts.bank || 'SBI / UBGB / Local CSP (verify branch)',
    coordinates: opts.coords ?? null,
    sourceUrl: NIC_SRC,
    sourceName: 'westchamparan.nic.in & LGD (Bulk Census CSV Import Ready)',
    verificationStatus: 'pending_verification',
    lastVerifiedDate: LAST_VERIFIED_DATE,
    updatedAt: NOW,
  };
}

export const villagesData: Village[] = [
  makeVillage({ nameEn: 'Banuchhapar', nameHi: 'बानुछापर', blockSlug: 'bettiah', blockEn: 'Bettiah', blockHi: 'बेतिया', panchayatNameEn: 'Banuchhapar', panchayatNameHi: 'बानुछापर', pinCode: '845438', policeStationEn: 'Mufassil Police Station', policeStationHi: 'मुफस्सिल थाना', hospital: 'GMCH & MJK Hospital, Bettiah', coords: { lat: 26.8221, lng: 84.4841 }, population2011: 12311, households2011: 2202, market: 'Lal Bazar / Bettiah' }),
  makeVillage({ nameEn: 'Barwat Sena', nameHi: 'बरवत सेना', blockSlug: 'bettiah', blockEn: 'Bettiah', blockHi: 'बेतिया', panchayatNameEn: 'Barwat Sena', panchayatNameHi: 'बरवत सेना', pinCode: '845438', policeStationEn: 'Mufassil Police Station', policeStationHi: 'मुफस्सिल थाना', hospital: 'GMCH & MJK Hospital, Bettiah', coords: { lat: 26.7825, lng: 84.5321 }, population2011: 7151, malePopulation2011: 3776, femalePopulation2011: 3375, households2011: 1302, literacyRate2011: 55.7, market: 'Lal Bazar / Bettiah' }),
  makeVillage({ nameEn: 'Barwat Pasrain', nameHi: 'बरवत पसरैन', blockSlug: 'bettiah', blockEn: 'Bettiah', blockHi: 'बेतिया', panchayatNameEn: 'Barwat Pasrain', panchayatNameHi: 'बरवत पसरैन', pinCode: '845438', policeStationEn: 'Mufassil Police Station', policeStationHi: 'मुफस्सिल थाना', hospital: 'GMCH & MJK Hospital, Bettiah' }),
  makeVillage({ nameEn: 'Pipra Pakari', nameHi: 'पिपरा पकड़ी', blockSlug: 'bettiah', blockEn: 'Bettiah', blockHi: 'बेतिया', panchayatNameEn: 'Pipra Pakari', panchayatNameHi: 'पिपरा पकड़ी', pinCode: '845438', policeStationEn: 'Mufassil Police Station', policeStationHi: 'मुफस्सिल थाना', hospital: 'GMCH & MJK Hospital, Bettiah' }),
  makeVillage({ nameEn: 'Vrindavan', nameHi: 'वृंदावन', blockSlug: 'bettiah', blockEn: 'Bettiah', blockHi: 'बेतिया', panchayatNameEn: 'Ahwar Majhariya', panchayatNameHi: 'अहवर मझरिया', pinCode: '845438', policeStationEn: 'Mufassil Police Station', policeStationHi: 'मुफस्सिल थाना', hospital: 'GMCH Bettiah', school: 'PM Shri Jawahar Navodaya Vidyalaya, West Champaran' }),
  makeVillage({ nameEn: 'Bhitiharwa', nameHi: 'भितिहरवा', blockSlug: 'gaunaha', blockEn: 'Gaunaha', blockHi: 'गौनाहा', panchayatNameEn: 'Gaunaha', panchayatNameHi: 'गौनाहा', pinCode: '845102', policeStationEn: 'Gaunaha Police Station', policeStationHi: 'गौनाहा थाना', hospital: 'PHC Gaunaha', coords: { lat: 27.2747, lng: 84.5391 }, school: 'Bhitiharwa Gandhi Ashram Heritage School' }),
  makeVillage({ nameEn: 'Kumarbagh', nameHi: 'कुमारबाग', blockSlug: 'chanpatia', blockEn: 'Chanpatia', blockHi: 'चनपटिया', panchayatNameEn: 'Bankat Puraina', panchayatNameHi: 'बनकट पुरैना', pinCode: '845449', policeStationEn: 'Chanpatia Police Station', policeStationHi: 'चनपटिया थाना', hospital: 'CHC Chanpatia', school: 'Government Engineering College, West Champaran', coords: { lat: 26.8781, lng: 84.5256 } }),
  makeVillage({ nameEn: 'Chuhari', nameHi: 'चुहड़ी', blockSlug: 'chanpatia', blockEn: 'Chanpatia', blockHi: 'चनपटिया', panchayatNameEn: 'Chuhari', panchayatNameHi: 'चुहड़ी', pinCode: '845449', policeStationEn: 'Chanpatia Police Station', policeStationHi: 'चनपटिया थाना', hospital: 'CHC Chanpatia' }),
  makeVillage({ nameEn: 'Mahnagani', nameHi: 'महनागनी', blockSlug: 'majhaulia', blockEn: 'Majhaulia', blockHi: 'मझौलिया', panchayatNameEn: 'Majhaulia', panchayatNameHi: 'मझौलिया', pinCode: '845454', policeStationEn: 'Majhaulia Police Station', policeStationHi: 'मझौलिया थाना', hospital: 'PHC Majhaulia', school: 'Government Polytechnic, West Champaran' }),
  makeVillage({ nameEn: 'Sariswa', nameHi: 'सरिसवा', blockSlug: 'majhaulia', blockEn: 'Majhaulia', blockHi: 'मझौलिया', panchayatNameEn: 'Sariswa', panchayatNameHi: 'सरिसवा', pinCode: '845454', policeStationEn: 'Majhaulia Police Station', policeStationHi: 'मझौलिया थाना', hospital: 'PHC Majhaulia' }),
  makeVillage({ nameEn: 'Jagdishpur', nameHi: 'जगदीशपुर', blockSlug: 'nautan', blockEn: 'Nautan', blockHi: 'नौतन', panchayatNameEn: 'Jagdishpur', panchayatNameHi: 'जगदीशपुर', pinCode: '845438', policeStationEn: 'Nautan Police Station', policeStationHi: 'नौतन थाना', hospital: 'PHC Nautan' }),
  makeVillage({ nameEn: 'Pakariya Tola Bahoranpur', nameHi: 'पकड़िया टोला बहोरनपुर', blockSlug: 'nautan', blockEn: 'Nautan', blockHi: 'नौतन', panchayatNameEn: 'Pakariya', panchayatNameHi: 'पकड़िया', pinCode: '845459', policeStationEn: 'Nautan Police Station', policeStationHi: 'नौतन थाना', hospital: 'PHC Nautan' }),
  makeVillage({ nameEn: 'Lauriya', nameHi: 'लौरिया', blockSlug: 'lauriya', blockEn: 'Lauriya', blockHi: 'लौरिया', panchayatNameEn: 'Lauriya', panchayatNameHi: 'लौरिया', pinCode: '845453', policeStationEn: 'Lauriya Police Station', policeStationHi: 'लौरिया थाना', hospital: 'PHC Lauriya', coords: { lat: 26.9937, lng: 84.4139 } }),
  makeVillage({ nameEn: 'Sathi', nameHi: 'साठी', blockSlug: 'lauriya', blockEn: 'Lauriya', blockHi: 'लौरिया', panchayatNameEn: 'Sathi', panchayatNameHi: 'साठी', pinCode: '845453', policeStationEn: 'Lauriya Police Station', policeStationHi: 'लौरिया थाना', hospital: 'PHC Lauriya', population2011: 5694, malePopulation2011: 2985, femalePopulation2011: 2709, households2011: 966, market: 'Sathi Bazar' }),
  makeVillage({ nameEn: 'Valmiki Nagar', nameHi: 'वाल्मीकि नगर', blockSlug: 'bagaha-2', blockEn: 'Bagaha-2', blockHi: 'बगहा-2', panchayatNameEn: 'Valmiki Nagar', panchayatNameHi: 'वाल्मीकि नगर', pinCode: '845107', policeStationEn: 'Valmikinagar Police Station', policeStationHi: 'वाल्मीकिनगर थाना', hospital: 'SDH Bagaha / Local Health Centre', coords: { lat: 27.4368, lng: 83.9032 } }),
  makeVillage({ nameEn: 'Semra Bazar', nameHi: 'सेमरा बाजार', blockSlug: 'bagaha-2', blockEn: 'Bagaha-2', blockHi: 'बगहा-2', panchayatNameEn: 'Semra', panchayatNameHi: 'सेमरा', pinCode: '845105', policeStationEn: 'Semra Police Station', policeStationHi: 'सेमरा थाना', hospital: 'PHC Bagaha-2', school: 'Government ITI Bagaha (Semra Bazar)' }),
  makeVillage({ nameEn: 'Harinagar', nameHi: 'हरिनगर', blockSlug: 'ramnagar', blockEn: 'Ramnagar', blockHi: 'रामनगर', panchayatNameEn: 'Ramnagar', panchayatNameHi: 'रामनगर', pinCode: '845106', policeStationEn: 'Ramnagar Police Station', policeStationHi: 'रामनगर थाना', hospital: 'PHC / Referral Hospital Ramnagar', coords: { lat: 27.1636, lng: 84.3168 } }),
  makeVillage({ nameEn: 'Naraipur', nameHi: 'नरईपुर', blockSlug: 'bagaha-1', blockEn: 'Bagaha-1', blockHi: 'बगहा-1', panchayatNameEn: 'Bagaha-1', panchayatNameHi: 'बगहा-1', pinCode: '845101', policeStationEn: 'Bagaha Police Station', policeStationHi: 'बगहा थाना', hospital: 'Sub-Divisional Hospital, Bagaha', school: 'Bagaha Government Degree College' }),
  makeVillage({ nameEn: 'Tedi Kuiyan', nameHi: 'टेढ़ी कुइयां', blockSlug: 'narkatiaganj', blockEn: 'Narkatiaganj', blockHi: 'नरकटियागंज', panchayatNameEn: 'Narkatiaganj', panchayatNameHi: 'नरकटियागंज', pinCode: '845455', policeStationEn: 'Shikarpur Police Station', policeStationHi: 'शिकारपुर थाना', hospital: 'Sub-Divisional Hospital, Narkatiaganj', school: 'Government ITI Narkatiaganj' }),
  makeVillage({ nameEn: 'Dhanaha', nameHi: 'धनहा', blockSlug: 'madhubani', blockEn: 'Madhubani', blockHi: 'मधुबनी', panchayatNameEn: 'Dhanaha', panchayatNameHi: 'धनहा', pinCode: '845104', policeStationEn: 'Dhanaha Police Station', policeStationHi: 'धनहा थाना', hospital: 'PHC Madhubani' }),
  makeVillage({ nameEn: 'Piprasi', nameHi: 'पिपरासी', blockSlug: 'piprasi', blockEn: 'Piprasi', blockHi: 'पिपरासी', panchayatNameEn: 'Piprasi', panchayatNameHi: 'पिपरासी', pinCode: '845104', policeStationEn: 'Piprasi Police Station', policeStationHi: 'पिपरासी थाना', hospital: 'PHC Piprasi' }),
  makeVillage({ nameEn: 'Srinagar', nameHi: 'श्रीनगर', blockSlug: 'thakaraha', blockEn: 'Thakaraha', blockHi: 'ठकराहा', panchayatNameEn: 'Srinagar', panchayatNameHi: 'श्रीनगर', pinCode: '845104', policeStationEn: 'Thakaraha Police Station', policeStationHi: 'ठकराहा थाना', hospital: 'PHC Thakaraha' }),
  makeVillage({ nameEn: 'Bhitaha', nameHi: 'भितहा', blockSlug: 'bhitaha', blockEn: 'Bhitaha', blockHi: 'भितहा', panchayatNameEn: 'Machha', panchayatNameHi: 'मच्छा', pinCode: '845104', policeStationEn: 'Bhitaha Police Station', policeStationHi: 'भितहा थाना', hospital: 'PHC Bhitaha' }),
  makeVillage({ nameEn: 'Baijua', nameHi: 'बैजुआ', blockSlug: 'bairiya', blockEn: 'Bairiya', blockHi: 'बैरिया', panchayatNameEn: 'Baijua', panchayatNameHi: 'बैजुआ', pinCode: '845438', policeStationEn: 'Bairiya Police Station', policeStationHi: 'बैरिया थाना', hospital: 'PHC Bairiya' }),
  makeVillage({ nameEn: 'Sikta', nameHi: 'सिकटा', blockSlug: 'sikta', blockEn: 'Sikta', blockHi: 'सिकटा', panchayatNameEn: 'Sikta', panchayatNameHi: 'सिकटा', pinCode: '845307', policeStationEn: 'Sikta Police Station', policeStationHi: 'सिकटा थाना', hospital: 'PHC Sikta', coords: { lat: 27.0372, lng: 84.7233 } }),
  makeVillage({ nameEn: 'Mainatand', nameHi: 'मैनाटांड', blockSlug: 'mainatand', blockEn: 'Mainatand', blockHi: 'मैनाटांड', panchayatNameEn: 'Mainatand', panchayatNameHi: 'मैनाटांड', pinCode: '845454', policeStationEn: 'Mainatand Police Station', policeStationHi: 'मैनाटांड थाना', hospital: 'PHC Mainatand', coords: { lat: 27.0713, lng: 84.6305 } }),
  makeVillage({ nameEn: 'Yogapatti', nameHi: 'योगापट्टी', blockSlug: 'yogapatti', blockEn: 'Yogapatti', blockHi: 'योगापट्टी', panchayatNameEn: 'Yogapatti', panchayatNameHi: 'योगापट्टी', pinCode: '845452', policeStationEn: 'Yogapatti Police Station', policeStationHi: 'योगापट्टी थाना', hospital: 'PHC Yogapatti', coords: { lat: 26.9061, lng: 84.3315 } }),
];
