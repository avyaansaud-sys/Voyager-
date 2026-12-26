export const BRAND_LOGO_URL = '/assets/aistudio/voyager_seal_clean.png';

export const IMAGES = {
  heroClinical: '/assets/aistudio/Voyager_Pharmaceuticals_Building_Sign_b19a1baa.png',
  gallerySupplyShelves: '/assets/aistudio/Organized_Pharmacy_Supply_Shelves_2993429c.png',
  aboutVials: '/assets/aistudio/Designer__7__08c5e09d.png',
  institutionalSupply: '/assets/aistudio/Designer__2__9918e568.png',
  galleryCriticalCare: '/assets/aistudio/Organized_Pharmacy_Shelf_with_Spaced_Medicine_Boxes_828f0358.png',
  galleryAmpoules: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_4.50.36_PM__3__4661dce5.jpeg',
  galleryAnesthesiaIv: '/assets/aistudio/Designer__3__c5a1ec07.png',
  gallerySpecialtyShelves: '/assets/aistudio/Organized_Pharmacy_Medication_Shelves_2ddd29f3.png',
  galleryMeropenemShelf: '/assets/aistudio/pharmacy_shelf_2_enhanced_2632f6ad.jpg',
  galleryOrnidazoleLiquid: '/assets/aistudio/pharmacy_shelf_enhanced_0ff857a5.jpg',
  galleryWarehouseDispatch: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_4.50.34_PM_4df65c77.jpeg',
} as const;

export const COMPANY_INFO = {
  name: 'Voyager Pharmaceuticals Pvt. Ltd.',
  shortName: 'Voyager Pharmaceuticals',
  established: 2019,
  tagline: 'Your Trusted Partner in Institutional Healthcare Supplies.',
  summary:
    'Established in 2019, procuring and distributing quality pharmaceuticals, specialty medicines, medical equipment, surgical consumables, hospital chemicals, and comprehensive healthcare supplies across Nepal.',
  phoneDisplay: '+977 9765009991',
  phoneHref: 'tel:+9779765009991',
  whatsappNumber: '9779765009991',
  viberHref: 'viber://chat?number=%2B9779765009991',
  facebookHref: 'https://www.facebook.com/voyager.pharmaceuticals',
  email: 'pharmavoyager2020@gmail.com',
  emailHref: 'mailto:pharmavoyager2020@gmail.com',
  location: 'Chhetrapati, Kathmandu, Nepal',
  mapsHref:
    'https://www.google.com.np/maps/place/Voyager+Pharmaceuticals+Pvt.Ltd./@27.710514,85.304546,17z/data=!4m6!3m5!1s0x39eb196253fff0ff:0x8e49cfa5b18c34a4!8m2!3d27.7105093!4d85.3071209!16s%2Fg%2F11ss3f3jw2?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
  hours: '7:00 AM – 9:00 PM',
  year: 2026,
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Network', href: '#network' },
  { label: 'Contact', href: '#contact' },
];

export interface CommitmentPillar {
  title: string;
  description: string;
}

export const COMMITMENT_PILLARS: CommitmentPillar[] = [
  {
    title: 'Established in 2019',
    description:
      'Serving hospitals, clinics, and healthcare institutions across Nepal.',
  },
  {
    title: 'Quality & Reliable Sourcing',
    description:
      'Focused on product quality, professional service, and efficient supply management.',
  },
  {
    title: 'Comprehensive Portfolio',
    description:
      'Pharmaceuticals, biologics, medical equipment, surgical consumables, and hospital chemicals.',
  },
  {
    title: 'Direct Contact',
    description: `${COMPANY_INFO.phoneDisplay} · ${COMPANY_INFO.email}`,
  },
];

