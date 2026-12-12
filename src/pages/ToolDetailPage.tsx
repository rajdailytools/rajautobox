import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  FileText,
  Lightbulb,
} from 'lucide-react';
import { getToolBySlug, getPublishedTools } from '../data/tools';
import { getCategoryBySlug } from '../data/categories';
import { ARTICLES } from '../data/articles';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildBreadcrumbSchema, usePageSEO } from '../utils/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CategoryIcon } from '../components/CategoryIcon';
import { CalculatorBySlug } from '../components/calculators/CalculatorRegistry';
import { FAQAccordion } from '../components/FAQAccordion';
import { ToolCard } from '../components/ToolCard';
import { NotFoundPage } from './NotFoundPage';

interface ToolDetailPageProps {
  isBookmarked: (slug: string) => boolean;
  onToggleBookmark: (slug: string) => void;
}

export function ToolDetailPage({ isBookmarked, onToggleBookmark }: ToolDetailPageProps) {
  const { slug = '' } = useParams();
  const tool = getToolBySlug(slug);
  const primaryCategory = tool ? getCategoryBySlug(tool.primaryCategorySlug) : undefined;

  const relatedTools = useMemo(() => {
    if (!tool) return [];
    const all = getPublishedTools();
    const explicit = tool.relatedToolSlugs
      .map((s) => all.find((t) => t.slug === s))
      .filter((t): t is NonNullable<typeof t> => Boolean(t));
    if (explicit.length >= 3) return explicit.slice(0, 3);
    const fallback = all.filter(
      (t) => t.slug !== tool.slug && !explicit.some((e) => e.slug === t.slug)
    );
    return [...explicit, ...fallback].slice(0, 3);
  }, [tool]);

  const relatedArticles = useMemo(() => {
    if (!tool) return [];
    return tool.relatedArticleSlugs
      .map((s) => ARTICLES.find((a) => a.slug === s))
      .filter((a): a is NonNullable<typeof a> => Boolean(a));
  }, [tool]);

  usePageSEO({
    title: tool ? tool.seoTitle : 'Tool Not Found | RajAutoBox.online',
    description: tool
      ? tool.metaDescription
      : 'The requested automotive calculator could not be found on RajAutoBox.online.',
    canonicalPath: tool ? `/tools/${tool.slug}` : `/tools/${slug}`,
    noIndex: !tool || !tool.published,
    structuredData: tool
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'SoftwareApplication',
            name: tool.name,
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'Web Browser',
            url: `${SITE_CONFIG.url}/tools/${tool.slug}`,
            description: tool.metaDescription,
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'INR',
            },
            author: {
              '@type': 'Person',
              name: SITE_CONFIG.founder,
            },
          },
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'All Tools', path: '/tools' },
            ...(primaryCategory
              ? [{ name: primaryCategory.title, path: `/categories/${primaryCategory.slug}` }]
              : []),
            { name: tool.name, path: `/tools/${tool.slug}` },
          ]),
        ]
      : undefined,
  });

  if (!tool || !tool.published) {
    return <NotFoundPage />;
  }

  const saved = isBookmarked(tool.slug);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'All Tools', to: '/tools' },
          ...(primaryCategory
            ? [{ label: primaryCategory.title, to: `/categories/${primaryCategory.slug}` }]
            : []),
          { label: tool.name },
        ]}
      />

      {/* 1. Tool Title & 2. Short Description */}
      <header className="mb-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-red-50 dark:bg-[#DC2626]/15 text-[#DC2626] dark:text-[#F87171] flex items-center justify-center shrink-0">
              <CategoryIcon name={tool.icon} className="w-6 h-6 sm:w-7 sm:h-7" />
            </div>
            <div>
              <p className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                {primaryCategory ? (
                  <Link
                    to={`/categories/${primaryCategory.slug}`}
                    className="text-[#DC2626] dark:text-[#F87171] hover:underline"
                  >
                    {primaryCategory.title}
                  </Link>
                ) : (
                  tool.categoryLabel
                )}{' '}
                <span aria-hidden="true">·</span> {tool.vehicleTypes.join(' / ')}{' '}
                <span aria-hidden="true">·</span> 100% Client-Side
              </p>
              <h1 className="mt-1 text-2xl sm:text-4xl font-display font-extrabold tracking-tight text-[#171717] dark:text-white">
                {tool.name}
              </h1>
              <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-3xl leading-relaxed">
                {tool.shortDescription}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onToggleBookmark(tool.slug)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              saved
                ? 'border-[#DC2626] bg-red-50 dark:bg-[#DC2626]/15 text-[#DC2626] dark:text-[#F87171]'
                : 'border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#181A1F] text-neutral-700 dark:text-neutral-200 hover:border-[#DC2626]'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
            {saved ? 'Bookmarked' : 'Save Tool'}
          </button>
        </div>
      </header>

      {/* 3. Functional Tool Interface */}
      <section
        aria-label={`${tool.name} Calculator Interface`}
        className="rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-7 shadow-xs mb-12"
      >
        <CalculatorBySlug slug={tool.slug} />
      </section>

      {/* Educational Documentation Sections (4 through 13) */}
      <div className="space-y-10">
        {/* 4. How to Use This Tool & 5. Step-by-Step Instructions */}
        <section className="rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-800 p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-[#171717] dark:text-white">
              How to Use the {tool.name}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
              {tool.howToUse}
            </p>
          </div>

          {tool.steps.length > 0 && (
            <div className="pt-5 border-t border-neutral-100 dark:border-neutral-800">
              <h3 className="text-lg font-display font-bold text-[#171717] dark:text-white mb-4">
                Step-by-Step Instructions
              </h3>
              <ol className="space-y-3">
                {tool.steps.map((step, i) => (
                  <li key={step} className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                    <span className="w-6 h-6 rounded-lg bg-red-50 dark:bg-[#DC2626]/15 text-[#DC2626] dark:text-[#F87171] font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </section>

        {/* 6. Input Field Explanation & 7. Calculation Formula */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {tool.inputExplanations.length > 0 && (
            <div className="rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-800 p-6">
              <h2 className="text-xl font-display font-bold text-[#171717] dark:text-white mb-4">
                Input Field Explanation
              </h2>
              <dl className="space-y-4">
                {tool.inputExplanations.map((item) => (
                  <div key={item.field} className="pb-3 last:pb-0 border-b last:border-b-0 border-neutral-100 dark:border-neutral-800/80">
                    <dt className="text-sm font-semibold text-[#171717] dark:text-white">
                      {item.field}
                    </dt>
                    <dd className="mt-1 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {item.meaning}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <div className="rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-800 p-6 flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-display font-bold text-[#171717] dark:text-white mb-4">
                Calculation Formula
              </h2>
              <div className="rounded-xl bg-neutral-900 dark:bg-[#101114] text-white p-4 font-mono text-xs sm:text-sm leading-relaxed border border-neutral-800 overflow-x-auto">
                {tool.formula}
              </div>
              <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {tool.formulaExplanation}
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-neutral-100 dark:border-neutral-800">
              <h3 className="text-sm font-display font-bold text-[#171717] dark:text-white">
                Understanding the Result
              </h3>
              <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {tool.understandingResult}
              </p>
            </div>
          </div>
        </section>

        {/* 8. Example Calculation */}
        <section className="rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-800 p-6 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-display font-bold text-[#171717] dark:text-white">
            Example Calculation
          </h2>
          <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
            {tool.example.scenario}
          </p>

          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-xl bg-neutral-50 dark:bg-[#101114] border border-neutral-200/80 dark:border-neutral-800 p-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2.5">
                Sample Inputs
              </h3>
              <ul className="space-y-1.5 text-sm font-mono tabular-nums text-neutral-800 dark:text-neutral-200">
                {tool.example.inputs.map((inp) => (
                  <li key={inp}>• {inp}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-neutral-50 dark:bg-[#101114] border border-neutral-200/80 dark:border-neutral-800 p-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2.5">
                Transparent Breakdown
              </h3>
              <ul className="space-y-1.5 text-sm font-mono tabular-nums text-neutral-800 dark:text-neutral-200">
                {tool.example.calculationSteps.map((st) => (
                  <li key={st}>• {st}</li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-4 text-sm font-semibold text-[#DC2626] dark:text-[#F87171]">
            Outcome: {tool.example.resultSummary}
          </p>
        </section>

        {/* 10. Features, 11. Common Mistakes, 12. Tips */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {tool.features.length > 0 && (
            <div className="rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-800 p-6">
              <h2 className="flex items-center gap-2 text-lg font-display font-bold text-[#171717] dark:text-white mb-4">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                Key Features
              </h2>
              <ul className="space-y-2.5 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {tool.features.map((f) => (
                  <li key={f}>• {f}</li>
                ))}
              </ul>
            </div>
          )}

          {tool.commonMistakes.length > 0 && (
            <div className="rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-800 p-6">
              <h2 className="flex items-center gap-2 text-lg font-display font-bold text-[#171717] dark:text-white mb-4">
                <AlertTriangle className="w-5 h-5 text-[#DC2626] shrink-0" />
                Common Mistakes
              </h2>
              <ul className="space-y-2.5 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {tool.commonMistakes.map((m) => (
                  <li key={m}>• {m}</li>
                ))}
              </ul>
            </div>
          )}

          {tool.tips.length > 0 && (
            <div className="rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-800 p-6">
              <h2 className="flex items-center gap-2 text-lg font-display font-bold text-[#171717] dark:text-white mb-4">
                <Lightbulb className="w-5 h-5 text-[#F97316] shrink-0" />
                Practical Tips
              </h2>
              <ul className="space-y-2.5 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {tool.tips.map((t) => (
                  <li key={t}>• {t}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* 13. Frequently Asked Questions */}
        {tool.faqs.length > 0 && (
          <section>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-[#171717] dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
            <FAQAccordion items={tool.faqs} />
          </section>
        )}

        {/* 14. Related Tools */}
        {relatedTools.length > 0 && (
          <section className="pt-4">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-xl sm:text-2xl font-display font-bold text-[#171717] dark:text-white">
                Related Automotive Tools
              </h2>
              <Link
                to="/tools"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#DC2626] dark:text-[#F87171] hover:underline"
              >
                All Tools <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedTools.map((rel) => (
                <ToolCard
                  key={rel.slug}
                  tool={rel}
                  bookmarked={isBookmarked(rel.slug)}
                  onToggleBookmark={onToggleBookmark}
                />
              ))}
            </div>
          </section>
        )}

        {/* 15. Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="pt-2">
            <h2 className="text-xl sm:text-2xl font-display font-bold text-[#171717] dark:text-white mb-4">
              Related Guides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {relatedArticles.map((art) => (
                <Link
                  key={art.slug}
                  to={`/articles/${art.slug}`}
                  className="rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-800 p-5 hover:border-[#DC2626]/40 transition-colors flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-[#DC2626]" />
                      {art.category} · {art.status === 'published' ? 'Published' : 'Draft Guide'}
                    </p>
                    <h3 className="mt-1.5 font-display font-bold text-base text-[#171717] dark:text-white">
                      {art.title}
                    </h3>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#DC2626] shrink-0 mt-1" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
