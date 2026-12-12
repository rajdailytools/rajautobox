import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { getToolsByCategorySlug } from '../data/tools';
import { buildBreadcrumbSchema, usePageSEO } from '../utils/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryCard } from '../components/CategoryCard';

const VEHICLE_FILTERS = ['All', 'Car', 'Bike', 'EV', 'Fleet'] as const;

export function CategoriesPage() {
  const [query, setQuery] = useState('');
  const [vehicleFilter, setVehicleFilter] = useState<(typeof VEHICLE_FILTERS)[number]>('All');

  usePageSEO({
    title: 'Automotive Tool Categories (15 Categories) | RajAutoBox.online',
    description:
      'Browse all 15 automotive tool categories on RajAutoBox.online including Car Calculators, Bike Calculators, Mileage, Fuel Cost, Loans, Insurance, EV, and Tyre tools.',
    canonicalPath: '/categories',
    structuredData: buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Categories', path: '/categories' },
    ]),
  });

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATEGORIES.filter((cat) => {
      if (vehicleFilter !== 'All' && !cat.vehicleTypes.includes(vehicleFilter)) return false;
      if (!q) return true;
      return `${cat.title} ${cat.description}`.toLowerCase().includes(q);
    });
  }, [query, vehicleFilter]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Categories' }]} />

      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-[#171717] dark:text-white">
          Automotive Tool Categories
        </h1>
        <p className="mt-2 text-base text-neutral-600 dark:text-neutral-400 max-w-2xl">
          Explore all 15 structured automotive tool categories built for car owners, bike riders,
          EV drivers, and fleet managers.
        </p>
      </div>

      <div className="rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-800 p-4 mb-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter categories..."
            aria-label="Filter categories"
            className="w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#101114] pl-10 pr-4 py-2 text-sm text-neutral-900 dark:text-white focus:border-[#DC2626] outline-none"
          />
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {VEHICLE_FILTERS.map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setVehicleFilter(v)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                vehicleFilter === v
                  ? 'bg-[#DC2626] text-white'
                  : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400'
              }`}
            >
              {v === 'All' ? 'All Types' : v}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCategories.map((category) => (
          <CategoryCard
            key={category.slug}
            category={category}
            toolCount={getToolsByCategorySlug(category.slug).length}
          />
        ))}
      </div>
    </div>
  );
}
