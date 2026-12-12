export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface ArticleTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleFAQ {
  question: string;
  answer: string;
}

export interface AutomotiveArticle {
  title: string;
  slug: string;
  category: string;
  categorySlug: string;
  introduction: string;
  mainContent: ArticleSection[];
  images: { src: string; alt: string }[];
  examples: string[];
  tables: ArticleTable[];
  faqs: ArticleFAQ[];
  relatedArticleSlugs: string[];
  relatedToolSlugs: string[];
  seoTitle: string;
  metaDescription: string;
  author: string;
  publishedDate: string | null;
  updatedDate: string;
  status: 'draft' | 'published';
}

/**
 * INITIAL ARTICLES — ONLY FOUR DRAFT-READY ENTRIES
 * Draft entries are automatically excluded from sitemap.xml and marked noindex
 * until founder content is finalized and status is switched to 'published'.
 */
export const ARTICLES: AutomotiveArticle[] = [
  {
    title: 'How to Calculate Car Mileage and Fuel Efficiency',
    slug: 'how-to-calculate-car-mileage-and-fuel-efficiency',
    category: 'Mileage Calculators',
    categorySlug: 'mileage-calculators',
    introduction:
      'Draft-ready guide slot reserved for Raj Singh Sengar. Planned coverage: full-tank-to-full-tank measurement, km/L vs L/100km vs MPG conversions, and accurate odometer logging.',
    mainContent: [],
    images: [],
    examples: [],
    tables: [],
    faqs: [],
    relatedArticleSlugs: [
      'how-to-calculate-bike-mileage-step-by-step',
      'how-to-calculate-car-and-bike-fuel-expenses',
    ],
    relatedToolSlugs: ['car-mileage-calculator', 'fuel-consumption-calculator'],
    seoTitle: 'How to Calculate Car Mileage and Fuel Efficiency | RajAutoBox.online',
    metaDescription:
      'Step-by-step guide to measuring accurate car mileage in km/L, MPG, and L/100km using real odometer and fuel fill data.',
    author: 'Raj Singh Sengar',
    publishedDate: null,
    updatedDate: '2026-12-12',
    status: 'draft',
  },
  {
    title: 'How to Calculate Bike Mileage Step by Step',
    slug: 'how-to-calculate-bike-mileage-step-by-step',
    category: 'Bike Calculators',
    categorySlug: 'bike-calculators',
    introduction:
      'Draft-ready guide slot reserved for Raj Singh Sengar. Planned coverage: measuring motorcycle and scooter mileage using reserve-to-reserve and full-tank methods.',
    mainContent: [],
    images: [],
    examples: [],
    tables: [],
    faqs: [],
    relatedArticleSlugs: [
      'how-to-calculate-car-mileage-and-fuel-efficiency',
      'how-to-calculate-car-and-bike-fuel-expenses',
    ],
    relatedToolSlugs: ['bike-mileage-calculator', 'fuel-cost-calculator'],
    seoTitle: 'How to Calculate Bike Mileage Step by Step | RajAutoBox.online',
    metaDescription:
      'Practical guide for motorcycle and scooter owners to calculate accurate real-world mileage and daily commute fuel costs.',
    author: 'Raj Singh Sengar',
    publishedDate: null,
    updatedDate: '2026-12-12',
    status: 'draft',
  },
  {
    title: 'How to Calculate the Total Cost of Vehicle Ownership',
    slug: 'how-to-calculate-total-cost-of-vehicle-ownership',
    category: 'Vehicle Ownership Cost',
    categorySlug: 'vehicle-ownership-cost',
    introduction:
      'Draft-ready guide slot reserved for Raj Singh Sengar. Planned coverage: combining purchase price, financing interest, fuel, maintenance, insurance, and depreciation.',
    mainContent: [],
    images: [],
    examples: [],
    tables: [],
    faqs: [],
    relatedArticleSlugs: [
      'how-to-calculate-car-and-bike-fuel-expenses',
      'how-to-calculate-car-mileage-and-fuel-efficiency',
    ],
    relatedToolSlugs: [
      'car-ownership-cost-calculator',
      'bike-ownership-cost-calculator',
      'vehicle-depreciation-calculator',
    ],
    seoTitle: 'How to Calculate the Total Cost of Vehicle Ownership | RajAutoBox.online',
    metaDescription:
      'Understand every component of car and bike ownership cost including fuel, servicing, insurance, loan interest, and depreciation.',
    author: 'Raj Singh Sengar',
    publishedDate: null,
    updatedDate: '2026-12-12',
    status: 'draft',
  },
  {
    title: 'How to Calculate Car and Bike Fuel Expenses',
    slug: 'how-to-calculate-car-and-bike-fuel-expenses',
    category: 'Fuel Cost Calculators',
    categorySlug: 'fuel-cost-calculators',
    introduction:
      'Draft-ready guide slot reserved for Raj Singh Sengar. Planned coverage: budgeting daily commutes, weekend highway trips, and per-kilometre fuel spend for cars and bikes.',
    mainContent: [],
    images: [],
    examples: [],
    tables: [],
    faqs: [],
    relatedArticleSlugs: [
      'how-to-calculate-car-mileage-and-fuel-efficiency',
      'how-to-calculate-total-cost-of-vehicle-ownership',
    ],
    relatedToolSlugs: [
      'fuel-cost-calculator',
      'trip-fuel-cost-calculator',
      'vehicle-running-cost-calculator',
    ],
    seoTitle: 'How to Calculate Car and Bike Fuel Expenses | RajAutoBox.online',
    metaDescription:
      'Learn how to budget daily, monthly, and road-trip fuel expenses accurately for both cars and motorcycles.',
    author: 'Raj Singh Sengar',
    publishedDate: null,
    updatedDate: '2026-12-12',
    status: 'draft',
  },
];

export function getPublishedArticles(): AutomotiveArticle[] {
  return ARTICLES.filter((a) => a.status === 'published');
}

export function getArticleBySlug(slug: string): AutomotiveArticle | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