export interface ProductCategory {
  id: string;
  index: string;
  title: string;
  scope: string;
  description: string;
  inquiryTopic: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'pharmaceuticals-biologics',
    index: '01',
    title: 'Specialty Medicines & Biologics',
    scope: 'Clinical & Oncology Care',
    description:
      'Critical care, anesthesia, emergency medicines, higher antibiotics, IV fluids, respiratory, anticancer/oncology medicines, contrast media, vaccines, and cold-chain biologics.',
    inquiryTopic: 'Specialty Medicines & Biologics',
  },
  {
    id: 'surgical-consumables',
    index: '02',
    title: 'Surgical & Medical Consumables',
    scope: 'OT, Ward & General Supply',
    description:
      'Surgical consumables, medical disposables, and general hospital supplies and consumables tailored for routine and high-volume care.',
    inquiryTopic: 'Surgical Consumables & Medical Disposables',
  },
  {
    id: 'equipment-diagnostics',
    index: '03',
    title: 'Equipment & Lab Diagnostics',
    scope: 'Instruments & Testing',
    description:
      'Hospital instruments, medical equipment, and laboratory and diagnostic consumables supporting accurate clinical assessment and care.',
    inquiryTopic: 'Hospital Instruments & Medical Equipment',
  },
  {
    id: 'chemicals-infection-control',
    index: '04',
    title: 'Chemicals & Infection Control',
    scope: 'Safety & Sterilization',
    description:
      'Hospital chemicals, disinfectants, antiseptics, infection control products, and sterilization supplies for compliant healthcare facilities.',
    inquiryTopic: 'Hospital Chemicals, Disinfectants & Antiseptics',
  },
];

export type ServiceFilter =
  | 'all'
  | 'medicines'
  | 'consumables'
  | 'equipment'
  | 'infection';

export interface ServiceItem {
  number: string;
  title: string;
  setting: string;
  group: Exclude<ServiceFilter, 'all'>;
  description: string;
  inquiryTopic: string;
}

