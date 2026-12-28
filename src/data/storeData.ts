import {
  ClinicalService,
  DeliveryLocation,
  HealthConcern,
  JournalArticle,
  Product,
} from '../types';

export const STORE_CONFIG = {
  brandName: 'Clearleaf',
  fullName: 'Clearleaf Pharmacy',
  tagline: 'Everyday medicines, checked by a real pharmacist.',
  freeDeliveryThreshold: 499,
  expressFee: 49,
  phone: '+91 11 4028 6400',
  email: 'dispensary@clearleafpharmacy.in',
  address: '18 Market Arcade, Hauz Khas Enclave, New Delhi 110016',
  licenseNumber: 'DL-20B/21B-84920',
  currency: '₹',
  hours: [
    { days: 'Monday to Friday', time: '08:00 – 21:30' },
    { days: 'Saturday', time: '08:30 – 21:00' },
    { days: 'Sunday', time: '09:00 – 19:00' },
    { days: 'Public Holidays', time: '10:00 – 18:00' },
  ],
  superintendent: {
    name: 'Dr. Arvind Kulkarni',
    credentials: 'M.Pharm · Reg. Pharmacist #DPC-41908',
    quote:
      'The most useful thing a pharmacist does each day is make sure your medicine actually fits your life — not just hand over a strip.',
    bio: 'Nineteen years across community dispensing and clinical medication reviews, focused on simplifying repeat prescriptions for older adults and busy families.',
  },
  stats: [
    { value: '19 yrs', label: 'Independent dispensing' },
    { value: '48,000+', label: 'Prescriptions filled yearly' },
    { value: '100%', label: 'Pharmacist-checked orders' },
    { value: '90 min', label: 'Average local dispatch' },
  ],
  demoCodes: {
    FIRST15: { discountPct: 15, label: '15% off first order' },
    CARE10: { discountPct: 10, label: '10% family wellness savings' },
  } as Record<string, { discountPct: number; label: string }>,
};

export const DELIVERY_LOCATIONS: DeliveryLocation[] = [
  {
    id: 'del-hk',
    city: 'New Delhi',
    area: 'Hauz Khas Enclave',
    pincode: '110016',
    eta: '90 min express',
    expressAvailable: true,
  },
  {
    id: 'del-gk',
    city: 'New Delhi',
    area: 'Greater Kailash II',
    pincode: '110048',
    eta: '2 hrs express',
    expressAvailable: true,
  },
  {
    id: 'ggn-dlf',
    city: 'Gurugram',
    area: 'DLF Phase IV',
    pincode: '122009',
    eta: 'Same-day by 7 PM',
    expressAvailable: true,
  },
  {
    id: 'noi-18',
    city: 'Noida',
    area: 'Sector 18',
    pincode: '201301',
    eta: 'Next-day morning',
    expressAvailable: false,
  },
];

