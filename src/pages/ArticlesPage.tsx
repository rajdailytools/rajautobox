import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, FileText } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import { buildBreadcrumbSchema, usePageSEO } from '../utils/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';

export function ArticlesPage() {
  const publishedCount = ARTICLES.filter((a) => a.status === 'published').length;

  usePageSEO({
    title: 'Automotive Guides & Articles | RajAutoBox.online',
    description:
      'Automotive calculation guides covering car mileage, bike mileage, total vehicle ownership cost, and fuel expense planning on RajAutoBox.online.',
    canonicalPath: '/articles',
    structuredData: buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Articles', path: '/articles' },
    ]),
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Articles' }]} />

      <header className="mb-9">
        <h1 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-[#171717] dark:text-white">
          Automotive Guides &amp; Articles
        </h1>
        <p className="mt-2.5 text-base text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed">
          Practical guides authored for vehicle owners by Raj Singh Sengar. Draft entries are held
          out of search sitemaps automatically until their final content is reviewed and published.
        </p>
      </header>

      {publishedCount === 0 && (
        <div className="mb-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#181A1F] p-5 flex items-start gap-3.5 text-sm text-neutral-600 dark:text-neutral-400">
          <Clock className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-[#171717] dark:text-white">
              4 Initial Editorial Entries in Draft Queue
            </p>
            <p className="mt-1 leading-relaxed">
              The four foundational guides below are configured in{' '}
              <span className="font-mono text-xs">src/data/articles.ts</span> as draft-ready
              entries. Once final content is added and <span className="font-mono text-xs">status</span>{' '}
              is changed to <span className="font-mono text-xs">'published'</span>, the next
              production build automatically includes them in <span className="font-mono text-xs">sitemap.xml</span>.
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ARTICLES.map((article) => (
          <article
            key={article.slug}
            className="rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-800 p-6 flex flex-col justify-between"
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
                    : 'Draft — Not Indexed'}
                </span>
              </div>
              <h2 className="text-xl font-display font-bold text-[#171717] dark:text-white leading-snug">
                <Link
                  to={`/articles/${article.slug}`}
                  className="hover:text-[#DC2626] dark:hover:text-[#F87171] transition-colors"
                >
                  {article.title}
                </Link>
              </h2>
              <p className="mt-2.5 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {article.introduction}
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs sm:text-sm">
              <Link
                to={`/articles/${article.slug}`}
                className="inline-flex items-center gap-1.5 font-semibold text-[#DC2626] dark:text-[#F87171] hover:underline"
              >
                {article.status === 'published' ? 'Read Full Guide' : 'Preview Draft Entry'}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <span className="text-neutral-400">Author: {article.author}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