export const SERVICE_ITEMS: ServiceItem[] = [
  {
    number: '01',
    title: 'Critical Care, Anesthesia & Emergency Medicines',
    setting: 'ICU · Operating Theatres · ER',
    group: 'medicines',
    description:
      'Dedicated institutional supply inquiries for critical care, anesthesia, and emergency medicine requirements across acute-care departments.',
    inquiryTopic: 'Critical Care, Anesthesia & Emergency Medicines',
  },
  {
    number: '02',
    title: 'Higher Antibiotics & Specialty Pharmaceuticals',
    setting: 'Inpatient & Specialty Care',
    group: 'medicines',
    description:
      'Procurement and availability coordination for higher antibiotics and specialized pharmaceutical formulations used in hospital care.',
    inquiryTopic: 'Higher Antibiotics & Specialty Pharmaceuticals',
  },
  {
    number: '03',
    title: 'IV Fluids & Infusion Solutions',
    setting: 'Wards · Theatre · Outpatient',
    group: 'medicines',
    description:
      'Information and supply planning for IV fluids and infusion solutions supporting daily inpatient, surgical, and emergency care.',
    inquiryTopic: 'IV Fluids & Infusion Solutions',
  },
  {
    number: '04',
    title: 'Respiratory Care Medicines',
    setting: 'Pulmonology · General Care',
    group: 'medicines',
    description:
      'Product details and current availability guidance for respiratory care medicines across clinics and hospital departments.',
    inquiryTopic: 'Respiratory Care Medicines',
  },
  {
    number: '05',
    title: 'Anticancer & Oncology Medicines',
    setting: 'Oncology Departments · Centers',
    group: 'medicines',
    description:
      'Focused, responsive supply inquiries for anticancer and oncology medicine requirements for healthcare institutions.',
    inquiryTopic: 'Anticancer & Oncology Medicines',
  },
  {
    number: '06',
    title: 'Contrast Media',
    setting: 'Radiology · Imaging Units',
    group: 'equipment',
    description:
      'Direct inquiry support for contrast media used in diagnostic imaging and radiology departments across hospitals and centers.',
    inquiryTopic: 'Contrast Media',
  },
  {
    number: '07',
    title: 'Vaccines & Cold Chain Biologics',
    setting: 'Immunization · Cold-Chain Care',
    group: 'medicines',
    description:
      'Availability discussions and careful coordination for vaccines and cold-chain biologics requiring reliable handling standards.',
    inquiryTopic: 'Vaccines & Cold Chain Biologics',
  },
  {
    number: '08',
    title: 'Surgical Consumables & Medical Disposables',
    setting: 'Surgical Units · Procedure Rooms',
    group: 'consumables',
    description:
      'Consistent sourcing for surgical consumables and sterile medical disposables supporting operating theatres and clinical procedures.',
    inquiryTopic: 'Surgical Consumables & Medical Disposables',
  },
  {
    number: '09',
    title: 'Hospital Instruments & Medical Equipment',
    setting: 'Clinical & Institutional Infrastructure',
    group: 'equipment',
    description:
      'Inquiry and procurement support for hospital instruments and medical equipment suited to clinical, surgical, and diagnostic settings.',
    inquiryTopic: 'Hospital Instruments & Medical Equipment',
  },
  {
    number: '10',
    title: 'Hospital Chemicals, Disinfectants & Antiseptics',
    setting: 'Hygiene · Facility Care',
    group: 'infection',
    description:
      'Supply options for hospital-grade chemicals, disinfectants, and antiseptics supporting clean, safe patient-care environments.',
    inquiryTopic: 'Hospital Chemicals, Disinfectants & Antiseptics',
  },
  {
    number: '11',
    title: 'Infection Control & Sterilization Supplies',
    setting: 'CSSD · Wards · OT Safety',
    group: 'infection',
    description:
      'Reliable sourcing of infection control and sterilization supplies to uphold strict clinical hygiene and safety standards.',
    inquiryTopic: 'Infection Control & Sterilization Supplies',
  },
  {
    number: '12',
    title: 'Laboratory & Diagnostic Consumables',
    setting: 'Pathology · Clinical Labs',
    group: 'equipment',
    description:
      'Product details and supply coordination for laboratory and diagnostic consumables used in daily testing and hospital labs.',
    inquiryTopic: 'Laboratory & Diagnostic Consumables',
  },
  {
    number: '13',
    title: 'General Hospital Supplies & Consumables',
    setting: 'All Departments · Bulk Orders',
    group: 'consumables',
    description:
      'Everyday general hospital supplies and consumables consolidated into clear, practical institutional procurement inquiries.',
    inquiryTopic: 'General Hospital Supplies & Consumables',
  },
  {
    number: '14',
    title: 'Institutional Supply Management',
    setting: 'Hospitals & Clinics Across Nepal',
    group: 'consumables',
    description:
      'End-to-end procurement and distribution discussions helping healthcare institutions streamline recurring and specialty orders.',
    inquiryTopic: 'Institutional Supply Management',
  },
];

