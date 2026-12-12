import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Bookmark, RotateCcw, Search } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { searchTools } from '../data/tools';
import { buildBreadcrumbSchema, usePageSEO } from '../utils/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ToolCard } from '../components/ToolCard';

interface AllToolsPageProps {
  bookmarks: string[];
  isBookmarked: (slug: string) => boolean;
  onToggleBookmark: (slug: string) => void;
}

const VEHICLE_FILTERS = ['All', 'Car', 'Bike', 'EV', 'Fleet'] as const;
const PAGE_SIZE = 9;

export function AllToolsPage({ bookmarks, isBookmarked, onToggleBookmark }: AllToolsPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [categorySlug, setCategorySlug] = useState('all');
  const [vehicleType, setVehicleType] = useState<(typeof VEHICLE_FILTERS)[number]>('All');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  usePageSEO({
    title: 'All Automotive Tools & Calculators (18 Free Tools) | RajAutoBox.online',
    description:
      'Explore all 18 free online automotive tools on RajAutoBox.online including car and bike mileage, fuel cost, loan EMI, insurance, depreciation, EV charging, and tyre comparison.',
    canonicalPath: '/tools',
    noIndex: Boolean(searchParams.get('q')),
    structuredData: buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'All Tools', path: '/tools' },
    ]),
  });

  const filteredTools = useMemo(() => {
    let list = searchTools(query, {
      categorySlug,
      vehicleType: vehicleType === 'All' ? 'all' : vehicleType,
    });
    if (onlyBookmarked) {
      list = list.filter((t) => bookmarks.includes(t.slug));
    }
    return list;
  }, [query, categorySlug, vehicleType, onlyBookmarked, bookmarks]);

  const visibleTools = filteredTools.slice(0, visibleCount);

  const handleQueryChange = (val: string) => {
    setQuery(val);
    setVisibleCount(PAGE_SIZE);
    if (val.trim()) {
      setSearchParams({ q: val.trim() }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const resetFilters = () => {
    setQuery('');
    setCategorySlug('all');
    setVehicleType('All');
    setOnlyBookmarked(false);
    setVisibleCount(PAGE_SIZE);
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'All Tools' }]} />

      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-[#171717] dark:text-white">
          All Automotive Tools
        </h1>
        <p className="mt-2 text-base text-neutral-600 dark:text-neutral-400 max-w-2xl">
          Search and filter all 18 browser-based calculators by vehicle type, category, or keyword.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-800 p-4 sm:p-5 mb-8 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Search by tool name, vehicle type, or keyword..."
              aria-label="Filter tools by keyword"
              className="w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#101114] pl-10 pr-4 py-2.5 text-sm text-neutral-900 dark:text-white focus:border-[#DC2626] outline-none"
            />
          </div>

          <div className="md:col-span-4">
            <select
              value={categorySlug}
              onChange={(e) => {
                setCategorySlug(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              aria-label="Filter by category"
              className="w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#101114] px-3.5 py-2.5 text-sm font-medium text-neutral-900 dark:text-white focus:border-[#DC2626] outline-none"
            >
              <option value="all">All 15 Categories</option>
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2 flex items-center">
            <button
              type="button"
              onClick={resetFilters}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-neutral-200 dark:border-neutral-700 px-3.5 py-2.5 text-xs font-semibold text-neutral-700 dark:text-neutral-200 hover:border-[#DC2626] hover:text-[#DC2626] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Vehicle Type Segmented Controls + Bookmarks Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-neutral-100 dark:border-neutral-800/80">
          <div className="flex flex-wrap items-center gap-1.5">
            {VEHICLE_FILTERS.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => {
                  setVehicleType(v);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  vehicleType === v
                    ? 'bg-[#DC2626] text-white'
                    : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                {v === 'All' ? 'All Vehicles' : v}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setOnlyBookmarked((b) => !b);
              setVisibleCount(PAGE_SIZE);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              onlyBookmarked
                ? 'border-[#DC2626] bg-red-50 dark:bg-[#DC2626]/15 text-[#DC2626] dark:text-[#F87171]'
                : 'border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${onlyBookmarked ? 'fill-current' : ''}`} />
            Saved ({bookmarks.length})
          </button>
        </div>
      </div>

      {/* Results Count */}
      <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mb-5 tabular-nums">
        Showing <strong className="text-neutral-900 dark:text-white">{visibleTools.length}</strong> of{' '}
        <strong className="text-neutral-900 dark:text-white">{filteredTools.length}</strong> matching
        automotive tools
      </p>

      {visibleTools.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                bookmarked={isBookmarked(tool.slug)}
                onToggleBookmark={onToggleBookmark}
              />
            ))}
          </div>

          {/* Load More Pagination */}
          {visibleCount < filteredTools.length && (
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="px-6 py-3 rounded-xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-700 hover:border-[#DC2626] text-sm font-semibold text-[#171717] dark:text-white transition-colors cursor-pointer"
              >
                Load More Tools ({filteredTools.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-800 p-10 text-center">
          <p className="text-base font-display font-bold text-[#171717] dark:text-white">
            No matching automotive tools found
          </p>
          <p className="mt-1.5 text-sm text-neutral-500 dark:text-neutral-400">
            Try clearing your search term or switching vehicle/category filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 px-5 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold cursor-pointer"
          >
            Show All 18 Tools
          </button>
        </div>
      )}
    </div>
  );
}
