export type CategoryIconName =
  | 'car'
  | 'bike'
  | 'gauge'
  | 'fuel'
  | 'wallet'
  | 'wrench'
  | 'landmark'
  | 'shield'
  | 'scale'
  | 'map'
  | 'disc'
  | 'trending-down'
  | 'zap'
  | 'activity'
  | 'truck';

export interface AutomotiveCategory {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: CategoryIconName;
  vehicleTypes: ('Car' | 'Bike' | 'EV' | 'Fleet')[];
  published: boolean;
  lastmod: string;
  seoTitle: string;
  metaDescription: string;
}

export const CATEGORIES: AutomotiveCategory[] = [
  {
    slug: 'car-calculators',
    title: 'Car Calculators',
    shortTitle: 'Car Tools',
    description: 'Mileage, ownership cost, EMI financing, maintenance, and comparison calculators tailored for car owners and buyers.',
    icon: 'car',
    vehicleTypes: ['Car'],
    published: true,
    lastmod: '2026-12-12',
    seoTitle: 'Car Calculators — Mileage, Loan EMI & Ownership Tools | RajAutoBox.online',
    metaDescription: 'Free online car calculators to measure mileage, fuel expenses, car loan EMI, maintenance, depreciation, and total car ownership costs.',
  },
  {
    slug: 'bike-calculators',
    title: 'Bike Calculators',
    shortTitle: 'Bike Tools',
    description: 'Practical calculators for motorcycle and scooter riders covering mileage, loan EMI, fuel bills, and annual ownership.',
    icon: 'bike',
    vehicleTypes: ['Bike'],
    published: true,
    lastmod: '2026-12-12',
    seoTitle: 'Bike Calculators — Mileage, Loan & Ownership Cost Tools | RajAutoBox.online',
    metaDescription: 'Calculate two-wheeler mileage, bike loan EMI, fuel spending, and annual motorcycle ownership costs with precision tools on RajAutoBox.online.',
  },
  {
    slug: 'mileage-calculators',
    title: 'Mileage Calculators',
    shortTitle: 'Mileage',
    description: 'Measure real-world fuel efficiency in km/L, MPG, and L/100km using trip distance or odometer readings.',
    icon: 'gauge',
    vehicleTypes: ['Car', 'Bike', 'Fleet'],
    published: true,
    lastmod: '2026-12-12',
    seoTitle: 'Mileage Calculators — Car & Bike Fuel Efficiency Tools | RajAutoBox.online',
    metaDescription: 'Check real-world car and bike mileage in km/L, MPG, and L/100km from actual fuel consumed and distance covered.',
  },
  {
    slug: 'fuel-cost-calculators',
    title: 'Fuel Cost Calculators',
    shortTitle: 'Fuel Cost',
    description: 'Compute trip fuel budgets, monthly petrol or diesel expenses, and per-kilometre fuel costs instantly.',
    icon: 'fuel',
    vehicleTypes: ['Car', 'Bike', 'Fleet'],
    published: true,
    lastmod: '2026-12-12',
    seoTitle: 'Fuel Cost Calculators — Petrol, Diesel & Trip Fuel Tools | RajAutoBox.online',
    metaDescription: 'Calculate exact fuel expenses, consumption rates, and road-trip fuel costs using your vehicle mileage and local fuel prices.',
  },
  {
    slug: 'vehicle-ownership-cost',
    title: 'Vehicle Ownership Cost',
    shortTitle: 'Ownership Cost',
    description: 'Combine purchase price, fuel, servicing, insurance, and resale value to uncover true long-term ownership cost.',
    icon: 'wallet',
    vehicleTypes: ['Car', 'Bike', 'EV'],
    published: true,
    lastmod: '2026-12-12',
    seoTitle: 'Vehicle Ownership Cost Calculators — Total Car & Bike TCO | RajAutoBox.online',
    metaDescription: 'Estimate multi-year total cost of ownership for cars and bikes including purchase price, fuel, maintenance, insurance, and resale value.',
  },
  {
    slug: 'maintenance-calculators',
    title: 'Maintenance Calculators',
    shortTitle: 'Maintenance',
    description: 'Track periodic servicing, consumables, tyres, repairs, and per-kilometre upkeep expenses across your vehicle.',
    icon: 'wrench',
    vehicleTypes: ['Car', 'Bike', 'Fleet'],
    published: true,
    lastmod: '2026-12-12',
    seoTitle: 'Vehicle Maintenance Cost Calculators — Service & Repair Budgets | RajAutoBox.online',
    metaDescription: 'Plan and calculate annual and per-kilometre vehicle service, oil change, brake, tyre, and repair expenses.',
  },
  {
    slug: 'vehicle-loan-calculators',
    title: 'Vehicle Loan Calculators',
    shortTitle: 'Loan & EMI',
    description: 'Plan car loans, two-wheeler EMIs, down payments, interest outlays, and year-by-year repayment schedules.',
    icon: 'landmark',
    vehicleTypes: ['Car', 'Bike', 'EV'],
    published: true,
    lastmod: '2026-12-12',
    seoTitle: 'Vehicle Loan & EMI Calculators — Car, Bike & Down Payment | RajAutoBox.online',
    metaDescription: 'Calculate monthly car and bike loan EMIs, total interest payable, amortization schedules, and upfront down payment budgets.',
  },
  {
    slug: 'insurance-and-expense-estimates',
    title: 'Insurance and Expense Estimates',
    shortTitle: 'Insurance & Expenses',
    description: 'Model motor insurance premium breakdowns, NCB savings, taxes, and everyday vehicle running expenses.',
    icon: 'shield',
    vehicleTypes: ['Car', 'Bike', 'EV', 'Fleet'],
    published: true,
    lastmod: '2026-12-12',
    seoTitle: 'Vehicle Insurance & Running Expense Estimators | RajAutoBox.online',
    metaDescription: 'Estimate motor insurance premiums using your IDV, NCB, and add-ons, and track total monthly and per-km running expenses.',
  },
  {
    slug: 'vehicle-comparison-tools',
    title: 'Vehicle Comparison Tools',
    shortTitle: 'Comparisons',
    description: 'Compare two vehicles side-by-side on purchase price, fuel efficiency, running costs, and tyre geometry.',
    icon: 'scale',
    vehicleTypes: ['Car', 'Bike', 'EV'],
    published: true,
    lastmod: '2026-12-12',
    seoTitle: 'Vehicle Comparison Calculators — Side-by-Side Cost & Tyre Tools | RajAutoBox.online',
    metaDescription: 'Compare two cars or bikes objectively across purchase price, fuel expense, maintenance, break-even years, and tyre sizes.',
  },
  {
    slug: 'trip-and-travel-calculators',
    title: 'Trip and Travel Calculators',
    shortTitle: 'Trip & Travel',
    description: 'Plan road trips with one-way or round-trip fuel budgets, EV charging estimates, tolls, and per-passenger splits.',
    icon: 'map',
    vehicleTypes: ['Car', 'Bike', 'EV', 'Fleet'],
    published: true,
    lastmod: '2026-12-12',
    seoTitle: 'Trip & Road Travel Fuel Calculators | RajAutoBox.online',
    metaDescription: 'Plan highway and city road-trip costs including fuel needed, EV charging cost, tolls, parking, and passenger cost splitting.',
  },
  {
    slug: 'tyre-and-wheel-tools',
    title: 'Tyre and Wheel Tools',
    shortTitle: 'Tyre & Wheel',
    description: 'Calculate tyre sidewall height, overall diameter, rolling circumference, ground clearance change, and speedometer variance.',
    icon: 'disc',
    vehicleTypes: ['Car', 'Bike'],
    published: true,
    lastmod: '2026-12-12',
    seoTitle: 'Tyre Size & Wheel Comparison Calculators | RajAutoBox.online',
    metaDescription: 'Compare OEM and aftermarket tyre dimensions for sidewall height, overall diameter difference, revolutions per km, and speedometer error.',
  },
  {
    slug: 'vehicle-depreciation',
    title: 'Vehicle Depreciation',
    shortTitle: 'Depreciation',
    description: 'Project annual value drop using declining-balance or straight-line methods and estimate realistic resale ranges.',
    icon: 'trending-down',
    vehicleTypes: ['Car', 'Bike', 'EV'],
    published: true,
    lastmod: '2026-12-12',
    seoTitle: 'Vehicle Depreciation & Resale Value Calculators | RajAutoBox.online',
    metaDescription: 'Calculate car and bike depreciation schedules and estimate realistic used-vehicle resale ranges based on age, mileage, and condition.',
  },
  {
    slug: 'electric-vehicle-tools',
    title: 'Electric Vehicle Tools',
    shortTitle: 'EV Tools',
    description: 'Estimate home and public EV charging costs, kWh energy usage, cost per km, and savings against petrol vehicles.',
    icon: 'zap',
    vehicleTypes: ['EV'],
    published: true,
    lastmod: '2026-12-12',
    seoTitle: 'Electric Vehicle (EV) Charging Cost Calculators | RajAutoBox.online',
    metaDescription: 'Calculate EV battery charging cost, energy consumption per km, and direct cost comparisons with petrol or diesel vehicles.',
  },
  {
    slug: 'vehicle-performance-utilities',
    title: 'Vehicle Performance Utilities',
    shortTitle: 'Performance',
    description: 'Precision engineering utilities for tyre gearing geometry, fuel consumption efficiency metrics, and vehicle comparisons.',
    icon: 'activity',
    vehicleTypes: ['Car', 'Bike'],
    published: true,
    lastmod: '2026-12-12',
    seoTitle: 'Vehicle Performance & Engineering Utilities | RajAutoBox.online',
    metaDescription: 'Analyze rolling circumference, speedometer accuracy, L/100km fuel consumption, and side-by-side efficiency metrics.',
  },
  {
    slug: 'transport-and-fleet-tools',
    title: 'Transport and Fleet Tools',
    shortTitle: 'Fleet Tools',
    description: 'Per-kilometre running cost, route fuel budgeting, and maintenance planning tools for drivers and fleet operators.',
    icon: 'truck',
    vehicleTypes: ['Fleet', 'Car'],
    published: true,
    lastmod: '2026-12-12',
    seoTitle: 'Transport & Fleet Cost Calculators | RajAutoBox.online',
    metaDescription: 'Calculate per-km operating expenses, route fuel costs, and scheduled maintenance budgets for commercial vehicles and fleets.',
  },
];

export function getCategoryBySlug(slug: string): AutomotiveCategory | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
