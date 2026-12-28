export type Language = 'hi' | 'en';
export type VerificationStatus = 'verified' | 'pending_verification' | 'local_verification_required' | 'unavailable';

export interface BaseRecord {
  id: string;
  nameEn: string;
  nameHi: string;
  sourceUrl: string;
  sourceName: string;
  verificationStatus: VerificationStatus;
  lastVerifiedDate: string;
  updatedAt: string;
  archived?: boolean;
}

export interface District extends BaseRecord {
  lgdCode: string;
  censusCode: string;
  stateEn: string;
  stateHi: string;
  divisionEn: string;
  divisionHi: string;
  headquartersEn: string;
  headquartersHi: string;
  areaSqKm: number;
  population2011: number;
  ruralPopulation2011?: number;
  urbanPopulation2011?: number;
  totalHouseholds2011?: number;
  ruralHouseholds2011?: number;
  malePopulation2011: number;
  femalePopulation2011: number;
  densityPerSqKm: number;
  sexRatio: number;
  childSexRatio: number;
  literacyRate: number;
  subdivisionsCount: number;
  blocksCount: number;
  panchayatsCount: number;
  censusVillagesCount: number;
  revenueVillagesCount: number;
  pinSeries: string;
  stdCode: string;
  officialWebsite: string;
  coordinates: { lat: number; lng: number };
}

export interface Subdivision extends BaseRecord {
  slug: string;
  headquartersEn: string;
  headquartersHi: string;
  policeDistrict: string;
  sdoPhoneOffice?: string;
  sdoMobile?: string;
  blockSlugs: string[];
  coordinates: { lat: number; lng: number };
}

export interface Block extends BaseRecord {
  slug: string;
  subdivisionSlug: string;
  subdivisionEn: string;
  subdivisionHi: string;
  panchayatsCount: number | null;
  panchayatsCountNote?: string;
  censusVillagesCount: number | null;
  revenueVillagesCount: number | null;
  pinCode: string;
  lgdCode: string;
  censusCode: string;
  bdoName: string;
  bdoPhone: string;
  coName: string;
  coPhone: string;
  policeStationEn: string;
  policeStationHi: string;
  primaryHospitalEn: string;
  primaryHospitalHi: string;
  majorMarketEn: string;
  majorMarketHi: string;
  railwayStationEn: string;
  railwayStationHi: string;
  coordinates: { lat: number; lng: number };
  descriptionEn: string;
  descriptionHi: string;
  samplePanchayats: string[];
  photoUrl?: string;
}

export interface Panchayat extends BaseRecord {
  slug: string;
  blockSlug: string;
  blockEn: string;
  blockHi: string;
  lgdCode: string;
  mukhiyaName: string;
  mukhiyaPhotoUrl: string;
  sarpanchName: string;
  sarpanchPhotoUrl: string;
  samitiMemberName: string;
  zilaParishadMember: string;
  panchayatSecretary: string;
  bhawanAddressEn: string;
  bhawanAddressHi: string;
  contactPhone: string;
  tenureStatus: string;
  wardsCount: number | null;
}

export interface Village extends BaseRecord {
  slug: string;
  blockSlug: string;
  blockEn: string;
  blockHi: string;
  panchayatSlug: string;
  panchayatEn: string;
  panchayatHi: string;
  villageType: 'census' | 'revenue' | 'both';
  censusCode: string;
  lgdCode: string;
  pinCode: string;
  population2011: number | null;
  malePopulation2011?: number | null;
  femalePopulation2011?: number | null;
  households2011?: number | null;
  housesCount?: number | null;
  literacyRate2011?: number | null;
  censusYear: number;
  areaHectares: number | null;
  postOffice: string;
  policeStationEn: string;
  policeStationHi: string;
  nearestMarket?: string;
  nearestSchool: string;
  nearestHospital: string;
  nearestBank: string;
  photoUrl?: string;
  coordinates: { lat: number; lng: number } | null;
}

