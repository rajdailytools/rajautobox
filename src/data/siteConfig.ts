export const SITE_CONFIG = {
  name: 'RajAutoBox.online',
  brandPrefix: 'Raj',
  brandAccent: 'AutoBox',
  tagline: 'Drive Smarter. Calculate Better.',
  url: 'https://rajautobox.online',
  parentBrand: 'RajToolBox Network',
  founder: 'Raj Singh Sengar',
  contactEmail: 'rajtoolboxofficial@gmail.com',
  lastUpdated: '2026-12-12',
  images: {
    heroDuo: '/src/assets/images/hero_automotive_duo_1797089955238.jpg',
    dashboardCockpit: '/src/assets/images/automotive_dashboard_cockpit_1797089956910.jpg',
    evGarage: '/src/assets/images/ev_charging_garage_1797089955225.jpg',
  },
  // Only verified URLs provided in the project and reference screenshots
  networkWebsites: [
    {
      name: 'RajToolBox',
      url: 'https://rajtoolbox.com/',
      tagline: 'Powerful Online Tools. Simple to Use.',
      description:
        'The flagship everyday browser utilities platform by Raj Singh Sengar featuring PDF, image, text, developer, SEO, and conversion tools.',
      badge: 'Flagship Platform',
    },
    {
      name: 'RajAutoBox.online',
      url: 'https://rajautobox.online/',
      tagline: 'Drive Smarter. Calculate Better.',
      description:
        'Dedicated automotive calculators for car and bike mileage, fuel expenses, maintenance, loans, insurance estimates, EV charging, and ownership planning.',
      badge: 'Current Platform',
    },
  ],
  publicStaticPages: [
    { path: '/', priority: 1.0, changefreq: 'weekly', lastmod: '2026-12-12' },
    { path: '/tools', priority: 0.9, changefreq: 'weekly', lastmod: '2026-12-12' },
    { path: '/categories', priority: 0.85, changefreq: 'weekly', lastmod: '2026-12-12' },
    { path: '/articles', priority: 0.7, changefreq: 'weekly', lastmod: '2026-12-12' },
    { path: '/about', priority: 0.6, changefreq: 'monthly', lastmod: '2026-12-12' },
    { path: '/contact', priority: 0.6, changefreq: 'monthly', lastmod: '2026-12-12' },
    { path: '/privacy-policy', priority: 0.4, changefreq: 'yearly', lastmod: '2026-12-12' },
    { path: '/terms-and-conditions', priority: 0.4, changefreq: 'yearly', lastmod: '2026-12-12' },
    { path: '/disclaimer', priority: 0.4, changefreq: 'yearly', lastmod: '2026-12-12' },
  ],
} as const;
