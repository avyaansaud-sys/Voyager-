export const BRAND_LOGO_URL = '/assets/aistudio/Voyager_Pharmaceuticals_Blue_Seal_82d4ec6c.png';

export const IMAGES = {
  heroClinical: '/src/assets/images/hero_pharma_clinical_1798075367619.jpg',
  aboutVials: '/src/assets/images/about_vials_display_1798075367439.jpg',
  institutionalSupply: '/src/assets/images/institutional_hospital_supply_1798075368119.jpg',
  galleryIvSpecialty: '/src/assets/images/gallery_iv_specialty_1798075367950.jpg',
  galleryStorage: '/src/assets/images/gallery_pharma_storage_1798075368810.jpg',
} as const;

export const COMPANY_INFO = {
  name: 'Voyager Pharmaceuticals Pvt. Ltd.',
  shortName: 'Voyager Pharmaceuticals',
  tagline: 'Your Partner in Pharmaceutical Excellence.',
  summary:
    'Specialty medicines and medical supply for healthcare institutions across Nepal.',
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
  hours: '7:00 AM – 10:00 PM',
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
  { label: 'Contact', href: '#contact' },
];

export interface CommitmentPillar {
  title: string;
  description: string;
}

export const COMMITMENT_PILLARS: CommitmentPillar[] = [
  {
    title: 'Quality-Focused Approach',
    description: 'Healthcare-focused service, handling, and documentation standards.',
  },
  {
    title: 'Professional Support',
    description: 'Direct coordination for hospital and institutional medicine requirements.',
  },
  {
    title: 'Institutional Supply',
    description: 'Built for hospitals, clinics, and healthcare institutions across Nepal.',
  },
  {
    title: 'Kathmandu Contact',
    description: `${COMPANY_INFO.hours} · ${COMPANY_INFO.phoneDisplay}`,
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
    id: 'pharmaceutical-products',
    index: '01',
    title: 'Pharmaceutical Products',
    scope: 'Core Institutional Range',
    description:
      'Specialty and prescription formulations supplied for hospital pharmacies, clinical departments, and institutional procurement teams.',
    inquiryTopic: 'Pharmaceutical Products',
  },
  {
    id: 'medical-essentials',
    index: '02',
    title: 'Medical Essentials',
    scope: 'Clinical Support Supplies',
    description:
      'Essential medical supplies and day-to-day healthcare consumables supporting wards, outpatient clinics, and care facilities.',
    inquiryTopic: 'Medical Essentials',
  },
  {
    id: 'health-wellness',
    index: '03',
    title: 'Health & Wellness',
    scope: 'Supportive Healthcare',
    description:
      'Everyday health and wellness essentials available for inquiry alongside broader institutional healthcare requirements.',
    inquiryTopic: 'Health & Wellness',
  },
  {
    id: 'personal-care',
    index: '04',
    title: 'Personal Care',
    scope: 'General Healthcare',
    description:
      'Selected personal care and general hygiene products to complement broader facility and clinic supply inquiries.',
    inquiryTopic: 'Personal Care',
  },
];

export type ServiceFilter = 'all' | 'hospital' | 'therapeutic' | 'institutional';

export interface ServiceItem {
  number: string;
  title: string;
  setting: string;
  group: Exclude<ServiceFilter, 'all'>;
  description: string;
  inquiryTopic: string;
  featured?: boolean;
}