export const HEALTH_CONCERNS: HealthConcern[] = [
  {
    id: 'vitamins',
    label: 'Vitamins & Daily Care',
    shortNote: 'D3, Omega-3, daily micronutrients',
    iconName: 'Sun',
    tint: '#FEF3C7',
  },
  {
    id: 'pain',
    label: 'Pain & Fever',
    shortNote: 'Headache, body ache, fever relief',
    iconName: 'Activity',
    tint: '#DCF4E6',
  },
  {
    id: 'skin',
    label: 'Skin & Barrier',
    shortNote: 'Ceramides, dryness & daily recovery',
    iconName: 'Sparkles',
    tint: '#EAE6FA',
  },
  {
    id: 'hydration',
    label: 'Hydration & Recovery',
    shortNote: 'WHO-formula ORS & electrolytes',
    iconName: 'Droplets',
    tint: '#E8F7CB',
  },
  {
    id: 'allergy',
    label: 'Cold & Allergy',
    shortNote: 'Relief for dust, pollen & flare-ups',
    iconName: 'Wind',
    tint: '#DCF0FB',
  },
  {
    id: 'digestion',
    label: 'Stomach & Reflux',
    shortNote: 'Acidity & prescription gut care',
    iconName: 'Pill',
    tint: '#FBE7D6',
  },
  {
    id: 'diagnostics',
    label: 'Monitors & Devices',
    shortNote: 'BP cuffs, thermometers, home checks',
    iconName: 'HeartPulse',
    tint: '#E2ECE9',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'vitamin-d3',
    sku: 'CL-001',
    name: 'Vitamin D3 2000 IU Softgels',
    brand: 'Solis Health',
    activeSalt: 'Cholecalciferol 2000 IU',
    concern: 'vitamins',
    concernLabel: 'Vitamins & Daily Care',
    productClass: 'OTC',
    price: 349,
    mrp: 420,
    packSize: '60 softgels',
    rating: 4.9,
    reviewCount: 628,
    image: '/images/prod-vitamin-d3.jpg',
    description:
      'Daily sunshine vitamin suspended in cold-pressed olive oil for reliable absorption across bone density, mood, and immune maintenance.',
    howToUse: 'Swallow 1 softgel daily after your largest meal containing healthy fats.',
    pharmacistNote:
      'If your lab level is below 20 ng/mL, ask your physician before combining with high-dose weekly sachets.',
    safetyWarnings: [
      'Do not exceed recommended daily dose without blood-level testing.',
      'Store below 25°C away from direct sunlight.',
    ],
    keywords: ['vitamin d', 'd3', 'bone', 'immunity', 'sunshine', 'fatigue', 'cholecalciferol'],
    isBestSeller: true,
    packOptions: [
      { id: '30-sg', label: '30 softgels', price: 199, mrp: 240, units: '1-month supply' },
      { id: '60-sg', label: '60 softgels', price: 349, mrp: 420, units: '2-month supply' },
      { id: '120-sg', label: '120 softgels', price: 620, mrp: 790, units: '4-month supply' },
    ],
  },
  {
    id: 'omega-3',
    sku: 'CL-002',
    name: 'Triple-Strength Omega-3',
    brand: 'Nordic Shore',
    activeSalt: 'EPA 540mg + DHA 360mg',
    concern: 'vitamins',
    concernLabel: 'Vitamins & Daily Care',
    productClass: 'OTC',
    price: 790,
    mrp: 950,
    packSize: '60 softgels',
    rating: 4.8,
    reviewCount: 384,
    image: '/images/prod-omega3.jpg',
    description:
      'Purified deep-sea triglyceride Omega-3 with gentle lemon-oil coating to prevent fishy aftertaste while supporting heart, lipid, and joint comfort.',
    howToUse: 'Take 1 to 2 softgels daily with food.',
    pharmacistNote:
      'Pause high-dose fish oil 7 days before planned surgery, and check with your doctor if taking blood thinners such as warfarin.',
    safetyWarnings: [
      'Molecularly distilled for mercury and PCB clearance.',
      'Contains fish-derived gelatin.',
    ],
    keywords: ['heart', 'cholesterol', 'fish oil', 'epa', 'dha', 'joints', 'omega', 'triglyceride'],
    isBestSeller: true,
    packOptions: [
      { id: '30-sg', label: '30 softgels', price: 440, mrp: 520, units: '1-month supply' },
      { id: '60-sg', label: '60 softgels', price: 790, mrp: 950, units: '2-month supply' },
      { id: '90-sg', label: '90 softgels', price: 1120, mrp: 1380, units: '3-month supply' },
    ],
  },
  {
    id: 'pain-relief',
    sku: 'CL-003',
    name: 'Paracetamol 500mg Tablets',
    brand: 'Clearleaf Essentials',
    activeSalt: 'Acetaminophen 500mg',
    concern: 'pain',
    concernLabel: 'Pain & Fever',
    productClass: 'OTC',
    price: 42,
    mrp: 50,
    packSize: '10 tablets',
    rating: 4.9,
    reviewCount: 1190,
    image: '/images/prod-pain-relief.jpg',
    description:
      'Fast-acting first-line relief for mild headaches, toothache, post-vaccination soreness, muscular aches, and seasonal fever.',
    howToUse: 'Adults: 1–2 tablets every 4 to 6 hours as needed. Do not exceed 8 tablets in 24 hours.',
    pharmacistNote:
      'Check labels on cold-and-flu syrups before doubling up — many multi-symptom remedies already contain paracetamol.',
    safetyWarnings: [
      'Maintain at least 4 hours between doses.',
      'Seek medical review if fever persists beyond 3 consecutive days.',
    ],
    keywords: ['fever', 'headache', 'pain', 'body ache', 'paracetamol', 'dolo', 'crocin', 'tablet'],
    isBestSeller: true,
    packOptions: [
      { id: '10-tabs', label: '1 strip (10)', price: 42, mrp: 50, units: '10 tablets' },
      { id: '30-tabs', label: '3 strips (30)', price: 112, mrp: 150, units: '30 tablets' },
    ],
  },
  {
    id: 'ceramide-cream',
    sku: 'CL-004',
    name: 'Ceramide Barrier Repair Cream',
    brand: 'Dermaform',
    activeSalt: 'Ceramide NP + Niacinamide 4%',
    concern: 'skin',
    concernLabel: 'Skin & Barrier',
    productClass: 'OTC',
    price: 380,
    mrp: 450,
    packSize: '50 ml airless pump',
    rating: 4.9,
    reviewCount: 447,
    image: '/images/prod-skin-cream.jpg',
    description:
      'Fragrance-free, dermatologist-developed emulsion that rebuilds dry, irritated, or wind-chapped skin barriers without heavy greasiness.',
    howToUse: 'Apply generously onto clean, slightly damp skin morning and evening.',
    pharmacistNote:
      'Safe to layer over prescription retinoids or mild steroid creams — wait 10 minutes after applying active treatment.',
    safetyWarnings: [
      'Zero fragrance, parabens, or essential oils.',
      'Non-comedogenic; patch-test if skin is actively inflamed.',
    ],
    keywords: ['skin', 'dry', 'eczema', 'moisturizer', 'ceramide', 'redness', 'barrier', 'face', 'cream'],
    isBestSeller: true,
    packOptions: [
      { id: '50-ml', label: '50 ml pump', price: 380, mrp: 450, units: '1.7 fl oz' },
      { id: '100-ml', label: '100 ml pump', price: 690, mrp: 820, units: 'Full size' },
      { id: '200-ml', label: '200 ml pump', price: 1190, mrp: 1480, units: 'Family size' },
    ],
  },
  {
    id: 'electrolytes-ors',
    sku: 'CL-005',
    name: 'Rehydrate ORS Electrolytes',
    brand: 'Clearleaf Essentials',
    activeSalt: 'WHO Low-Osmolarity Salts',
    concern: 'hydration',
    concernLabel: 'Hydration & Recovery',
    productClass: 'OTC',
    price: 185,
    mrp: 220,
    packSize: '10 single-dose sachets',
    rating: 4.9,
    reviewCount: 705,
    image: '/images/prod-electrolytes.jpg',
    description:
      'Balanced sodium, potassium, and dextrose formula restoring fluid levels steadily during heat exhaustion, stomach upset, travel, or workouts.',
    howToUse: 'Dissolve 1 complete sachet in 200 mL of clean drinking water. Sip steadily over 20 minutes.',
    pharmacistNote:
      'Do not add extra sugar or store mixed solution beyond 24 hours. Continue plain water alongside for children under 2.',
    safetyWarnings: [
      'No artificial dyes or preservatives.',
      'Consult your physician if managing sodium-restricted heart failure.',
    ],
    keywords: ['ors', 'hydration', 'electrolyte', 'summer', 'dehydration', 'weakness', 'diarrhea', 'sachet'],
    packOptions: [
      { id: '10-sach', label: '10 sachets', price: 185, mrp: 220, units: 'Single box' },
      { id: '20-sach', label: '20 sachets', price: 340, mrp: 440, units: 'Twin pack' },
    ],
  },
  {
    id: 'omeprazole-rx',
    sku: 'CL-006',
    name: 'Omeprazole 20mg Capsules',
    brand: 'GastroCare Lab',
    activeSalt: 'Omeprazole 20mg (Delayed-Release)',
    concern: 'digestion',
    concernLabel: 'Stomach & Reflux',
    productClass: 'Rx Required',
    price: 165,
    mrp: 198,
    packSize: '28 capsules',
    rating: 4.8,
    reviewCount: 289,
    shelfAccent: '#D97706',
    formLabel: 'Delayed-release capsules · Rx',
    description:
      'Proton-pump inhibitor dispensed against a valid prescription for recurring acid reflux, heartburn, and gastric protection.',
    howToUse: 'Swallow whole 30 minutes before breakfast. Do not crush or chew the capsule.',
    pharmacistNote:
      'Long-term PPI courses beyond 8 weeks should be reviewed with your doctor, especially if you also take clopidogrel.',
    safetyWarnings: [
      'Prescription required: attach your doctor note before dispatch.',
      'Every Rx order is verified by a registered pharmacist.',
    ],
    keywords: ['acidity', 'reflux', 'gas', 'heartburn', 'stomach', 'ppi', 'ulcer', 'rx', 'omeprazole'],
    packOptions: [
      { id: '14-caps', label: '14 caps', price: 92, mrp: 110, units: '2-week course' },
      { id: '28-caps', label: '28 caps', price: 165, mrp: 198, units: '4-week course' },
    ],
  },
  {
    id: 'allergy-cetirizine',
    sku: 'CL-007',
    name: 'Cetirizine 10mg Tablets',
    brand: 'Clearleaf Essentials',
    activeSalt: 'Cetirizine HCl 10mg',
    concern: 'allergy',
    concernLabel: 'Cold & Allergy',
    productClass: 'OTC',
    price: 58,
    mrp: 72,
    packSize: '10 tablets',
    rating: 4.7,
    reviewCount: 514,
    shelfAccent: '#0284C7',
    formLabel: 'Oral antihistamine · 24h',
    description:
      '24-hour relief from sneezing, runny nose, itchy eyes, and skin hives triggered by dust, pollen, or seasonal weather shifts.',
    howToUse: 'Take 1 tablet once daily, preferably in the evening if you are sensitive to mild drowsiness.',
    pharmacistNote:
      'If you drive long distances or need zero sedation, ask our counter team about switching to fexofenadine 120mg.',
    safetyWarnings: [
      'May cause mild drowsiness in some individuals.',
      'Avoid alcohol while taking antihistamines.',
    ],
    keywords: ['allergy', 'sneezing', 'cold', 'dust', 'pollen', 'itching', 'hives', 'sinus', 'cetirizine'],
    packOptions: [
      { id: '10-tabs', label: '1 strip (10)', price: 58, mrp: 72, units: '10 tablets' },
      { id: '30-tabs', label: '3 strips (30)', price: 155, mrp: 216, units: '30 tablets' },
    ],
  },
  {
    id: 'bp-monitor',
    sku: 'CL-008',
    name: 'Automated Arm BP Monitor',
    brand: 'VeroMed',
    activeSalt: 'Oscillometric Dual-User Sensor',
    concern: 'diagnostics',
    concernLabel: 'Monitors & Devices',
    productClass: 'Device',
    price: 2190,
    mrp: 2890,
    packSize: 'Monitor + 22–42 cm cuff',
    rating: 4.8,
    reviewCount: 332,
    shelfAccent: '#0E5C40',
    formLabel: 'Calibrated home diagnostic',
    description:
      'Clinically validated upper-arm monitor with irregular-heartbeat detection, gentle cuff inflation, and 90-reading memory for two profiles.',
    howToUse: 'Sit quietly for 5 minutes with feet flat. Place cuff 2 cm above the elbow bend at heart level.',
    pharmacistNote:
      'Bring your unit to our counter anytime for a free side-by-side accuracy check against our calibrated clinic monitor.',
    safetyWarnings: [
      'Includes 3-year manufacturer warranty and batteries.',
      'USB-C power port included for desk or travel use.',
    ],
    keywords: ['blood pressure', 'bp', 'hypertension', 'heart', 'monitor', 'device', 'machine'],
    packOptions: [
      { id: 'standard-cuff', label: 'Standard cuff', price: 2190, mrp: 2890, units: '22–42 cm' },
      { id: 'wide-kit', label: 'Monitor + Case', price: 2490, mrp: 3290, units: 'Travel case & adapter' },
    ],
  },
  {
    id: 'ir-thermometer',
    sku: 'CL-009',
    name: 'Dual Infrared Thermometer',
    brand: 'VeroMed',
    activeSalt: 'Non-Contact Forehead & Ear',
    concern: 'diagnostics',
    concernLabel: 'Monitors & Devices',
    productClass: 'Device',
    price: 1290,
    mrp: 1650,
    packSize: '1 unit + storage pouch',
    rating: 4.7,
    reviewCount: 248,
    shelfAccent: '#0E5C40',
    formLabel: '1-second silent night mode',
    description:
      'One-second clinical temperature reading with silent mode for sleeping children, backlit display, and 32-reading fever trend log.',
    howToUse: 'Hold 2–3 cm from the center of a dry forehead, press trigger, and read after the chime.',
    pharmacistNote:
      'Allow the unit 15 minutes at room temperature after returning indoors from summer heat or air-conditioning.',
    safetyWarnings: [
      'Clinically calibrated ±0.2°C accuracy.',
      '2-year replacement warranty included.',
    ],
    keywords: ['thermometer', 'fever', 'temperature', 'baby', 'kids', 'infrared', 'device'],
    packOptions: [
      { id: 'single-unit', label: 'Single unit', price: 1290, mrp: 1650, units: 'With pouch & batteries' },
    ],
  },
];

