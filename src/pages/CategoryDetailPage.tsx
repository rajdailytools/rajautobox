import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { getToolsByCategorySlug } from '../data/tools';
import { buildBreadcrumbSchema, usePageSEO } from '../utils/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryIcon } from '../components/CategoryIcon';
import { ToolCard } from '../components/ToolCard';
import { NotFoundPage } from './NotFoundPage';

interface CategoryDetailPageProps {
  isBookmarked: (slug: string) => boolean;
  onToggleBookmark: (slug: string) => void;
}

export function CategoryDetailPage({ isBookmarked, onToggleBookmark }: CategoryDetailPageProps) {
  const { slug = '' } = useParams();
  const category = getCategoryBySlug(slug);
  const [query, setQuery] = useState('');

  const categoryTools = useMemo(
    () => (category ? getToolsByCategorySlug(category.slug) : []),
    [category]
  );

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return categoryTools;
    return categoryTools.filter((t) =>
      `${t.name} ${t.shortDescription} ${t.keywords.join(' ')}`.toLowerCase().includes(q)
    );
  }, [categoryTools, query]);

  usePageSEO({
    title: category ? category.seoTitle : 'Category Not Found | RajAutoBox.online',
    description: category
      ? category.metaDescription
      : 'The requested automotive tool category could not be found on RajAutoBox.online.',
    canonicalPath: category ? `/categories/${category.slug}` : `/categories/${slug}`,
    noIndex: !category,
    structuredData: category
      ? buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Categories', path: '/categories' },
          { name: category.title, path: `/categories/${category.slug}` },
        ])
      : undefined,
  });

  if (!category) {
    return <NotFoundPage />;
  }

  const otherCategories = CATEGORIES.filter((c) => c.slug !== category.slug).slice(0, 8);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Categories', to: '/categories' },
          { label: category.title },
        ]}
      />

      {/* Category Header */}
      <div className="rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-800 p-6 sm:p-8 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-red-50 dark:bg-[#DC2626]/15 text-[#DC2626] dark:text-[#F87171] flex items-center justify-center shrink-0">
              <CategoryIcon name={category.icon} className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                {categoryTools.length} Available {categoryTools.length === 1 ? 'Tool' : 'Tools'} ·{' '}
                {category.vehicleTypes.join(' / ')}
              </p>
              <h1 className="mt-1 text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-[#171717] dark:text-white">
                {category.title}
              </h1>
              <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-2xl">
                {category.description}
              </p>
            </div>
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search in ${category.shortTitle}...`}
              aria-label={`Search tools inside ${category.title}`}
              className="w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#101114] pl-10 pr-4 py-2.5 text-sm text-neutral-900 dark:text-white focus:border-[#DC2626] outline-none"
            />
          </div>
        </div>
      </div>

      {/* Category Tools Grid */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              bookmarked={isBookmarked(tool.slug)}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-800 p-8 text-center">
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            No tools matched “{query}” in {category.title}.
          </p>
        </div>
      )}

      {/* Related Categories */}
      <section className="mt-16 pt-10 border-t border-neutral-200 dark:border-neutral-800">
        <h2 className="text-xl font-display font-bold text-[#171717] dark:text-white mb-4">
          Explore Other Categories
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {otherCategories.map((c) => (
            <Link
              key={c.slug}
              to={`/categories/${c.slug}`}
              className="px-4 py-2 rounded-xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-800 hover:border-[#DC2626] text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:text-[#DC2626] dark:hover:text-[#F87171] transition-colors"
            >
              {c.title}
            </Link>
          ))}
          <Link
            to="/categories"
            className="px-4 py-2 rounded-xl bg-[#DC2626] text-white text-sm font-semibold hover:bg-[#B91C1C] transition-colors"
          >
            All 15 Categories →
          </Link>
        </div>
      </section>
    </div>
  );
}