export const SERVICE_ITEMS: ServiceItem[] = [
  {
    number: '01',
    title: 'Anesthesia Medicines',
    setting: 'Operating Theatres · Surgical Units',
    group: 'hospital',
    description:
      'Dedicated inquiries covering anesthesia formulations for surgical teams, hospital operating theatres, and procedural clinics.',
    inquiryTopic: 'Anesthesia Medicines',
    featured: true,
  },
  {
    number: '02',
    title: 'Critical Care Medicines',
    setting: 'ICU · Emergency Departments',
    group: 'hospital',
    description:
      'Focused supply coordination for intensive care and emergency medicine requirements across hospitals and referral centers.',
    inquiryTopic: 'Critical Care Medicines',
    featured: true,
  },
  {
    number: '03',
    title: 'Higher Antibiotics',
    setting: 'Inpatient & Specialty Care',
    group: 'therapeutic',
    description:
      'Availability discussions and institutional ordering support for advanced antibiotic lines used in inpatient clinical settings.',
    inquiryTopic: 'Higher Antibiotics',
  },
  {
    number: '04',
    title: 'Full Range of IV Fluids',
    setting: 'Wards · Theatre · Outpatient',
    group: 'hospital',
    description:
      'Information and supply planning for a complete range of intravenous fluid solutions tailored to routine and high-volume care.',
    inquiryTopic: 'Full Range of IV Fluids',
  },
  {
    number: '05',
    title: 'Respiratory Medicines',
    setting: 'Pulmonology · General Care',
    group: 'therapeutic',
    description:
      'Product details and current availability guidance for respiratory medicine requirements across clinics and hospital wards.',
    inquiryTopic: 'Respiratory Medicines',
  },
  {
    number: '06',
    title: 'LMW Heparin',
    setting: 'Low Molecular Weight Heparin',
    group: 'therapeutic',
    description:
      'Direct inquiry support for Low Molecular Weight Heparin formulations, including current product details and institutional availability.',
    inquiryTopic: 'LMW Heparin (Low Molecular Weight Heparin)',
  },
  {
    number: '07',
    title: 'Anticancer Medicines',
    setting: 'Oncology Departments · Centers',
    group: 'therapeutic',
    description:
      'Confidential, responsive inquiries regarding our anticancer medicine range and current availability for healthcare institutions.',
    inquiryTopic: 'Anticancer Medicines',
  },
  {
    number: '08',
    title: 'Institutional Medicine Supply',
    setting: 'Hospitals & Clinics Across Nepal',
    group: 'institutional',
    description:
      'Consolidated procurement conversations from our Chhetrapati, Kathmandu base to organize recurring and specialty institutional orders.',
    inquiryTopic: 'Institutional Medicine Supply',
    featured: true,
  },
];

export const SERVICE_FILTERS: { id: ServiceFilter; label: string }[] = [
  { id: 'all', label: 'All Specialties' },
  { id: 'hospital', label: 'Hospital & ICU' },
  { id: 'therapeutic', label: 'Therapeutic Lines' },
  { id: 'institutional', label: 'Institutional' },
];

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  span?: 'wide' | 'normal';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'clinical-interior',
    src: IMAGES.heroClinical,
    alt: 'Modern institutional hospital pharmacy interior with neatly aligned glass vials and IV fluid bags',
    title: 'Institutional Pharmacy Environment',
    caption: 'Illustrative healthcare setting organized for precision specialty supply.',
    span: 'wide',
  },
  {
    id: 'vials-display',
    src: IMAGES.aboutVials,
    alt: 'Illustrative display of clear glass medicine vials, amber ampoules, and IV fluid bottles on frosted glass shelves',
    title: 'Vials, Ampoules & IV Fluids',
    caption: 'Illustrative display of glass vials, ampoules, and sterile fluid containers.',
  },
  {
    id: 'procurement-desk',
    src: IMAGES.institutionalSupply,
    alt: 'Healthcare professional reviewing medical supply records at a clean institutional workspace',
    title: 'Supply Coordination Workspace',
    caption: 'Practical inquiry handling and documentation for hospital procurement teams.',
  },
  {
    id: 'iv-specialty',
    src: IMAGES.galleryIvSpecialty,
    alt: 'Sterile IV fluid bags, vials, ampoules, and sealed syringes on a clean stone and glass surface',
    title: 'Sterile & Specialty Essentials',
    caption: 'Illustrative showcase of IV fluids, sealed ampoules, and clinical supplies.',
  },
  {
    id: 'storage-corridor',
    src: IMAGES.galleryStorage,
    alt: 'Clean climate-controlled pharmaceutical storage corridor with white shelving and medical containers',
    title: 'Organized Pharmaceutical Storage',
    caption: 'Clean, structured storage environment reflecting institutional standards.',
    span: 'wide',
  },
];

export const INQUIRY_TOPICS = [
  'General Institutional Inquiry',
  'Anesthesia Medicines',
  'Critical Care Medicines',
  'Higher Antibiotics',
  'Full Range of IV Fluids',
  'Respiratory Medicines',
  'LMW Heparin (Low Molecular Weight Heparin)',
  'Anticancer Medicines',
  'Institutional Medicine Supply',
  'Pharmaceutical Products',
  'Medical Essentials',
  'Health & Wellness',
  'Personal Care',
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
