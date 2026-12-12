import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { ARTICLES, getArticleBySlug } from '../data/articles';
import { getToolBySlug } from '../data/tools';
import { SITE_CONFIG } from '../data/siteConfig';
import { buildBreadcrumbSchema, usePageSEO } from '../utils/seo';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FAQAccordion } from '../components/FAQAccordion';
import { NotFoundPage } from './NotFoundPage';

export function ArticleDetailPage() {
  const { slug = '' } = useParams();
  const article = getArticleBySlug(slug);
  const isDraft = article ? article.status !== 'published' : true;

  usePageSEO({
    title: article ? article.seoTitle : 'Article Not Found | RajAutoBox.online',
    description: article
      ? article.metaDescription
      : 'The requested article could not be found on RajAutoBox.online.',
    canonicalPath: article ? `/articles/${article.slug}` : `/articles/${slug}`,
    ogType: 'article',
    noIndex: !article || isDraft,
    structuredData:
      article && !isDraft
        ? [
            {
              '@context': 'https://schema.org',
              '@type': 'Article',
              headline: article.title,
              description: article.metaDescription,
              author: { '@type': 'Person', name: article.author },
              publisher: { '@type': 'Organization', name: SITE_CONFIG.parentBrand },
              datePublished: article.publishedDate || article.updatedDate,
              dateModified: article.updatedDate,
              mainEntityOfPage: `${SITE_CONFIG.url}/articles/${article.slug}`,
            },
            buildBreadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Articles', path: '/articles' },
              { name: article.title, path: `/articles/${article.slug}` },
            ]),
          ]
        : undefined,
  });

  if (!article) {
    return <NotFoundPage />;
  }

  const relatedTools = article.relatedToolSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const relatedArticles = article.relatedArticleSlugs
    .map((s) => ARTICLES.find((a) => a.slug === s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Articles', to: '/articles' },
          { label: article.title },
        ]}
      />

      <header className="mb-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 mb-3">
          <Link
            to={`/categories/${article.categorySlug}`}
            className="font-semibold text-[#DC2626] dark:text-[#F87171] hover:underline"
          >
            {article.category}
          </Link>
          <span aria-hidden="true">·</span>
          <span>Author: {article.author}</span>
          <span aria-hidden="true">·</span>
          <span>
            {article.status === 'published'
              ? `Updated ${article.updatedDate}`
              : 'Draft Status (noindex)'}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-[#171717] dark:text-white leading-tight">
          {article.title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
          {article.introduction}
        </p>
      </header>

      {/* Draft Holding Card OR Published Full Article Content */}
      {isDraft ? (
        <div className="rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-800 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2.5 text-[#F97316] font-display font-bold text-base">
            <Clock className="w-5 h-5" />
            <span>Draft Entry — Awaiting Founder Approval</span>
          </div>
          <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
            This guide slot is intentionally held as a draft until final copy is approved by{' '}
            <strong className="text-neutral-900 dark:text-white">{article.author}</strong>. In
            accordance with search indexing best practices, this route outputs{' '}
            <code className="font-mono text-xs">noindex, nofollow</code> and is automatically
            excluded from <code className="font-mono text-xs">sitemap.xml</code>.
          </p>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
            While this guide is being finalized, you can use the related interactive automotive
            calculators below right away.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {article.mainContent.map((sec) => (
            <section
              key={sec.heading}
              className="rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-800 p-6 sm:p-8 space-y-3"
            >
              <h2 className="text-xl sm:text-2xl font-display font-bold text-[#171717] dark:text-white">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p) => (
                <p
                  key={p}
                  className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed"
                >
                  {p}
                </p>
              ))}
            </section>
          ))}

          {article.tables.map((tbl) => (
            <div
              key={tbl.caption}
              className="overflow-x-auto rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#181A1F]"
            >
              <table className="w-full text-left text-sm">
                <caption className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-neutral-500 border-b border-neutral-200 dark:border-neutral-800">
                  {tbl.caption}
                </caption>
                <thead className="bg-neutral-50 dark:bg-[#101114] border-b border-neutral-200 dark:border-neutral-800">
                  <tr>
                    {tbl.headers.map((h) => (
                      <th key={h} className="px-5 py-3 font-semibold text-neutral-700 dark:text-neutral-300">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
                  {tbl.rows.map((row, idx) => (
                    <tr key={idx}>
                      {row.map((cell, ci) => (
                        <td key={ci} className="px-5 py-3 text-neutral-600 dark:text-neutral-300">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}

          {article.faqs.length > 0 && (
            <section>
              <h2 className="text-xl font-display font-bold text-[#171717] dark:text-white mb-4">
                Frequently Asked Questions
              </h2>
              <FAQAccordion items={article.faqs} />
            </section>
          )}
        </div>
      )}

      {/* Related Tools */}
      {relatedTools.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-display font-bold text-[#171717] dark:text-white mb-4">
            Use the Related Calculators
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedTools.map((tool) => (
              <Link
                key={tool.slug}
                to={`/tools/${tool.slug}`}
                className="rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-800 p-5 hover:border-[#DC2626]/40 transition-colors flex items-center justify-between gap-4"
              >
                <div>
                  <h3 className="font-display font-bold text-base text-[#171717] dark:text-white">
                    {tool.name}
                  </h3>
                  <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2">
                    {tool.shortDescription}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#DC2626] shrink-0" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="mt-10 pt-8 border-t border-neutral-200 dark:border-neutral-800">
          <h2 className="text-lg font-display font-bold text-[#171717] dark:text-white mb-4">
            More Guides in the Pipeline
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                to={`/articles/${rel.slug}`}
                className="rounded-xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-800 p-4 hover:border-[#DC2626]/40 transition-colors"
              >
                <p className="text-xs text-[#DC2626] font-semibold">{rel.category}</p>
                <p className="mt-1 font-display font-bold text-sm text-[#171717] dark:text-white">
                  {rel.title}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