export const SPOTLIGHT_PRODUCT = PRODUCTS[0]; // Vitamin D3 2000 IU (studio packshot)

export const CLINICAL_SERVICES: ClinicalService[] = [
  {
    id: 'bp-check',
    number: '01',
    title: 'Walk-in Blood Pressure & Pulse Check',
    subtitle: 'Quiet private booth reading with a written 7-day tracking card.',
    feeLabel: 'Free',
    turnaround: '10 min walk-in',
    category: 'Counter Service',
    details:
      'Performed by a registered pharmacist using a clinically calibrated upper-arm cuff. Includes guidance on home monitoring technique and when to consult your physician.',
    includedItems: [
      'Two seated readings 2 minutes apart',
      'Pulse regularity screening note',
      'Printed record card for your doctor',
    ],
  },
  {
    id: 'repeat-sync',
    number: '02',
    title: 'Monthly Repeat Prescription Sync',
    subtitle: 'We align every refill date so chronic medicines arrive together once a month.',
    feeLabel: 'Free service',
    turnaround: 'Auto-scheduled',
    category: 'Counter Service',
    details:
      'Ideal for diabetes, thyroid, blood pressure, or lipid management — we check remaining strips, message you 5 days early, and confirm before dispatch.',
    includedItems: [
      'Single monthly doorstep delivery',
      '5-day WhatsApp or SMS reminder',
      'Batch-matched brand continuity',
    ],
  },
  {
    id: 'med-review',
    number: '03',
    title: 'Private Medicines & Interaction Review',
    subtitle: 'A calm 15-minute phone or counter session covering all prescriptions & supplements.',
    feeLabel: '₹249',
    turnaround: 'Same-day slot',
    category: 'Consultation',
    details:
      'Bring your prescriptions, OTC strips, and vitamins. Dr. Kulkarni or a senior pharmacist checks timing conflicts, duplicate ingredients, and simpler alternatives.',
    includedItems: [
      'Interaction check across Rx & supplements',
      'Clear morning-to-night schedule sheet',
      'Generic equivalent cost review',
    ],
  },
  {
    id: 'home-lab-basic',
    number: '04',
    title: 'Preventive Wellness Blood Panel',
    subtitle: 'HbA1c, Lipid Profile, Vitamin D3, B12, Thyroid (TSH) & CBC at home.',
    feeLabel: '₹1,499',
    turnaround: 'Reports in 24 hrs',
    category: 'Home Lab Test',
    details:
      'Certified phlebotomist visits your home between 6:30 AM and 10:30 AM with sealed single-use kits. Results come with a plain-language pharmacist summary.',
    includedItems: [
      '64 biomarkers including D3, B12 & HbA1c',
      'Free home sample collection',
      'Pharmacist-annotated digital report',
    ],
  },
  {
    id: 'device-calibration',
    number: '05',
    title: 'Home Monitor Accuracy Check',
    subtitle: 'Verify your home BP monitor or thermometer against clinic reference units.',
    feeLabel: 'Free',
    turnaround: '15 min counter check',
    category: 'Counter Service',
    details:
      'Cuffs drift after years of travel and storage. Drop in with any brand of digital monitor for a complimentary side-by-side verification.',
    includedItems: [
      'Side-by-side reference comparison',
      'Cuff sizing and battery check',
      'Simple maintenance advice',
    ],
  },
  {
    id: 'heart-diabetes-lab',
    number: '06',
    title: 'Heart & Metabolic Checkup',
    subtitle: 'Comprehensive fasting panel tailored for adults 35+ managing BP or sugar.',
    feeLabel: '₹1,899',
    turnaround: 'Reports in 24 hrs',
    category: 'Home Lab Test',
    details:
      'Tracks fasting glucose, insulin, lipid ratios, liver and kidney markers, and high-sensitivity CRP so trends are caught calmly and early.',
    includedItems: [
      'Fasting glucose, HbA1c & lipid ratios',
      'Liver, kidney & hs-CRP markers',
      'Complimentary 10-min report call',
    ],
  },
];

