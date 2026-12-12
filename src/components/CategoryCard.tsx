import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { AutomotiveCategory } from '../data/categories';
import { CategoryIcon } from './CategoryIcon';

export function CategoryCard({
  category,
  toolCount,
}: {
  category: AutomotiveCategory;
  toolCount: number;
}) {
  return (
    <Link
      to={`/categories/${category.slug}`}
      className="group flex flex-col justify-between rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200/90 dark:border-neutral-800 p-5 transition-all duration-200 hover:border-[#DC2626]/40 hover:shadow-md dark:hover:shadow-black/30"
    >
      <div>
        <div className="flex items-start justify-between gap-2 mb-4">
          <div className="w-11 h-11 rounded-xl bg-red-50 dark:bg-[#DC2626]/15 text-[#DC2626] dark:text-[#F87171] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
            <CategoryIcon name={category.icon} className="w-5 h-5" />
          </div>
          <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 tabular-nums whitespace-nowrap pt-1">
            {toolCount} {toolCount === 1 ? 'Tool' : 'Tools'}
          </span>
        </div>

        <h3 className="text-base sm:text-lg font-display font-bold text-[#171717] dark:text-white leading-snug group-hover:text-[#DC2626] dark:group-hover:text-[#F87171] transition-colors">
          {category.title}
        </h3>
        <p className="mt-1.5 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-2">
          {category.description}
        </p>
      </div>

      <div className="mt-4 pt-3.5 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between text-sm font-semibold text-[#DC2626] dark:text-[#F87171]">
        <span>
          Browse {toolCount} {toolCount === 1 ? 'Tool' : 'Tools'}
        </span>
        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