export const SERVICE_FILTERS: { id: ServiceFilter; label: string }[] = [
  { id: 'all', label: 'All Supplies' },
  { id: 'medicines', label: 'Medicines & Biologics' },
  { id: 'consumables', label: 'Surgical & Supplies' },
  { id: 'equipment', label: 'Equipment & Diagnostics' },
  { id: 'infection', label: 'Infection Control' },
];

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  objectPosition?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'supply-shelves',
    src: IMAGES.gallerySupplyShelves,
    alt: 'Organized blue-trimmed institutional pharmacy shelves stocked with antiseptics, specialty medicines, and healthcare supplies',
    title: 'Organized Pharmacy Supply Shelves',
    caption: 'Bright, structured blue-trimmed shelving stocked with specialty medicines, antiseptics, and institutional healthcare supplies.',
  },
  {
    id: 'coordination-room',
    src: IMAGES.institutionalSupply,
    alt: 'Institutional pharmaceutical stock and coordination room with full-wall blue-trimmed shelves and workspace desk',
    title: 'Stock & Coordination Room',
    caption: 'Full-wall medication storage paired with our dedicated institutional supply coordination workspace.',
  },
  {
    id: 'critical-care-injectables',
    src: IMAGES.galleryCriticalCare,
    alt: 'Shelf displaying Polymyxin B for Injection USP 500,000 Units and Colistimethate Sodium Velcol 2MIU vials',
    title: 'Critical Care Injectables',
    caption: 'Higher antibiotics and critical care injectables including Polymyxin B and Colistimethate Sodium (Velcol).',
  },
  {
    id: 'lmw-heparin-shelf',
    src: IMAGES.aboutVials,
    alt: 'Organized shelving stocked with Enoxaparin Sodium LMW Heparin pre-filled syringes including Cutena, Swinoxa, and M-NOXA',
    title: 'LMW Heparin & Specialty Injections',
    caption: 'Pre-filled Enoxaparin Sodium (LMW Heparin) syringes alongside specialty injectable formulations.',
  },
  {
    id: 'sterile-ampoules',
    src: IMAGES.galleryAmpoules,
    alt: 'Close-up of amber glass Metoclopramide Hydrochloride injection ampoules lined up in blister trays',
    title: 'Sterile Glass Injection Ampoules',
    caption: 'Carefully packaged amber glass injection ampoules prepared for clinical and hospital distribution.',
  },
  {
    id: 'anesthesia-iv-shelf',
    src: IMAGES.galleryAnesthesiaIv,
    alt: 'Blue-trimmed shelves stocked with Lidocaine injection, Onitron, Paracetamol IV infusions, and Metronidazole',
    title: 'Anesthesia & IV Infusion Shelf',
    caption: 'Hospital-grade anesthesia, antiemetic, analgesic, and IV infusion lines neatly organized by category.',
  },
  {
    id: 'specialty-medication-shelves',
    src: IMAGES.gallerySpecialtyShelves,
    alt: 'Multi-tier blue-trimmed shelves containing INTIMA-VT, Cutena, Savmoca, M-NOXA Enoxaparin Sodium, and P-GUT',
    title: 'Specialty Medication Stock',
    caption: 'Multi-tier storage dedicated to gynecological care, LMW Heparin injections, and gastric therapy.',
  },
  {
    id: 'ornidazole-oral-liquids',
    src: IMAGES.galleryOrnidazoleLiquid,
    alt: 'Shelves stocked with Ornidazole Infusion 500mg IV boxes and amber bottles of oral liquid preparations',
    title: 'Ornidazole IV Infusions & Liquids',
    caption: 'Dedicated shelving for Ornidazole IV infusions and oral liquid formulations ready for dispatch.',
    objectPosition: 'object-center',
  },
  {
    id: 'meropenem-zolin-shelf',
    src: IMAGES.galleryMeropenemShelf,
    alt: 'Pharmacy shelves stocked with Meropenem Injection Ronem, Zolin, Dextrose 50%, Frusemide, and Enoxaparin Sodium',
    title: 'Meropenem, Zolin & Specialty Shelf',
    caption: 'In-stock higher antibiotics, emergency injections, dextrose solutions, and hospital formulations.',
  },
  {
    id: 'warehouse-dispatch',
    src: IMAGES.galleryWarehouseDispatch,
    alt: 'Warehouse stockroom holding bulk IV fluid cartons, cold-chain refrigerator unit, and boxed pharmaceutical dispatches',
    title: 'Bulk IV Fluids & Dispatch Stockroom',
    caption: 'Active institutional stockroom handling bulk IV fluid cartons, cold-chain storage, and order fulfillment.',
    objectPosition: 'object-[center_35%]',
  },
];