export interface Hamlet extends BaseRecord {
  slug: string;
  type: 'Tola' | 'Basti' | 'Purwa' | 'Mohalla' | 'Local Area' | 'Census Town';
  typeHi: string;
  villageSlug: string;
  villageEn: string;
  villageHi: string;
  panchayatSlug: string;
  panchayatEn: string;
  panchayatHi: string;
  blockSlug: string;
  blockEn: string;
  blockHi: string;
  population: number | null;
  malePopulation: number | null;
  femalePopulation: number | null;
  householdsCount: number | null;
  housesCount: number | null;
  pinCode: string;
  postOffice: string;
  policeStationEn: string;
  policeStationHi: string;
  nearestMarket: string;
  nearestSchool: string;
  nearestHospital: string;
  censusCode: string;
  lgdCode: string;
  coordinates: { lat: number; lng: number } | null;
  notesEn: string;
  notesHi: string;
}

export interface Settlement extends BaseRecord {
  hamletSlug: string;
  villageSlug: string;
  blockSlug: string;
  settlementType: string;
}

export interface HouseholdRecord extends BaseRecord {
  villageSlug: string;
  hamletSlug?: string;
  year: number;
  totalHouseholds: number | null;
  totalHouses: number | null;
}

export interface PopulationRecord extends BaseRecord {
  entityType: 'district' | 'block' | 'town' | 'village' | 'hamlet';
  entitySlug: string;
  censusYear: number;
  total: number | null;
  male: number | null;
  female: number | null;
  literacyRate?: number | null;
  sexRatio?: number | null;
}

export interface Ward extends BaseRecord {
  panchayatSlug: string;
  blockSlug: string;
  wardNumber: number;
  memberName: string;
  contactPhone: string;
}

export interface Representative extends BaseRecord {
  slug: string;
  house: 'Lok Sabha' | 'Vidhan Sabha';
  houseHi: string;
  isCurrent: boolean;
  termLabel: string;
  positionEn: string;
  positionHi: string;
  partyShort: string;
  partyFullEn: string;
  partyFullHi: string;
  constituencyEn: string;
  constituencyHi: string;
  constituencyNumber: number;
  reservedCategory: 'General' | 'SC' | 'ST';
  electionYear: number;
  electionResultSummaryEn: string;
  electionResultSummaryHi: string;
  runnerUpName: string;
  runnerUpParty: string;
  marginVotes: number | null;
  photoUrl: string;
  photoCredit: string;
  photoSourceUrl: string;
  photoLicense?: string;
  publicOfficeAddressEn: string;
  publicOfficeAddressHi: string;
  delhiOrPatnaAddress?: string;
  officialPhone: string;
  officialEmail: string;
  officialWebsite: string;
  politicalBackgroundEn: string;
  politicalBackgroundHi: string;
  previousPositionsEn: string[];
  previousPositionsHi: string[];
  educationEn?: string;
  educationHi?: string;
  professionEn?: string;
  professionHi?: string;
  birthInfoEn?: string;
  birthInfoHi?: string;
  votesReceived?: number;
  keyHighlightsEn?: string[];
  keyHighlightsHi?: string[];
}

export interface Election extends BaseRecord {
  house: 'Lok Sabha' | 'Vidhan Sabha';
  year: number;
  constituencyEn: string;
  constituencyHi: string;
  constituencyNumber: number;
  winnerName: string;
  winnerParty: string;
  runnerUpName: string;
  runnerUpParty: string;
  marginVotes: number | null;
  resultDate: string;
}

export interface Officer extends BaseRecord {
  slug: string;
  isCurrent?: boolean;
  designationEn: string;
  designationHi: string;
  departmentEn: string;
  departmentHi: string;
  cadreOrService: string;
  category: 'district' | 'subdivision' | 'police' | 'block' | 'health' | 'education' | 'municipal' | 'forest';
  officeAddressEn: string;
  officeAddressHi: string;
  officePhone: string;
  residencePhone: string;
  officialMobile: string;
  officialEmail: string;
  photoUrl: string;
  jurisdictionEn: string;
  jurisdictionHi: string;
  sortOrder: number;
}