export const TESTIMONIALS = [
  {
    id: 'rev-1',
    name: 'Meera Deshmukh',
    neighborhood: 'Hauz Khas',
    tag: 'Repeat Rx patient · 2 yrs',
    quote:
      'My father takes five daily tablets. Clearleaf caught a timing overlap between his thyroid dose and calcium supplement the very first week we switched.',
  },
  {
    id: 'rev-2',
    name: 'Rohan Malhotra',
    neighborhood: 'Greater Kailash II',
    tag: 'Express delivery',
    quote:
      'Uploaded my daughter’s prescription at 8 PM during a fever spike — a pharmacist called to confirm the dose in under ten minutes and it reached us by 9:15.',
  },
  {
    id: 'rev-3',
    name: 'Ananya Nair',
    neighborhood: 'DLF Phase IV',
    tag: 'Home lab & vitamins',
    quote:
      'Everything feels calm and honest. No pushy upsells, clear ingredient labels, and the lab summary actually explained what my Vitamin D result meant.',
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'guide-rx-timing',
    title: 'Why timing matters: spacing thyroid, iron, and calcium doses',
    category: 'Dispensary notes',
    readTime: '5 min read',
    author: 'Dr. Arvind Kulkarni',
    authorRole: 'Superintendent Pharmacist',
    publishedDate: '12 Dec 2026',
    excerpt:
      'Common everyday supplements quietly block up to half of certain prescriptions when swallowed together with morning tea or coffee.',
    keyTakeaway:
      'Separate thyroid tablets from calcium, iron, or magnesium by at least 2 to 4 hours for consistent lab control.',
    paragraphs: [
      'Most medicine mix-ups do not happen because someone takes the wrong tablet — they happen because two perfectly good products reach the stomach at the exact same minute.',
      'Levothyroxine works best on an empty stomach with plain water, at least 45 minutes before tea, coffee, or breakfast. Calcium, iron, and magnesium bind to it directly, lowering how much your body absorbs over months.',
      'A simple daily rhythm solves it: thyroid tablet upon waking, iron or multivitamins mid-day after lunch, and gentle magnesium before sleep. If you juggle four or more strips, ask our counter team to print a clean one-page fridge chart.',
    ],
  },
  {
    id: 'guide-home-bp',
    title: 'Getting an accurate home blood pressure reading every time',
    category: 'Home monitoring',
    readTime: '4 min read',
    author: 'Priya Menon',
    authorRole: 'Clinical Pharmacist',
    publishedDate: '04 Dec 2026',
    excerpt:
      'Crossing your legs, talking, or rushing upstairs can shift a reading by 10 to 15 mmHg. Here is the quiet five-minute setup we teach.',
    keyTakeaway:
      'Rest seated for 5 minutes with cuff at heart level; take two readings 1 minute apart and track the average.',
    paragraphs: [
      'Clinic readings often run slightly higher simply because getting through traffic adds tension. Calm, consistent readings taken at your own kitchen table usually give your physician a far clearer picture.',
      'Sit in a straight-backed chair with both feet flat on the floor for five full minutes before pressing start. Rest your bare upper arm on the table so the cuff sits level with your heart, and avoid caffeine for 30 minutes beforehand.',
      'Take two readings one minute apart each morning and evening for seven days before a doctor visit, and bring your written card — average patterns matter far more than any single spike.',
    ],
  },
  {
    id: 'guide-omega-d3',
    title: 'Reading supplement labels: elemental dose vs. capsule weight',
    category: 'Evidence guide',
    readTime: '6 min read',
    author: 'Dr. Arvind Kulkarni',
    authorRole: 'Superintendent Pharmacist',
    publishedDate: '24 Nov 2026',
    excerpt:
      'A 1000 mg fish oil softgel does not contain 1000 mg of EPA and DHA. Learn the two lines on the back panel worth checking first.',
    keyTakeaway:
      'Add EPA + DHA directly on Omega-3 labels and pair Vitamin D3 with a fat-containing meal for stronger uptake.',
    paragraphs: [
      'Supplement front labels frequently advertise total capsule oil weight in large type rather than the active nutrients inside. Two bottles marked "1000 mg Fish Oil" can differ threefold in actual EPA and DHA.',
      'Flip the jar and check the Supplement Facts table: add EPA and DHA together to understand real value per rupee. For Vitamin D3, oil-based softgels taken after a meal typically outperform dry tablets swallowed with plain water.',
      'If you are unsure whether a bottle duplicates something already in your multivitamin, bring a clear photo to our counter or attach it with your next order note.',
    ],
  },
];
