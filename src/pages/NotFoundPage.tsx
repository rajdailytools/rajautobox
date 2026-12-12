import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { usePageSEO } from '../utils/seo';
import { SearchBar } from '../components/SearchBar';

export function NotFoundPage() {
  usePageSEO({
    title: '404 — Page Not Found | RajAutoBox.online',
    description: 'The requested page does not exist on RajAutoBox.online.',
    canonicalPath: '/404',
    noIndex: true,
  });

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
      <div className="w-14 h-14 rounded-2xl bg-red-50 dark:bg-[#DC2626]/15 text-[#DC2626] mx-auto flex items-center justify-center mb-5">
        <Compass className="w-7 h-7" />
      </div>
      <p className="text-xs font-mono font-bold uppercase tracking-widest text-[#DC2626]">
        Error 404
      </p>
      <h1 className="mt-2 text-3xl sm:text-4xl font-display font-extrabold text-[#171717] dark:text-white">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-lg mx-auto">
        The automotive tool, category, or page you requested could not be located. Search for a
        calculator below or return to the homepage.
      </p>

      <div className="mt-8">
        <SearchBar />
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Homepage
        </Link>
        <Link
          to="/tools"
          className="px-5 py-2.5 rounded-xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-700 text-sm font-semibold text-[#171717] dark:text-white hover:border-[#DC2626] transition-colors"
        >
          Explore All 18 Tools
        </Link>
      </div>
    </div>
  );
}