export interface Department extends BaseRecord {
  slug: string;
  category: 'District Administration' | 'Police' | 'Health' | 'Education' | 'Civic & Municipal' | 'Utilities & Infrastructure' | 'Welfare & Agriculture' | 'Revenue & Legal' | 'Local Bodies';
  categoryHi: string;
  headName: string;
  headDesignationEn: string;
  headDesignationHi: string;
  officeAddressEn: string;
  officeAddressHi: string;
  officeTiming: string;
  contactPhone: string;
  mobilePhone?: string;
  tollFreeNumber?: string;
  officialEmail: string;
  emailNote?: string;
  officialWebsite: string;
  complaintUrl: string;
  mapsUrl: string;
  buildingPhotoUrl: string;
  servicesEn: string[];
  servicesHi: string[];
}

export interface PoliceStation extends BaseRecord {
  slug: string;
  policeDistrict: 'Bettiah' | 'Bagaha';
  subdivisionEn: string;
  subdivisionHi: string;
  stationType: 'Sadar' | 'Town' | 'Rural' | 'Mahila' | 'Traffic' | 'Cyber' | 'OP' | 'SP Office';
  jurisdictionEn: string;
  jurisdictionHi: string;
  addressEn: string;
  addressHi: string;
  shoName: string;
  govtPhone: string;
  landlinePhone: string;
  officialEmail: string;
  coordinates: { lat: number; lng: number } | null;
  blockSlug: string;
}

export interface CyberCell extends BaseRecord {
  helplineNumber: string;
  portalUrl: string;
  dspPhone: string;
  addressEn: string;
  addressHi: string;
  fraudCategoriesEn: string[];
  fraudCategoriesHi: string[];
  complaintStepsEn: string[];
  complaintStepsHi: string[];
}

export interface Helpline extends BaseRecord {
  number: string;
  alternateNumber?: string;
  category: 'emergency' | 'police' | 'cyber' | 'health' | 'women_child' | 'disaster' | 'election' | 'utility';
  serviceEn: string;
  serviceHi: string;
  departmentEn: string;
  departmentHi: string;
  availability: string;
  isTollFree: boolean;
  priority: number;
}

export interface Hospital extends BaseRecord {
  slug: string;
  type: 'Medical College' | 'District Sadar Hospital' | 'Sub-Divisional Hospital' | 'Referral Hospital' | 'PHC' | 'CHC' | 'APHC' | 'Private Hospital' | 'Blood Bank';
  typeHi: string;
  ownership: 'Government' | 'Private' | 'Trust';
  blockSlug: string;
  addressEn: string;
  addressHi: string;
  pinCode: string;
  phone: string;
  emergencyPhone: string;
  principalPhone?: string;
  superintendentPhone?: string;
  email: string;
  principalEmail?: string;
  website: string;
  bedsCount: number | null;
  bedsNote?: string;
  principalName?: string;
  superintendentName?: string;
  opdTimingEn: string;
  opdTimingHi: string;
  emergencyServicesEn: string;
  emergencyServicesHi: string;
  bloodBankAvailable: boolean;
  ambulanceAvailable: boolean;
  icuAvailable: boolean;
  ayushmanBharatEmpanelled: boolean;
  ayushmanDetailsEn: string;
  ayushmanDetailsHi: string;
  schemesEn: string[];
  schemesHi: string[];
  departmentsEn: string[];
  departmentsHi: string[];
  facilitiesEn: string[];
  facilitiesHi: string[];
  photoUrl: string;
  campusPhotoUrl: string;
  photoCredit: string;
  photoSourceUrl?: string;
  coordinates: { lat: number; lng: number };
  mapsUrl: string;
  isFeatured?: boolean;
}

export interface Doctor extends BaseRecord {
  hospitalSlug: string;
  specialtyEn: string;
  specialtyHi: string;
  departmentEn: string;
  departmentHi: string;
  designationEn: string;
  designationHi: string;
  opdTiming: string;
  photoUrl: string;
}

export interface EducationInstitution extends BaseRecord {
  slug: string;
  category: 'Medical College' | 'Engineering College' | 'Polytechnic' | 'ITI' | 'Government College' | 'Private College' | 'Government School' | 'Private School' | 'University Campus';
  categoryHi: string;
  ownership: 'Government' | 'Private' | 'Central Govt';
  blockSlug: string;
  addressEn: string;
  addressHi: string;
  pinCode: string;
  phone: string;
  email: string;
  website: string;
  affiliation: string;
  establishedYear: number | null;
  coursesEn: string[];
  coursesHi: string[];
  udiseOrAisheCode: string;
  photoUrl: string;
  coordinates: { lat: number; lng: number } | null;
}