export const INQUIRY_TOPICS = [
  'General Institutional Inquiry',
  'Specialty Medicines & Biologics',
  ...SERVICE_ITEMS.map((item) => item.inquiryTopic),
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export interface NetworkStat {
  value: string;
  label: string;
  detail?: string;
}

export const NETWORK_STATS: NetworkStat[] = [
  {
    value: '23+',
    label: 'Partner Hospitals',
    detail: '& Healthcare Institutions',
  },
  {
    value: '200+',
    label: 'Medicine Distributors',
    detail: 'Regional supply partners',
  },
  {
    value: '1,000+',
    label: 'Local Pharmacies',
    detail: 'Community access points',
  },
  {
    value: 'Nationwide',
    label: 'Coverage Across Nepal',
    detail: 'Connecting providers nationwide',
  },
];

export type PartnerRegion =
  | 'all'
  | 'kathmandu'
  | 'bhaktapur'
  | 'lalitpur'
  | 'outside';

export interface PartnerHospital {
  no: number;
  name: string;
  address: string;
  region: Exclude<PartnerRegion, 'all'>;
}

export const PARTNER_HOSPITALS: PartnerHospital[] = [
  { no: 1, name: 'HAMS Hospital', address: 'Dhumbarahi, Kathmandu', region: 'kathmandu' },
  { no: 2, name: 'Nagarik Community Teaching Hospital', address: 'Gatthaghar, Bhaktapur', region: 'bhaktapur' },
  { no: 3, name: 'Motherland Hospital', address: 'Pepsicola, Kathmandu', region: 'kathmandu' },
  { no: 4, name: 'Delta Hospital & Research Center', address: 'Kadaghari, Kathmandu', region: 'kathmandu' },
  { no: 5, name: 'Bhaktapur Model Hospital', address: 'Lokanthali, Bhaktapur', region: 'bhaktapur' },
  { no: 6, name: 'Bhaktapur International Hospital', address: 'Kaushaltar, Bhaktapur', region: 'bhaktapur' },
  { no: 7, name: 'Kantipur Hospital', address: 'Subidhanagar, Tinkune, Kathmandu', region: 'kathmandu' },
  { no: 8, name: 'Rhythm Neuropsychiatry Hospital and Research Center', address: 'Maharajgunj, Kathmandu', region: 'kathmandu' },
  { no: 9, name: 'Mahakali Provincial Hospital', address: 'Mahendranagar, Kanchanpur', region: 'outside' },
  { no: 10, name: 'Helios Hospital', address: 'Jawalakhel, Lalitpur', region: 'lalitpur' },
  { no: 11, name: 'Patan International Hospital', address: 'Lalitpur', region: 'lalitpur' },
  { no: 12, name: 'Phulkharka Gramin Hospital', address: 'Phulkharka, Dhading', region: 'outside' },
  { no: 13, name: 'Barhabise Nagar Hospital', address: 'Barhabise, Sindhupalchok', region: 'outside' },
  { no: 14, name: 'Seti Provincial Hospital', address: 'Dhangadhi, Kailali', region: 'outside' },
  { no: 15, name: 'Barhabise Urban Eye Clinic', address: 'Barhabise, Sindhupalchok', region: 'outside' },
  { no: 16, name: 'Jalbire Primary Health Care Center', address: 'Jalbire, Sindhupalchok', region: 'outside' },
  { no: 17, name: 'Gautam Buddha International Cardiac Hospital', address: 'Balkumari, Lalitpur', region: 'lalitpur' },
  { no: 18, name: 'Summit Hospital Pvt. Ltd.', address: 'Lokanthali, Bhaktapur', region: 'bhaktapur' },
  { no: 19, name: 'Hope Hospital', address: 'Sinamangal, Kathmandu', region: 'kathmandu' },
  { no: 20, name: 'Nepal-Bharat Maitri Hospital', address: 'Mitrapark, Kathmandu', region: 'kathmandu' },
  { no: 21, name: 'Era International Hospital', address: 'Sorakhutte, Kathmandu', region: 'kathmandu' },
  { no: 22, name: 'Swacon International Hospital Pvt. Ltd.', address: 'Battisputali, Kathmandu', region: 'kathmandu' },
  { no: 23, name: 'Sumeru Hospital Pvt. Ltd.', address: 'Dhapakhel, Lalitpur', region: 'lalitpur' },
];

export const PARTNER_REGION_FILTERS: { id: PartnerRegion; label: string }[] = [
  { id: 'all', label: 'All (23)' },
  { id: 'kathmandu', label: 'Kathmandu' },
  { id: 'bhaktapur', label: 'Bhaktapur' },
  { id: 'lalitpur', label: 'Lalitpur' },
  { id: 'outside', label: 'Outside Valley' },
];
