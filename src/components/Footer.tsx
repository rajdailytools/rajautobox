import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SITE_CONFIG } from '../data/siteConfig';
import { CATEGORIES } from '../data/categories';
import { getPopularTools } from '../data/tools';

export function Footer() {
  const featuredCategories = CATEGORIES.slice(0, 6);
  const popularTools = getPopularTools().slice(0, 6);

  return (
    <footer className="mt-20 border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141519]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column (Exact RajToolBox Screenshot 4 Footer Layout) */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="RajAutoBox.online Home">
              <BrandLogo />
            </Link>
            <p className="text-sm font-medium text-neutral-600 dark:text-neutral-300">
              “{SITE_CONFIG.tagline}”
            </p>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-sm">
              Free, fast, and privacy-focused online automotive calculators for car owners, bike
              riders, vehicle buyers, and transport planners. Every calculation runs locally in your
              browser.
            </p>
            <div className="pt-2 space-y-2.5 text-sm">
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="flex items-center gap-2.5 text-neutral-700 dark:text-neutral-300 hover:text-[#DC2626] dark:hover:text-[#F87171] underline underline-offset-4"
              >
                <Mail className="w-4 h-4 text-[#DC2626] shrink-0" />
                {SITE_CONFIG.contactEmail}
              </a>
              <p className="flex items-center gap-2.5 text-neutral-600 dark:text-neutral-400">
                <ShieldCheck className="w-4 h-4 text-[#F97316] shrink-0" />
                <span>
                  Founder: <strong className="font-semibold text-neutral-800 dark:text-neutral-200">{SITE_CONFIG.founder}</strong> · {SITE_CONFIG.parentBrand}
                </span>
              </p>
            </div>
          </div>

          {/* Categories Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-display font-bold tracking-widest uppercase text-[#DC2626] dark:text-[#F87171] mb-4">
              Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {featuredCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/categories/${cat.slug}`}
                    className="text-neutral-600 dark:text-neutral-400 hover:text-[#DC2626] dark:hover:text-white transition-colors"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-1 font-semibold text-[#DC2626] dark:text-[#F87171] hover:underline"
                >
                  View All Categories <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Tools Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-display font-bold tracking-widest uppercase text-[#DC2626] dark:text-[#F87171] mb-4">
              Popular Tools
            </h3>
            <ul className="space-y-2.5 text-sm">
              {popularTools.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    to={`/tools/${tool.slug}`}
                    className="text-neutral-600 dark:text-neutral-400 hover:text-[#DC2626] dark:hover:text-white transition-colors"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-1 font-semibold text-[#DC2626] dark:text-[#F87171] hover:underline"
                >
                  Explore All Tools <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Trust Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-display font-bold tracking-widest uppercase text-[#DC2626] dark:text-[#F87171] mb-4">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/articles" className="text-neutral-600 dark:text-neutral-400 hover:text-[#DC2626] dark:hover:text-white transition-colors">
                  Articles &amp; Guides
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-neutral-600 dark:text-neutral-400 hover:text-[#DC2626] dark:hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-neutral-600 dark:text-neutral-400 hover:text-[#DC2626] dark:hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-neutral-600 dark:text-neutral-400 hover:text-[#DC2626] dark:hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="text-neutral-600 dark:text-neutral-400 hover:text-[#DC2626] dark:hover:text-white transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="text-neutral-600 dark:text-neutral-400 hover:text-[#DC2626] dark:hover:text-white transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  className="text-neutral-600 dark:text-neutral-400 hover:text-[#DC2626] dark:hover:text-white transition-colors"
                >
                  XML Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Calculation Estimate Disclaimer */}
        <div className="mt-12 pt-6 border-t border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-500 dark:text-neutral-400">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name} · Part of {SITE_CONFIG.parentBrand} ·
            Founded by {SITE_CONFIG.founder}.
          </p>
          <p className="max-w-xl sm:text-right">
            All vehicle calculations are estimates derived from user inputs and are not official
            manufacturer specifications, insurance quotes, or financial advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