export interface BusinessDirectoryItem extends BaseRecord {
  slug: string;
  category: 'Bank' | 'ATM' | 'Railway Station' | 'Bus Stand' | 'Market' | 'Hotel' | 'Restaurant' | 'Petrol Pump' | 'Local Business' | 'Post Office';
  categoryHi: string;
  blockSlug: string;
  addressEn: string;
  addressHi: string;
  phone: string;
  timings: string;
  codeOrIfsc: string;
  website: string;
  notesEn: string;
  notesHi: string;
  photoUrl: string;
  coordinates: { lat: number; lng: number } | null;
}

export interface TouristPlace extends BaseRecord {
  slug: string;
  category: 'Wildlife & Nature' | 'Heritage & History' | 'Freedom Struggle' | 'Lake & Eco-Spot' | 'Religious & Cultural';
  categoryHi: string;
  blockSlug: string;
  addressEn: string;
  addressHi: string;
  distanceFromBettiahEn: string;
  distanceFromBettiahHi: string;
  historyEn: string;
  historyHi: string;
  travelTipsEn: string;
  travelTipsHi: string;
  bestTimeEn: string;
  bestTimeHi: string;
  photoUrl: string;
  photoCredit: string;
  photoSourceUrl: string;
  photoLicense?: string;
  coordinates: { lat: number; lng: number };
  mapsUrl: string;
}

export interface ImageAsset extends BaseRecord {
  imageUrl: string;
  license: string;
  entityType: string;
  entitySlug: string;
  captionEn: string;
  captionHi: string;
}

export interface GovernmentScheme extends BaseRecord {
  slug: string;
  departmentEn: string;
  departmentHi: string;
  level: 'Central' | 'Bihar State' | 'District';
  eligibilityEn: string;
  eligibilityHi: string;
  benefitsEn: string;
  benefitsHi: string;
  applyUrl: string;
}

export interface NewsItem extends BaseRecord {
  slug: string;
  category: 'Notice' | 'Tender' | 'Health' | 'Election' | 'Development' | 'Alert';
  publishedDate: string;
  summaryEn: string;
  summaryHi: string;
}

export interface DataSource extends BaseRecord {
  url: string;
  authority: string;
  coverageEn: string;
  coverageHi: string;
  priority: number;
}

export interface VerificationRecord extends BaseRecord {
  targetCollection: CollectionName;
  targetId: string;
  verifiedBy: string;
  notes: string;
}

export interface AdminLog {
  id: string;
  action: 'CREATE' | 'UPDATE' | 'DELETE' | 'IMPORT' | 'SEED' | 'EXPORT' | 'ARCHIVE' | 'LOGIN';
  collection: string;
  recordId: string;
  summary: string;
  actorEmail: string;
  timestamp: string;
}

export interface BannerSlide extends BaseRecord {
  imageUrl: string;
  order: number;
  enabled: boolean;
  license: string;
  objectPosition?: 'center' | 'top' | 'bottom';
  altEn: string;
  altHi: string;
}

export type CollectionName =
  | 'districts'
  | 'subdivisions'
  | 'blocks'
  | 'panchayats'
  | 'villages'
  | 'hamlets'
  | 'settlements'
  | 'households'
  | 'population_records'
  | 'wards'
  | 'representatives'
  | 'elections'
  | 'officers'
  | 'departments'
  | 'department_contacts'
  | 'police_stations'
  | 'cyber_cells'
  | 'helplines'
  | 'hospitals'
  | 'doctors'
  | 'schools'
  | 'colleges'
  | 'institutions'
  | 'banks'
  | 'businesses'
  | 'tourist_places'
  | 'images'
  | 'banner_slides'
  | 'government_schemes'
  | 'news'
  | 'data_sources'
  | 'verification_records'
  | 'admin_logs';
