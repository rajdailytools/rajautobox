import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileText,
  Layers,
  ShieldCheck,
  Smartphone,
  Zap,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import {
  getFeaturedTools,
  getPopularTools,
  getPublishedTools,
  getRecentlyAddedTools,
  getToolsByCategorySlug,
} from '../data/tools';
import { ARTICLES } from '../data/articles';
import { HOMEPAGE_FAQS } from '../data/homepageFaqs';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePageSEO } from '../utils/seo';
import { SearchBar } from '../components/SearchBar';
import { ToolCard } from '../components/ToolCard';
import { CategoryCard } from '../components/CategoryCard';
import { FAQAccordion } from '../components/FAQAccordion';

interface HomePageProps {
  isBookmarked: (slug: string) => boolean;
  onToggleBookmark: (slug: string) => void;
}

function SectionHeading({
  title,
  subtitle,
  actionLabel,
  actionTo,
}: {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionTo?: string;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
      <div>
        <h2 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-[#171717] dark:text-white">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1.5 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC2626] dark:text-[#F87171] hover:underline whitespace-nowrap shrink-0"
        >
          {actionLabel}
          <ArrowRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}

export function HomePage({ isBookmarked, onToggleBookmark }: HomePageProps) {
  const allTools = useMemo(() => getPublishedTools(), []);
  const featuredTools = useMemo(() => getFeaturedTools(), []);
  const popularTools = useMemo(() => getPopularTools().slice(0, 6), []);
  const recentlyAddedTools = useMemo(() => getRecentlyAddedTools(), []);
  const carTools = useMemo(() => getToolsByCategorySlug('car-calculators').slice(0, 3), []);
  const bikeTools = useMemo(() => getToolsByCategorySlug('bike-calculators').slice(0, 3), []);
  const fuelMileageTools = useMemo(
    () =>
      allTools.filter((t) =>
        ['car-mileage-calculator', 'bike-mileage-calculator', 'fuel-cost-calculator', 'fuel-consumption-calculator', 'trip-fuel-cost-calculator'].includes(t.slug)
      ),
    [allTools]
  );
  const costMaintTools = useMemo(
    () =>
      allTools.filter((t) =>
        ['car-ownership-cost-calculator', 'bike-ownership-cost-calculator', 'vehicle-maintenance-cost-calculator', 'vehicle-running-cost-calculator'].includes(t.slug)
      ),
    [allTools]
  );

  usePageSEO({
    title: 'RajAutoBox.online — Smart Online Automotive Tools & Calculators',
    description:
      'Calculate car and bike mileage, fuel expenses, maintenance costs, vehicle loan EMI, EV charging, and total ownership costs with free automotive tools on RajAutoBox.online.',
    canonicalPath: '/',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_CONFIG.name,
      url: `${SITE_CONFIG.url}/`,
      description:
        'Smart online tools for every vehicle owner. Calculate vehicle mileage, fuel expenses, maintenance costs and ownership expenses.',
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.parentBrand,
        founder: { '@type': 'Person', name: SITE_CONFIG.founder },
      },
    },
  });

  return (
    <div>
      {/* 1. HERO SECTION — Exact RajToolBox centered architecture + automotive visual showcase */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F5F6F8] to-[#F5F6F8] dark:from-[#16181D] dark:via-[#101114] dark:to-[#101114] border-b border-neutral-200/80 dark:border-neutral-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-14 sm:pb-20">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs sm:text-sm font-display font-bold tracking-[0.16em] uppercase text-[#DC2626] dark:text-[#F87171]">
              {SITE_CONFIG.tagline}
            </p>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[3.5rem] font-display font-extrabold tracking-tight text-[#171717] dark:text-white leading-[1.1]">
              Smart Online Tools for{' '}
              <span className="bg-gradient-to-r from-[#DC2626] to-[#F97316] bg-clip-text text-transparent">
                Every Vehicle Owner
              </span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-2xl mx-auto">
              Calculate vehicle mileage, fuel expenses, maintenance costs and ownership expenses
              with easy-to-use automotive tools.
            </p>

            {/* Global Hero Search Bar */}
            <div className="mt-8">
              <SearchBar />
            </div>

            {/* Primary & Secondary CTAs (Matching RajToolBox CTA hierarchy) */}
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                to="/tools"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-display font-semibold text-sm sm:text-base shadow-sm transition-colors whitespace-nowrap"
              >
                Explore All Tools ({allTools.length})
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/categories"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-700 hover:border-[#DC2626]/50 text-[#171717] dark:text-white font-display font-semibold text-sm sm:text-base transition-colors whitespace-nowrap"
              >
                Browse Categories
              </Link>
            </div>

            {/* 4 Trust Indicators (Exact RajToolBox Hero Strip) */}
            <div className="mt-10 pt-8 border-t border-neutral-200/80 dark:border-neutral-800 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs sm:text-sm font-medium text-neutral-700 dark:text-neutral-300">
              <div className="flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>100% In-Browser</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Zap className="w-4 h-4 text-[#F97316] shrink-0" />
                <span>Zero Waiting Time</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Smartphone className="w-4 h-4 text-[#DC2626] shrink-0" />
                <span>Mobile Optimized</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Layers className="w-4 h-4 text-[#94A3B8] shrink-0" />
                <span>{CATEGORIES.length} Categories</span>
              </div>
            </div>
          </div>

          {/* Automotive Hero Showcase Image */}
          <div className="mt-12 max-w-5xl mx-auto">
            <div className="relative rounded-3xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-[#171717] aspect-[16/9] sm:aspect-[21/9]">
              <img
                src={SITE_CONFIG.images.heroDuo}
                alt="Modern metallic silver performance car and matte carbon motorcycle representing RajAutoBox automotive tools"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold tracking-wider uppercase text-[#F97316]">
                    Built for Cars, Bikes, EVs &amp; Fleets
                  </p>
                  <p className="mt-1 text-base sm:text-xl font-display font-bold text-white">
                    Precision formulas for mileage, fuel budgets, loans, insurance &amp; tyres.
                  </p>
                </div>
                <Link
                  to="/tools/car-mileage-calculator"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] px-4 py-2 rounded-xl transition-colors whitespace-nowrap shrink-0"
                >
                  Try Car Mileage Calculator
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 py-16">
        {/* 2. FEATURED TOOLS */}
        <section id="featured-tools">
          <SectionHeading
            title="Featured Automotive Tools"
            subtitle="Essential calculators for daily driving, trip planning, vehicle financing, and tyre upgrades."
            actionLabel={`All ${allTools.length} Tools`}
            actionTo="/tools"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                bookmarked={isBookmarked(tool.slug)}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>
        </section>

        {/* 3. POPULAR AUTOMOTIVE TOOLS */}
        <section id="popular-tools">
          <SectionHeading
            title="Popular Automotive Tools"
            subtitle="Most frequently used calculators by car owners, bike commuters, and buyers."
            actionLabel="Explore Directory"
            actionTo="/tools"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {popularTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                bookmarked={isBookmarked(tool.slug)}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>
        </section>

        {/* 4. AUTOMOTIVE TOOL CATEGORIES (ALL 15) */}
        <section id="categories">
          <SectionHeading
            title="Automotive Tool Categories"
            subtitle="Browse all 15 specialized categories organized by vehicle type and calculation goal."
            actionLabel="View Categories Page"
            actionTo="/categories"
          />
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {CATEGORIES.map((category) => (
              <CategoryCard
                key={category.slug}
                category={category}
                toolCount={getToolsByCategorySlug(category.slug).length}
              />
            ))}
          </div>
        </section>

        {/* 5. RECENTLY ADDED TOOLS */}
        <section id="recently-added">
          <SectionHeading
            title="Recently Added Tools"
            subtitle="Newest automotive utilities including EV charging, tyre comparison, resale, and depreciation."
            actionLabel="See All Tools"
            actionTo="/tools"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {recentlyAddedTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                bookmarked={isBookmarked(tool.slug)}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>
        </section>

        {/* 6. CAR TOOLS & 7. BIKE TOOLS */}
        <section id="car-tools">
          <SectionHeading
            title="Car Tools"
            subtitle="Dedicated mileage, loan EMI, and multi-year ownership calculators for four-wheelers."
            actionLabel="All Car Calculators"
            actionTo="/categories/car-calculators"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {carTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                bookmarked={isBookmarked(tool.slug)}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>
        </section>

        <section id="bike-tools">
          <SectionHeading
            title="Bike Tools"
            subtitle="Two-wheeler calculators designed for daily motorcycle and scooter commuters."
            actionLabel="All Bike Calculators"
            actionTo="/categories/bike-calculators"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {bikeTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                bookmarked={isBookmarked(tool.slug)}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>
        </section>

        {/* 8. FUEL AND MILEAGE TOOLS */}
        <section id="fuel-mileage-tools">
          <SectionHeading
            title="Fuel and Mileage Tools"
            subtitle="Measure real-world fuel economy, convert L/100km to MPG, and plan road-trip fuel budgets."
            actionLabel="All Fuel Calculators"
            actionTo="/categories/fuel-cost-calculators"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {fuelMileageTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                bookmarked={isBookmarked(tool.slug)}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>
        </section>

        {/* 9. VEHICLE COST AND MAINTENANCE TOOLS */}
        <section id="cost-maintenance-tools">
          <SectionHeading
            title="Vehicle Cost and Maintenance Tools"
            subtitle="Uncover true per-kilometre operating costs, scheduled maintenance reserves, and ownership totals."
            actionLabel="All Ownership Tools"
            actionTo="/categories/vehicle-ownership-cost"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {costMaintTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                bookmarked={isBookmarked(tool.slug)}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>
        </section>

        {/* RAJTOOLBOX PLATFORM PILLARS + VISUAL TECH SPOTLIGHT */}
        <section aria-label="Platform Principles">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-5 grid grid-cols-1 gap-4">
              <div className="rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200/90 dark:border-neutral-800 p-6">
                <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-display font-bold text-[#171717] dark:text-white">
                  Privacy First: Client-Side Processing
                </h3>
                <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  Your loan figures, vehicle budgets, and odometer inputs never touch an external
                  server. Every calculation runs locally inside your browser memory.
                </p>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200/90 dark:border-neutral-800 p-6">
                <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-[#F97316] flex items-center justify-center mb-4">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-display font-bold text-[#171717] dark:text-white">
                  Zero Delays &amp; Instant Results
                </h3>
                <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  No fake loading spinners or forced sign-up walls. Mileage conversions, EMI tables,
                  and tyre geometry compute instantly as you type.
                </p>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200/90 dark:border-neutral-800 p-6">
                <div className="w-11 h-11 rounded-xl bg-red-50 dark:bg-[#DC2626]/15 text-[#DC2626] dark:text-[#F87171] flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-display font-bold text-[#171717] dark:text-white">
                  100% Free Forever
                </h3>
                <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  Transparent formulas, clear assumptions, and dependable automotive tools whenever
                  you compare cars, plan trips, or renew insurance.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-[#171717] min-h-[260px]">
                <img
                  src={SITE_CONFIG.images.dashboardCockpit}
                  alt="Modern automotive digital instrument cockpit with precision gauges"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#F97316]">
                    Tyre &amp; Performance Math
                  </p>
                  <h3 className="mt-1 text-lg font-display font-bold text-white">
                    Speedometer &amp; Tyre Geometry
                  </h3>
                  <Link
                    to="/tools/tyre-size-comparison-calculator"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-[#F97316]"
                  >
                    Open Tyre Calculator <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-[#171717] min-h-[260px]">
                <img
                  src={SITE_CONFIG.images.evGarage}
                  alt="Electric vehicle charging in a modern dark carbon concrete garage"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#F97316]">
                    Electric Mobility
                  </p>
                  <h3 className="mt-1 text-lg font-display font-bold text-white">
                    EV Charging Cost &amp; Petrol Savings
                  </h3>
                  <Link
                    to="/tools/ev-charging-cost-calculator"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-[#F97316]"
                  >
                    Open EV Calculator <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 10. AUTOMOTIVE GUIDES AND ARTICLES (STRICTLY THE 4 DRAFT-READY ENTRIES) */}
        <section id="articles">
          <SectionHeading
            title="Automotive Guides and Articles"
            subtitle="Structured editorial guide pipeline prepared for founder approval. Draft entries are excluded from search indexing until published."
            actionLabel="View Articles Hub"
            actionTo="/articles"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200/90 dark:border-neutral-800 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 mb-3">
                    <FileText className="w-3.5 h-3.5 text-[#DC2626]" />
                    <span className="font-semibold text-[#DC2626] dark:text-[#F87171]">
                      {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {article.status === 'published'
                        ? `Published ${article.publishedDate}`
                        : 'Editorial Draft (Awaiting Final Content)'}
                    </span>
                  </div>
                  <h3 className="text-lg font-display font-bold text-[#171717] dark:text-white leading-snug">
                    <Link
                      to={`/articles/${article.slug}`}
                      className="hover:text-[#DC2626] dark:hover:text-[#F87171] transition-colors"
                    >
                      {article.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {article.introduction}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs sm:text-sm">
                  <Link
                    to={`/articles/${article.slug}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#DC2626] dark:text-[#F87171] hover:underline"
                  >
                    {article.status === 'published' ? 'Read Guide' : 'View Draft Outline'}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <span className="text-neutral-400">By {article.author}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 11. FREQUENTLY ASKED QUESTIONS */}
        <section id="faq" className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-[#171717] dark:text-white">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
              Clear answers about calculation transparency, privacy, and units on RajAutoBox.online.
            </p>
          </div>
          <FAQAccordion items={HOMEPAGE_FAQS} />
        </section>

        {/* 12. RELATED RAJTOOLBOX NETWORK WEBSITES (ONLY VERIFIED URLS) */}
        <section id="network">
          <SectionHeading
            title="RajToolBox Network Websites"
            subtitle={`Official web platforms built and maintained by ${SITE_CONFIG.founder} under the ${SITE_CONFIG.parentBrand}.`}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SITE_CONFIG.networkWebsites.map((site) => (
              <div
                key={site.url}
                className="rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200/90 dark:border-neutral-800 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-lg font-display font-bold text-[#171717] dark:text-white">
                      {site.name}
                    </h3>
                    <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                      {site.badge}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#DC2626] dark:text-[#F87171] mb-2">
                    “{site.tagline}”
                  </p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {site.description}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
                  <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
                    {site.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                  </span>
                  {site.url.includes('rajautobox.online') ? (
                    <Link
                      to="/tools"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC2626] dark:text-[#F87171] hover:underline"
                    >
                      Explore Tools <ArrowRight className="w-4 h-4" />
                    </Link>
                  ) : (
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC2626] dark:text-[#F87171] hover:underline"
                    >
                      Visit RajToolBox <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
