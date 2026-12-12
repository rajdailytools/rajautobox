import type { CategoryIconName } from './categories';

export interface ToolInputExplanation {
  field: string;
  meaning: string;
}

export interface ToolFAQ {
  question: string;
  answer: string;
}

export interface ToolExample {
  scenario: string;
  inputs: string[];
  calculationSteps: string[];
  resultSummary: string;
}

export interface AutomotiveTool {
  slug: string;
  name: string;
  shortDescription: string;
  primaryCategorySlug: string;
  categoryLabel: string;
  categorySlugs: string[];
  vehicleTypes: ('Car' | 'Bike' | 'EV' | 'Fleet')[];
  keywords: string[];
  icon: CategoryIconName;
  featured: boolean;
  popular: boolean;
  recentlyAdded: boolean;
  published: boolean;
  lastmod: string;
  seoTitle: string;
  metaDescription: string;
  howToUse: string;
  steps: string[];
  inputExplanations: ToolInputExplanation[];
  formula: string;
  formulaExplanation: string;
  example: ToolExample;
  understandingResult: string;
  features: string[];
  commonMistakes: string[];
  tips: string[];
  faqs: ToolFAQ[];
  relatedToolSlugs: string[];
  relatedArticleSlugs: string[];
}

export const TOOLS_PART_1: AutomotiveTool[] = [
  {
    slug: 'car-mileage-calculator',
    name: 'Car Mileage Calculator',
    shortDescription: 'Calculate real-world car mileage in km/L, MPG, and L/100km using trip distance or odometer readings.',
    primaryCategorySlug: 'mileage-calculators',
    categoryLabel: 'Mileage',
    categorySlugs: ['car-calculators', 'mileage-calculators', 'fuel-cost-calculators'],
    vehicleTypes: ['Car'],
    keywords: ['car mileage', 'fuel economy', 'kmpl', 'mpg', 'l/100km', 'odometer mileage', 'average'],
    icon: 'car',
    featured: true,
    popular: true,
    recentlyAdded: false,
    published: true,
    lastmod: '2026-12-12',
    seoTitle: 'Car Mileage Calculator (km/L, MPG & L/100km) | RajAutoBox.online',
    metaDescription: 'Measure your car real-world fuel efficiency in km/L, MPG, and L/100km from trip distance or odometer readings with optional cost per km.',
    howToUse: 'Enter either the total trip distance or your starting and ending odometer readings along with the exact quantity of fuel consumed. Add your local fuel price if you also want the running fuel cost per kilometre.',
    steps: [
      'Choose Trip Distance mode or Odometer Reading mode.',
      'Select your distance unit (km or miles) and fuel unit (litres or US gallons).',
      'Enter the distance driven and fuel added to refill the tank.',
      'Optionally enter the fuel price per unit to see your cost per km or mile.',
      'Review instant km/L, MPG, and L/100km readings and copy the summary if needed.',
    ],
    inputExplanations: [
      { field: 'Distance / Odometer', meaning: 'Total distance travelled between two tank fills, or start and end odometer readings.' },
      { field: 'Fuel Consumed', meaning: 'Exact litres or gallons filled at the pump to return the tank to the same full level.' },
      { field: 'Fuel Price (Optional)', meaning: 'Your current petrol, diesel, or CNG price per litre or gallon to compute cost per km.' },
    ],
    formula: 'Mileage (km/L) = Distance Travelled (km) ÷ Fuel Consumed (L)',
    formulaExplanation: 'Dividing total distance covered by total fuel used yields fuel economy. Fuel consumption per 100 km is the inverse scaled by 100: (Fuel ÷ Distance) × 100.',
    example: {
      scenario: 'A sedan travels 420 km between full-tank refills and takes 28 litres of petrol priced at ₹102/L.',
      inputs: ['Distance: 420 km', 'Fuel Consumed: 28 L', 'Fuel Price: ₹102 / L'],
      calculationSteps: [
        'Mileage = 420 ÷ 28 = 15.00 km/L',
        'Fuel Consumption = (28 ÷ 420) × 100 = 6.67 L/100km',
        'Fuel Cost per km = (28 × 102) ÷ 420 = ₹6.80 / km',
      ],
      resultSummary: '15.00 km/L (35.28 US MPG) at ₹6.80 per km.',
    },
    understandingResult: 'Higher km/L and MPG values mean better efficiency, while lower L/100km means less fuel burned per 100 km. Track mileage across 3–4 full tanks to average out city traffic and highway driving.',
    features: [
      'Supports both Trip Distance and Start/End Odometer modes',
      'Instant conversion across km/L, US MPG, UK MPG, and L/100km',
      'Optional per-km and per-100km fuel expense calculation',
      'One-click copy summary and reset controls',
    ],
    commonMistakes: [
      'Estimating fuel from the dashboard gauge instead of using a full-tank-to-full-tank refill receipt.',
      'Mixing miles with litres without updating the unit toggles.',
      'Measuring over a very short distance (under 50 km), which exaggerates pump shut-off differences.',
    ],
    tips: [
      'Always stop refuelling at the first auto-cutoff click for consistent tank-to-tank readings.',
      'Check tyre pressure before a highway test—underinflated tyres reduce mileage noticeably.',
      'Log separate city and highway tests to understand how traffic affects your car.',
    ],
    faqs: [
      {
        question: 'What is the most accurate way to measure car mileage?',
        answer: 'Fill the tank to auto-cutoff, reset the trip meter (or note the odometer), drive 200–400 km, refill to auto-cutoff again, and enter the driven distance and exact litres filled.',
      },
      {
        question: 'Why is my real-world mileage lower than ARAI or WLTP claims?',
        answer: 'Official lab figures are recorded under controlled speeds with no traffic, AC load, or hills. Real-world mileage depends on stop-and-go traffic, driving style, tyre pressure, and cabin AC usage.',
      },
    ],
    relatedToolSlugs: ['bike-mileage-calculator', 'fuel-consumption-calculator', 'trip-fuel-cost-calculator'],
    relatedArticleSlugs: ['how-to-calculate-car-mileage-and-fuel-efficiency', 'how-to-calculate-car-and-bike-fuel-expenses'],
  },
  {
    slug: 'bike-mileage-calculator',
    name: 'Bike Mileage Calculator',
    shortDescription: 'Measure motorcycle and scooter fuel efficiency in km/L with daily commute fuel expense estimates.',
    primaryCategorySlug: 'bike-calculators',
    categoryLabel: 'Bike Tools',
    categorySlugs: ['bike-calculators', 'mileage-calculators', 'fuel-cost-calculators'],
    vehicleTypes: ['Bike'],
    keywords: ['bike mileage', 'motorcycle mileage', 'scooter average', 'two wheeler fuel economy', 'kmpl'],
    icon: 'bike',
    featured: true,
    popular: true,
    recentlyAdded: false,
    published: true,
    lastmod: '2026-12-12',
    seoTitle: 'Bike Mileage Calculator — Motorcycle & Scooter Average | RajAutoBox.online',
    metaDescription: 'Calculate exact motorcycle and scooter mileage in km/L, MPG, and L/100km along with daily and monthly commute fuel budgets.',
    howToUse: 'Enter the distance ridden between refills (or your start and end odometer readings) and the exact litres of petrol filled. Optionally enter fuel price and your daily commute distance to project monthly fuel spending.',
    steps: [
      'Select Trip Distance or Odometer Reading input mode.',
      'Enter the kilometres (or miles) ridden and exact litres of fuel used.',
      'Add fuel price per litre and daily riding distance to see monthly fuel costs.',
      'Click Calculate or view live updated metrics immediately.',
    ],
    inputExplanations: [
      { field: 'Distance Ridden', meaning: 'Total distance travelled on the measured quantity of fuel.' },
      { field: 'Fuel Filled', meaning: 'Exact litres filled from the petrol station meter.' },
      { field: 'Daily Commute (Optional)', meaning: 'Average daily round-trip distance to estimate 30-day fuel spend.' },
    ],
    formula: 'Bike Mileage (km/L) = Distance Ridden (km) ÷ Fuel Used (L)',
    formulaExplanation: 'Your two-wheeler fuel efficiency equals distance covered divided by litres consumed. Cost per km is Fuel Price divided by Mileage.',
    example: {
      scenario: 'A 150cc motorcycle covers 245 km using 5 litres of petrol at ₹102/L, with a 30 km daily commute.',
      inputs: ['Distance: 245 km', 'Fuel Used: 5 L', 'Fuel Price: ₹102/L', 'Daily Commute: 30 km'],
      calculationSteps: [
        'Bike Mileage = 245 ÷ 5 = 49.00 km/L',
        'Cost per km = ₹102 ÷ 49 = ₹2.08 / km',
        'Estimated 30-day Fuel Spend = (30 × 30 ÷ 49) × ₹102 = ₹1,873.47',
      ],
      resultSummary: '49.00 km/L with ₹2.08/km running fuel cost.',
    },
    understandingResult: 'Commuter motorcycles typically focus on higher km/L and lower per-km fuel bills. Compare your calculated mileage before and after chain lubrication, air filter cleaning, or tyre pressure checks.',
    features: [
      'Tailored for motorcycles, commuter bikes, and scooters',
      'Supports trip meter or start/end odometer input',
      'Projects 30-day commute fuel requirement and cost',
      'Displays km/L, US MPG, and L/100km simultaneously',
    ],
    commonMistakes: [
      'Relying on reserve switch estimates instead of full-tank refills on a level main stand.',
      'Filling the tank on the side stand on one fill and the center stand on the next.',
    ],
    tips: [
      'Always park your bike on the center stand when measuring tank-full fuel levels.',
      'Keep drive chain tension and lubrication within manufacturer intervals to avoid drag losses.',
    ],
    faqs: [
      {
        question: 'Can I use this calculator for scooters as well as geared bikes?',
        answer: 'Yes. The mileage formula works identically for geared motorcycles, automatic scooters, and touring bikes.',
      },
      {
        question: 'How often should I check my bike mileage?',
        answer: 'Checking every few refills helps spot early signs of clogged air filters, low tyre pressure, or dragging brakes.',
      },
    ],
    relatedToolSlugs: ['car-mileage-calculator', 'bike-ownership-cost-calculator', 'fuel-cost-calculator'],
    relatedArticleSlugs: ['how-to-calculate-bike-mileage-step-by-step', 'how-to-calculate-car-and-bike-fuel-expenses'],
  },
  {
    slug: 'fuel-cost-calculator',
    name: 'Fuel Cost Calculator',
    shortDescription: 'Calculate exact fuel expenses from litres or gallons and fuel price, with monthly and yearly projections.',
    primaryCategorySlug: 'fuel-cost-calculators',
    categoryLabel: 'Fuel Cost',
    categorySlugs: ['fuel-cost-calculators', 'car-calculators', 'bike-calculators', 'trip-and-travel-calculators', 'transport-and-fleet-tools'],
    vehicleTypes: ['Car', 'Bike', 'Fleet'],
    keywords: ['fuel cost', 'petrol expense', 'diesel cost', 'fuel bill', 'monthly fuel budget'],
    icon: 'fuel',
    featured: true,
    popular: true,
    recentlyAdded: false,
    published: true,
    lastmod: '2026-12-12',
    seoTitle: 'Fuel Cost Calculator — Petrol, Diesel & Monthly Fuel Budget | RajAutoBox.online',
    metaDescription: 'Compute exact petrol, diesel, or CNG bills from fuel quantity and price per litre or gallon, plus monthly and annual expense projections.',
    howToUse: 'Enter the quantity of fuel purchased (or calculate quantity from distance and mileage) and your local price per litre or gallon. Choose your currency and optionally split the fuel bill among passengers.',
    steps: [
      'Select direct Fuel Quantity mode or Distance + Mileage mode.',
      'Choose your currency (₹, $, €, £) and fuel volume unit (Litres or US Gallons).',
      'Enter the fuel quantity (or distance and mileage) and fuel price per unit.',
      'Optionally enter refill frequency per month and number of passengers sharing the cost.',
    ],
    inputExplanations: [
      { field: 'Fuel Quantity', meaning: 'Total litres or gallons of petrol, diesel, or gas filled.' },
      { field: 'Fuel Price per Unit', meaning: 'Current pump price per litre or gallon entered by you.' },
      { field: 'Refills per Month', meaning: 'How many similar refills you make in a typical month for budget forecasting.' },
    ],
    formula: 'Total Fuel Cost = Fuel Quantity × Fuel Price per Unit',
    formulaExplanation: 'When entering distance and mileage, Fuel Quantity is first calculated as Distance ÷ Mileage, then multiplied by the user-entered fuel price.',
    example: {
      scenario: 'Filling 35 litres of petrol at ₹103.50/L twice per month.',
      inputs: ['Fuel Quantity: 35 L', 'Fuel Price: ₹103.50 / L', 'Refills/Month: 2'],
      calculationSteps: [
        'Single Refill Cost = 35 × ₹103.50 = ₹3,622.50',
        'Monthly Fuel Budget = ₹3,622.50 × 2 = ₹7,245.00',
        'Annual Fuel Projection = ₹7,245.00 × 12 = ₹86,940.00',
      ],
      resultSummary: '₹3,622.50 per fill, ₹7,245.00 monthly, ₹86,940.00 annually.',
    },
    understandingResult: 'Seeing the annualized total alongside a single tank refill helps vehicle owners and fleet drivers plan realistic monthly fuel allowances.',
    features: [
      'Dual input: direct fuel quantity OR distance & mileage',
      'Multi-currency support (₹, $, €, £)',
      'Automatic monthly and annual fuel cost projections',
      'Built-in passenger cost splitter for carpools and group rides',
    ],
    commonMistakes: [
      'Using an outdated pump price instead of checking your latest receipt.',
      'Forgetting to count highway or weekend trips in monthly refill frequency.',
    ],
    tips: [
      'Compare petrol vs diesel bills by testing both fuel prices and realistic mileages.',
      'Keep a small 5–10% buffer in your monthly fuel budget for price fluctuations.',
    ],
    faqs: [
      {
        question: 'Does this tool fetch live petrol or diesel prices?',
        answer: 'No. Because fuel taxes and pump rates vary daily across cities and stations, you enter your exact local fuel price for transparent, accurate results.',
      },
      {
        question: 'Can fleet operators use this for diesel budgeting?',
        answer: 'Yes. Enter total litres consumed per trip or week and your bulk or retail diesel rate to see exact monthly and annual outlays.',
      },
    ],
    relatedToolSlugs: ['trip-fuel-cost-calculator', 'fuel-consumption-calculator', 'vehicle-running-cost-calculator'],
    relatedArticleSlugs: ['how-to-calculate-car-and-bike-fuel-expenses'],
  },
  {
    slug: 'fuel-consumption-calculator',
    name: 'Fuel Consumption Calculator',
    shortDescription: 'Convert and calculate vehicle fuel consumption across L/100km, km/L, US MPG, and UK MPG.',
    primaryCategorySlug: 'mileage-calculators',
    categoryLabel: 'Fuel Efficiency',
    categorySlugs: ['mileage-calculators', 'fuel-cost-calculators', 'vehicle-performance-utilities'],
    vehicleTypes: ['Car', 'Bike', 'Fleet'],
    keywords: ['fuel consumption', 'l/100km', 'km/l converter', 'mpg to kmpl', 'fuel burn rate'],
    icon: 'gauge',
    featured: false,
    popular: true,
    recentlyAdded: false,
    published: true,
    lastmod: '2026-12-12',
    seoTitle: 'Fuel Consumption Calculator (L/100km, km/L & MPG) | RajAutoBox.online',
    metaDescription: 'Calculate exact vehicle fuel consumption in L/100km and convert instantly between km/L, US MPG, and UK Imperial MPG.',
    howToUse: 'Enter the distance driven and fuel consumed—or directly enter a known efficiency figure to convert between L/100km, km/L, US MPG, and UK MPG.',
    steps: [
      'Choose Measure from Trip Data or Direct Unit Conversion mode.',
      'Enter distance and fuel consumed with clearly labeled units.',
      'Read your L/100km rate alongside km/L, US MPG, UK MPG, and fuel required for 100 km and 1,000 km.',
    ],
    inputExplanations: [
      { field: 'Distance', meaning: 'Kilometres or miles driven during the measurement window.' },
      { field: 'Fuel Used', meaning: 'Litres or US/UK gallons burned over that distance.' },
      { field: 'L/100km', meaning: 'Litres of fuel needed to drive 100 kilometres (lower is more efficient).' },
    ],
    formula: 'Consumption (L/100km) = (Fuel Consumed in L ÷ Distance in km) × 100',
    formulaExplanation: 'L/100km measures fuel burned per fixed 100 km distance, making fuel savings linearly comparable between vehicles.',
    example: {
      scenario: 'An SUV consumes 45 litres over 500 km.',
      inputs: ['Distance: 500 km', 'Fuel Used: 45 L'],
      calculationSteps: [
        'L/100km = (45 ÷ 500) × 100 = 9.00 L/100km',
        'km/L = 500 ÷ 45 = 11.11 km/L',
        'US MPG = 235.214583 ÷ 9.00 = 26.13 MPG',
      ],
      resultSummary: '9.00 L/100km (11.11 km/L / 26.13 US MPG).',
    },
    understandingResult: 'Unlike km/L or MPG, L/100km scales directly with fuel spent. Improving from 12 to 10 L/100km saves 2 litres every 100 km—much more than improving from 6 to 5 L/100km.',
    features: [
      'Calculates L/100km, km/L, US MPG, and UK Imperial MPG',
      'Shows fuel needed for 100 km, 500 km, and 1,000 km benchmarks',
      'Direct unit converter for international car reviews and specs',
    ],
    commonMistakes: [
      'Confusing US gallons (3.785 L) with UK Imperial gallons (4.546 L).',
      'Assuming higher L/100km is better—lower L/100km means better economy.',
    ],
    tips: [
      'Use L/100km when comparing total fuel savings across two candidate cars.',
    ],
    faqs: [
      {
        question: 'Why do European manufacturers use L/100km instead of km/L?',
        answer: 'L/100km directly measures fuel consumed per unit distance, making it easier to see real fuel savings without the non-linear distortion of MPG or km/L.',
      },
    ],
    relatedToolSlugs: ['car-mileage-calculator', 'fuel-cost-calculator', 'trip-fuel-cost-calculator'],
    relatedArticleSlugs: ['how-to-calculate-car-mileage-and-fuel-efficiency'],
  },
  {
    slug: 'trip-fuel-cost-calculator',
    name: 'Trip Fuel Cost Calculator',
    shortDescription: 'Plan road-trip fuel volume, total fuel cost, tolls, and per-person split for one-way or round trips.',
    primaryCategorySlug: 'trip-and-travel-calculators',
    categoryLabel: 'Trip & Travel',
    categorySlugs: ['trip-and-travel-calculators', 'fuel-cost-calculators', 'transport-and-fleet-tools'],
    vehicleTypes: ['Car', 'Bike', 'Fleet'],
    keywords: ['trip fuel cost', 'road trip calculator', 'highway fuel estimator', 'split gas cost'],
    icon: 'map',
    featured: true,
    popular: true,
    recentlyAdded: false,
    published: true,
    lastmod: '2026-12-12',
    seoTitle: 'Trip Fuel Cost Calculator — Road Trip Fuel & Toll Splitter | RajAutoBox.online',
    metaDescription: 'Estimate fuel required, total fuel bill, toll charges, and cost per traveler for one-way or round-trip car and bike journeys.',
    howToUse: 'Enter your one-way trip distance, toggle round-trip if returning, input your vehicle mileage and local fuel price, and optionally add tolls/parking and number of passengers.',
    steps: [
      'Enter one-way trip distance and select One-Way or Round Trip.',
      'Input your realistic highway or mixed mileage and fuel price.',
      'Add optional toll/parking expenses and number of travelers.',
      'Review fuel needed, total trip cost, cost per person, and cost per km.',
    ],
    inputExplanations: [
      { field: 'Trip Distance', meaning: 'One-way distance from start to destination (automatically doubled for round trips).' },
      { field: 'Vehicle Mileage', meaning: 'Expected real-world fuel efficiency for the trip conditions.' },
      { field: 'Tolls & Parking', meaning: 'Optional highway tolls, bridge fees, or parking charges for total trip budgeting.' },
    ],
    formula: 'Trip Fuel Cost = (Total Distance ÷ Mileage) × Fuel Price',
    formulaExplanation: 'Total distance is divided by vehicle mileage to compute litres needed, multiplied by fuel price, and added to tolls/parking for the grand total.',
    example: {
      scenario: 'A 320 km round-trip highway drive (640 km total) in a car averaging 16 km/L with petrol at ₹102/L, ₹600 tolls, split among 4 friends.',
      inputs: ['One-Way: 320 km (Round Trip = 640 km)', 'Mileage: 16 km/L', 'Fuel Price: ₹102/L', 'Tolls: ₹600', 'Travelers: 4'],
      calculationSteps: [
        'Fuel Required = 640 ÷ 16 = 40.00 L',
        'Fuel Cost = 40 × ₹102 = ₹4,080.00',
        'Total Trip Cost = ₹4,080 + ₹600 = ₹4,680.00',
        'Cost per Person = ₹4,680 ÷ 4 = ₹1,170.00',
      ],
      resultSummary: '40 L fuel required · ₹4,680 total · ₹1,170 per traveler.',
    },
    understandingResult: 'Use the fuel required figure to plan refuelling stops along highways where fuel stations may be spaced apart.',
    features: [
      'One-way and round-trip instant toggle',
      'Supports km/L, US MPG, and L/100km mileage inputs',
      'Includes optional tolls, parking, and equal passenger splitting',
    ],
    commonMistakes: [
      'Forgetting to double the distance for return journeys.',
      'Using city mileage for open expressways or highway mileage for steep hill climbs.',
    ],
    tips: [
      'Reduce expected mileage by 10–15% for mountain routes or heavy roof luggage.',
    ],
    faqs: [
      {
        question: 'Should I include local sightseeing distance at my destination?',
        answer: 'Yes. Adding an extra 10–15% buffer distance covers local driving around the destination and detours.',
      },
    ],
    relatedToolSlugs: ['fuel-cost-calculator', 'ev-charging-cost-calculator', 'car-mileage-calculator'],
    relatedArticleSlugs: ['how-to-calculate-car-and-bike-fuel-expenses'],
  },
  {
    slug: 'car-ownership-cost-calculator',
    name: 'Car Ownership Cost Calculator',
    shortDescription: 'Calculate total multi-year car ownership cost including purchase, fuel, maintenance, insurance, and resale value.',
    primaryCategorySlug: 'vehicle-ownership-cost',
    categoryLabel: 'Ownership Cost',
    categorySlugs: ['vehicle-ownership-cost', 'car-calculators', 'maintenance-calculators'],
    vehicleTypes: ['Car'],
    keywords: ['car ownership cost', 'total cost of ownership', 'car tco', 'annual car cost', 'cost per km'],
    icon: 'wallet',
    featured: true,
    popular: true,
    recentlyAdded: false,
    published: true,
    lastmod: '2026-12-12',
    seoTitle: 'Car Ownership Cost Calculator (Total & Per-km TCO) | RajAutoBox.online',
    metaDescription: 'Calculate total and net car ownership costs over 1–15 years combining purchase price, fuel, servicing, insurance, taxes, and resale value.',
    howToUse: 'Enter your car purchase price, planned ownership duration, expected annual driving distance, mileage and fuel price, annual maintenance, insurance, miscellaneous costs, and estimated resale value at the end of ownership.',
    steps: [
      'Enter purchase price, ownership duration (years), and estimated resale value.',
      'Provide annual driving distance, real-world mileage, and fuel price.',
      'Add annual maintenance, insurance, and parking/toll/other recurring costs.',
      'Inspect gross spend, net ownership cost (after resale), monthly cost, and true cost per km.',
    ],
    inputExplanations: [
      { field: 'Purchase Price', meaning: 'Total on-road price paid including registration and taxes.' },
      { field: 'Estimated Resale Value', meaning: 'Expected sale price at the end of ownership to determine net depreciation.' },
      { field: 'Recurring Annual Costs', meaning: 'Yearly averages for servicing, insurance renewal, parking, and tolls.' },
    ],
    formula: 'Net Ownership Cost = (Purchase Price − Resale Value) + Total Fuel + Total Maintenance + Total Insurance + Total Other Costs',
    formulaExplanation: 'True ownership cost accounts for both depreciation (loss in vehicle value) and every rupee or dollar spent operating and insuring the car.',
    example: {
      scenario: 'A ₹12,00,000 car owned for 5 years, driven 12,000 km/year at 15 km/L (₹102/L), ₹15,000/yr maintenance, ₹28,000/yr insurance, ₹12,000/yr other, resold for ₹6,00,000.',
      inputs: ['Purchase: ₹12,00,000', 'Resale: ₹6,00,000', '5 Years · 12,000 km/yr', 'Mileage: 15 km/L · Fuel: ₹102/L'],
      calculationSteps: [
        'Depreciation = ₹12,00,000 − ₹6,00,000 = ₹6,00,000',
        '5-Year Fuel = (60,000 ÷ 15) × ₹102 = ₹4,08,000',
        '5-Year Maintenance + Insurance + Other = (15,000 + 28,000 + 12,000) × 5 = ₹2,75,000',
        'Net 5-Year Cost = ₹12,83,000 (₹21,383/month · ₹21.38/km)',
      ],
      resultSummary: 'Net 5-year cost ₹12,83,000 (₹21.38 per km).',
    },
    understandingResult: 'Depreciation and fuel usually form the largest two slices of car ownership. Comparing net cost per km helps decide whether a higher-mileage car or longer ownership period saves money.',
    features: [
      'Breaks down depreciation, fuel, maintenance, insurance, and other expenses',
      'Calculates both Gross Cash Outflow and Net Cost after resale',
      'Displays annual, monthly, and true per-kilometre ownership cost',
    ],
    commonMistakes: [
      'Looking only at monthly EMI or fuel cost while ignoring depreciation and insurance.',
      'Forgetting tyre replacement and battery renewal costs during 5-year ownership.',
    ],
    tips: [
      'Keeping a well-maintained car for 7–8 years instead of 3–4 years dramatically lowers annual depreciation.',
    ],
    faqs: [
      {
        question: 'Should I include loan interest in other costs?',
        answer: 'If you financed your car, divide total interest paid over the loan by your ownership years and add it to the annual other costs field for a complete picture.',
      },
    ],
    relatedToolSlugs: ['bike-ownership-cost-calculator', 'vehicle-depreciation-calculator', 'car-loan-emi-calculator'],
    relatedArticleSlugs: ['how-to-calculate-total-cost-of-vehicle-ownership'],
  },
  {
    slug: 'bike-ownership-cost-calculator',
    name: 'Bike Ownership Cost Calculator',
    shortDescription: 'Estimate complete motorcycle or scooter ownership expenses across fuel, servicing, insurance, and resale.',
    primaryCategorySlug: 'vehicle-ownership-cost',
    categoryLabel: 'Ownership Cost',
    categorySlugs: ['vehicle-ownership-cost', 'bike-calculators', 'maintenance-calculators'],
    vehicleTypes: ['Bike'],
    keywords: ['bike ownership cost', 'motorcycle tco', 'scooter annual expense', 'two wheeler cost per km'],
    icon: 'bike',
    featured: false,
    popular: false,
    recentlyAdded: true,
    published: true,
    lastmod: '2026-12-12',
    seoTitle: 'Bike Ownership Cost Calculator — Annual & Per-km Motorcycle TCO | RajAutoBox.online',
    metaDescription: 'Calculate total motorcycle or scooter ownership costs over multiple years including purchase price, fuel, servicing, consumables, insurance, and resale.',
    howToUse: 'Enter your bike on-road price, ownership period, annual distance, mileage, fuel price, annual service/tyre upkeep, insurance, and expected resale value.',
    steps: [
      'Enter on-road price, ownership years, and expected resale value.',
      'Add annual kilometres ridden, real-world mileage, and fuel price.',
      'Enter annual service, consumables (tyres, chain, brakes), and insurance.',
      'Review net cost, monthly cost, and exact per-km ownership rate.',
    ],
    inputExplanations: [
      { field: 'On-Road Purchase Price', meaning: 'Total amount paid including RTO registration and initial insurance.' },
      { field: 'Annual Service & Consumables', meaning: 'Routine engine oil, chain set, brake pads, air filter, and tyre budget.' },
      { field: 'Expected Resale Value', meaning: 'Estimated market value when selling or upgrading the bike.' },
    ],
    formula: 'Net Bike Cost = (Purchase Price − Resale Value) + Total Fuel + Total Service + Total Insurance + Total Other',
    formulaExplanation: 'Combines ownership depreciation with cumulative operating expenses over the chosen years, then divides by total km driven for cost per km.',
    example: {
      scenario: 'A ₹1,65,000 bike owned for 5 years, 8,000 km/yr at 45 km/L (₹102/L), ₹6,000/yr service, ₹3,000/yr insurance, resold at ₹80,000.',
      inputs: ['Purchase: ₹1,65,000', 'Resale: ₹80,000', '5 Years · 8,000 km/yr', 'Mileage: 45 km/L'],
      calculationSteps: [
        'Depreciation = ₹1,65,000 − ₹80,000 = ₹85,000',
        '5-Year Fuel = (40,000 ÷ 45) × ₹102 = ₹90,667',
        '5-Year Service & Insurance = (₹6,000 + ₹3,000) × 5 = ₹45,000',
        'Net 5-Year Cost = ₹2,20,667 (₹3,678/month · ₹5.52/km)',
      ],
      resultSummary: 'Net 5-year cost ₹2,20,667 (₹5.52 per km).',
    },
    understandingResult: 'This breakdown reveals how affordable a commuter bike truly is per km compared to public transit, cabs, or upgrading to a higher-cc motorcycle.',
    features: [
      'Itemized two-wheeler cost breakdown with percentage shares',
      'Instant monthly, annual, and per-kilometre metrics',
      'Flexible currency selector for riders worldwide',
    ],
    commonMistakes: [
      'Underestimating tyre and chain-sprocket replacement costs on high-mileage bikes.',
    ],
    tips: [
      'Factor riding gear or helmet upgrades into annual other expenses if you want an all-in rider budget.',
    ],
    faqs: [
      {
        question: 'Does a higher-cc bike cost much more than just extra fuel?',
        answer: 'Yes. Larger bikes typically have higher insurance premiums, pricier synthetic oil and radial tyres, and steeper depreciation—which this calculator surfaces clearly.',
      },
    ],
    relatedToolSlugs: ['bike-mileage-calculator', 'bike-loan-emi-calculator', 'car-ownership-cost-calculator'],
    relatedArticleSlugs: ['how-to-calculate-total-cost-of-vehicle-ownership', 'how-to-calculate-bike-mileage-step-by-step'],
  },
  {
    slug: 'vehicle-maintenance-cost-calculator',
    name: 'Vehicle Maintenance Cost Calculator',
    shortDescription: 'Itemize routine servicing, engine oil, tyres, brakes, battery, and repairs to compute annual and per-km upkeep.',
    primaryCategorySlug: 'maintenance-calculators',
    categoryLabel: 'Maintenance',
    categorySlugs: ['maintenance-calculators', 'car-calculators', 'bike-calculators', 'transport-and-fleet-tools'],
    vehicleTypes: ['Car', 'Bike', 'Fleet'],
    keywords: ['maintenance cost', 'car service budget', 'repair expense', 'cost per km maintenance'],
    icon: 'wrench',
    featured: false,
    popular: true,
    recentlyAdded: false,
    published: true,
    lastmod: '2026-12-12',
    seoTitle: 'Vehicle Maintenance Cost Calculator — Service & Repair Tracker | RajAutoBox.online',
    metaDescription: 'Calculate total, monthly, and per-kilometre car or bike maintenance expenses across routine servicing, oil, tyres, brakes, battery, and repairs.',
    howToUse: 'Enter your actual or budgeted spending across each maintenance category along with the timeframe (months) and distance driven to compute your maintenance cost per km and category distribution.',
    steps: [
      'Set the evaluation period (default 12 months) and distance driven during that period.',
      'Enter amounts spent on routine service, oil & filters, tyres, brakes, battery, repairs, and cleaning.',
      'View total upkeep cost, monthly reserve needed, cost per km, and the highest-cost category.',
    ],
    inputExplanations: [
      { field: 'Routine Service & Oil', meaning: 'Scheduled workshop labour, engine oil, oil/air/cabin filters, and fluids.' },
      { field: 'Tyres, Brakes & Battery', meaning: 'Wear-and-tear replacements and wheel alignment/balancing.' },
      { field: 'Distance Driven', meaning: 'Kilometres covered during the maintenance period for per-km upkeep tracking.' },
    ],
    formula: 'Maintenance Cost per km = Total Maintenance Expenses ÷ Distance Driven',
    formulaExplanation: 'Summing all itemized service and repair categories gives total upkeep; dividing by months yields the monthly sinking fund needed to avoid surprise bills.',
    example: {
      scenario: 'Annual maintenance on a hatchback driven 12,000 km: ₹7,500 service/oil, ₹3,500 brakes, ₹1,500 alignment/washing, ₹2,500 misc repairs.',
      inputs: ['Period: 12 months', 'Distance: 12,000 km', 'Total Itemized Spend: ₹15,000'],
      calculationSteps: [
        'Total Annual Maintenance = ₹7,500 + ₹3,500 + ₹1,500 + ₹2,500 = ₹15,000',
        'Monthly Maintenance Reserve = ₹15,000 ÷ 12 = ₹1,250 / month',
        'Maintenance Cost per km = ₹15,000 ÷ 12,000 = ₹1.25 / km',
      ],
      resultSummary: '₹15,000 total · ₹1,250/month · ₹1.25 per km.',
    },
    understandingResult: 'Setting aside the calculated monthly reserve ensures major periodic expenses like new tyres or brake discs never strain your monthly cash flow.',
    features: [
      '7 granular maintenance categories with live percentage bars',
      'Calculates monthly sinking fund and exact per-km maintenance cost',
      'Identifies your largest maintenance cost driver automatically',
    ],
    commonMistakes: [
      'Ignoring multi-year items like tyres (every 40,000 km) and batteries (every 3–4 years)—amortize their yearly share for accuracy.',
    ],
    tips: [
      'Divide a 4-year tyre set cost by 4 and include that yearly share in your annual tyre budget.',
    ],
    faqs: [
      {
        question: 'Can fleet managers use this for commercial vehicles?',
        answer: 'Yes. Enter annual or quarterly expenses per vehicle and fleet mileage to monitor per-km maintenance health.',
      },
    ],
    relatedToolSlugs: ['car-ownership-cost-calculator', 'vehicle-running-cost-calculator', 'bike-ownership-cost-calculator'],
    relatedArticleSlugs: ['how-to-calculate-total-cost-of-vehicle-ownership'],
  },
  {
    slug: 'vehicle-depreciation-calculator',
    name: 'Vehicle Depreciation Calculator',
    shortDescription: 'Project year-by-year vehicle value drop using declining-balance, straight-line, or custom annual rates.',
    primaryCategorySlug: 'vehicle-depreciation',
    categoryLabel: 'Depreciation',
    categorySlugs: ['vehicle-depreciation', 'car-calculators', 'vehicle-ownership-cost'],
    vehicleTypes: ['Car', 'Bike', 'EV'],
    keywords: ['vehicle depreciation', 'car value drop', 'wdv depreciation', 'straight line depreciation', 'book value'],
    icon: 'trending-down',
    featured: false,
    popular: false,
    recentlyAdded: true,
    published: true,
    lastmod: '2026-12-12',
    seoTitle: 'Vehicle Depreciation Calculator — Year-by-Year Value Schedule | RajAutoBox.online',
    metaDescription: 'Estimate car or bike depreciation over time with Declining Balance (WDV) or Straight-Line methods and a complete year-by-year schedule.',
    howToUse: 'Enter the original vehicle purchase price, number of years, choose either Declining Balance (%) or Straight-Line method, and inspect the year-by-year value estimate table.',
    steps: [
      'Enter the vehicle original purchase price and age/projection period in years.',
      'Select Declining Balance (annual % drop) or Straight-Line (fixed salvage value over useful life).',
      'Review estimated remaining value, total value lost, average annual depreciation, and the annual schedule.',
    ],
    inputExplanations: [
      { field: 'Original Purchase Price', meaning: 'Initial vehicle price paid when new (or purchase price when bought used).' },
      { field: 'Declining Balance Rate (%)', meaning: 'Annual percentage decrease applied to the remaining value each year (commonly 10%–20%).' },
      { field: 'Salvage Value (Straight-Line)', meaning: 'Estimated end-of-life value subtracted before dividing evenly across years.' },
    ],
    formula: 'Declining Balance: Value(t) = P × (1 − r)^t  |  Straight-Line: Annual Drop = (P − Salvage) ÷ Years',
    formulaExplanation: 'Declining balance mirrors real-world vehicle markets where value drops fastest in early years and slows later. Straight-line spreads value loss evenly for accounting.',
    example: {
      scenario: 'A ₹10,00,000 car projected over 5 years at 15% declining-balance annual depreciation.',
      inputs: ['Price: ₹10,00,000', 'Method: Declining Balance', 'Rate: 15% / year', 'Years: 5'],
      calculationSteps: [
        'Year 1: ₹10,00,000 × 0.85 = ₹8,50,000',
        'Year 3: ₹10,00,000 × 0.85³ = ₹6,14,125',
        'Year 5: ₹10,00,000 × 0.85⁵ = ₹4,43,705',
      ],
      resultSummary: 'Estimated Year-5 Value: ₹4,43,705 (Total Depreciation: ₹5,56,295 / 55.6%).',
    },
    understandingResult: 'All outputs are mathematical estimates based on your chosen depreciation rate. Actual resale prices depend on brand demand, condition, service records, and regional market trends.',
    features: [
      'Supports Declining Balance (WDV) and Straight-Line accounting methods',
      'Complete year-by-year depreciation schedule table',
      'Clear estimate labeling and transparent rate assumptions',
    ],
    commonMistakes: [
      'Treating a uniform percentage estimate as a guaranteed dealer buyback quote.',
    ],
    tips: [
      'Test both 12% and 18% rates to create conservative and optimistic value bands.',
    ],
    faqs: [
      {
        question: 'Which method better reflects real used-car resale value?',
        answer: 'Declining Balance (Written Down Value) is closer to real markets because new vehicles lose the steepest dollar amount in their first 2–3 years.',
      },
    ],
    relatedToolSlugs: ['vehicle-resale-value-estimator', 'car-ownership-cost-calculator', 'vehicle-insurance-cost-estimator'],
    relatedArticleSlugs: ['how-to-calculate-total-cost-of-vehicle-ownership'],
  },
];
