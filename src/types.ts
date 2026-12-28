export type ProductClass = 'OTC' | 'Rx Required' | 'Device';

export type ConcernId =
  | 'all'
  | 'vitamins'
  | 'pain'
  | 'allergy'
  | 'digestion'
  | 'skin'
  | 'diagnostics'
  | 'hydration';

export interface PackOption {
  id: string;
  label: string;
  price: number;
  mrp: number;
  units: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  activeSalt: string;
  concern: Exclude<ConcernId, 'all'>;
  concernLabel: string;
  productClass: ProductClass;
  price: number;
  mrp: number;
  packSize: string;
  rating: number;
  reviewCount: number;
  image?: string;
  shelfAccent?: string;
  formLabel?: string;
  description: string;
  howToUse: string;
  pharmacistNote: string;
  safetyWarnings: string[];
  keywords: string[];
  packOptions: PackOption[];
  isBestSeller?: boolean;
}

export interface CartItem {
  productId: string;
  packId: string;
  name: string;
  packLabel: string;
  unitPrice: number;
  unitMrp: number;
  quantity: number;
  image?: string;
  shelfAccent?: string;
  productClass: ProductClass;
  activeSalt: string;
}

export interface HealthConcern {
  id: Exclude<ConcernId, 'all'>;
  label: string;
  shortNote: string;
  iconName:
    | 'Sun'
    | 'Activity'
    | 'Wind'
    | 'Pill'
    | 'Sparkles'
    | 'HeartPulse'
    | 'Droplets';
  tint: string;
}

export interface ClinicalService {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  feeLabel: string;
  turnaround: string;
  category: 'Counter Service' | 'Home Lab Test' | 'Consultation';
  details: string;
  includedItems: string[];
}

export interface JournalArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  author: string;
  authorRole: string;
  publishedDate: string;
  excerpt: string;
  keyTakeaway: string;
  paragraphs: string[];
}

export interface DeliveryLocation {
  id: string;
  city: string;
  area: string;
  pincode: string;
  eta: string;
  expressAvailable: boolean;
}

export interface UploadedRx {
  id: string;
  fileName: string;
  previewUrl: string | null;
  patientName: string;
  phone: string;
  notes: string;
  submittedAt: string;
  stage: 1 | 2 | 3;
}
