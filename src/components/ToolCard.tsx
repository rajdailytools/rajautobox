import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark } from 'lucide-react';
import type { AutomotiveTool } from '../data/tools';
import { CategoryIcon } from './CategoryIcon';

interface ToolCardProps {
  tool: AutomotiveTool;
  bookmarked: boolean;
  onToggleBookmark: (slug: string) => void;
}

export function ToolCard({ tool, bookmarked, onToggleBookmark }: ToolCardProps) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200/90 dark:border-neutral-800 p-5 sm:p-6 transition-all duration-200 hover:border-[#DC2626]/40 hover:shadow-md dark:hover:shadow-black/30">
      <div>
        {/* Top Row: Icon Box Left | Category Label & Bookmark Right (Exact RajToolBox card layout) */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-red-50 dark:bg-[#DC2626]/15 text-[#DC2626] dark:text-[#F87171] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
            <CategoryIcon name={tool.icon} className="w-5 h-5" />
          </div>
          <div className="flex items-center gap-2.5">
            <Link
              to={`/categories/${tool.primaryCategorySlug}`}
              className="text-xs font-semibold text-[#DC2626] dark:text-[#F87171] hover:underline whitespace-nowrap"
            >
              {tool.categoryLabel}
            </Link>
            <button
              type="button"
              onClick={() => onToggleBookmark(tool.slug)}
              aria-label={bookmarked ? `Remove ${tool.name} from bookmarks` : `Bookmark ${tool.name}`}
              aria-pressed={bookmarked}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                bookmarked
                  ? 'text-[#DC2626] bg-red-50 dark:bg-[#DC2626]/15'
                  : 'text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Title & Description */}
        <h3 className="text-lg font-display font-bold text-[#171717] dark:text-white leading-snug group-hover:text-[#DC2626] dark:group-hover:text-[#F87171] transition-colors">
          <Link to={`/tools/${tool.slug}`} className="focus:outline-none">
            {tool.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-2">
          {tool.shortDescription}
        </p>
      </div>

      {/* Bottom Footer Divider + Action Row */}
      <div className="mt-5 pt-4 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between gap-2">
        <Link
          to={`/tools/${tool.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DC2626] dark:text-[#F87171] hover:gap-2.5 transition-all whitespace-nowrap"
        >
          Open Tool
          <ArrowRight className="w-4 h-4" />
        </Link>
        <span className="text-[11px] font-semibold tracking-wider uppercase text-neutral-400 dark:text-neutral-500 whitespace-nowrap">
          100% Free
        </span>
      </div>
    </article>
  );
}
