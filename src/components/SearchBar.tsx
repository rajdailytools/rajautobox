import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { searchTools } from '../data/tools';
import { CategoryIcon } from './CategoryIcon';

interface SearchBarProps {
  placeholder?: string;
  initialQuery?: string;
  onSelectComplete?: () => void;
  autoFocus?: boolean;
}

export function SearchBar({
  placeholder = 'Search 18 automotive tools (mileage, EMI, fuel, EV, tyres)...',
  initialQuery = '',
  onSelectComplete,
  autoFocus = false,
}: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const suggestions = useMemo(() => {
    if (!query.trim()) return [];
    return searchTools(query).slice(0, 6);
  }, [query]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpen(false);
    const trimmed = query.trim();
    navigate(trimmed ? `/tools?q=${encodeURIComponent(trimmed)}` : '/tools');
    onSelectComplete?.();
  };

  const handlePickTool = (slug: string) => {
    setOpen(false);
    setQuery('');
    navigate(`/tools/${slug}`);
    onSelectComplete?.();
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-2xl mx-auto">
      <form
        onSubmit={handleSubmit}
        role="search"
        className="flex items-center rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-700 p-1.5 shadow-sm focus-within:border-[#DC2626] focus-within:ring-4 focus-within:ring-[#DC2626]/10 transition-all"
      >
        <Search className="w-5 h-5 text-[#DC2626] ml-3 mr-2 shrink-0" aria-hidden="true" />
        <input
          type="search"
          value={query}
          autoFocus={autoFocus}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          placeholder={placeholder}
          aria-label="Search automotive tools"
          className="w-full bg-transparent py-2.5 px-1 text-sm sm:text-base text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="p-1.5 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <button
          type="submit"
          className="ml-1 px-5 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Search
        </button>
      </form>

      {/* Instant Search Suggestions Dropdown */}
      {open && query.trim().length > 0 && (
        <div className="absolute left-0 right-0 mt-2 z-40 rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-800 shadow-xl overflow-hidden text-left">
          {suggestions.length > 0 ? (
            <ul>
              {suggestions.map((tool) => (
                <li key={tool.slug} className="border-b last:border-b-0 border-neutral-100 dark:border-neutral-800">
                  <button
                    type="button"
                    onClick={() => handlePickTool(tool.slug)}
                    className="w-full flex items-center justify-between gap-3 px-4 py-3 hover:bg-neutral-50 dark:hover:bg-neutral-900/60 transition-colors text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-lg bg-red-50 dark:bg-[#DC2626]/15 text-[#DC2626] dark:text-[#F87171] flex items-center justify-center shrink-0">
                        <CategoryIcon name={tool.icon} className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-neutral-900 dark:text-white truncate">
                          {tool.name}
                        </p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                          {tool.categoryLabel} · {tool.vehicleTypes.join(' / ')}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-neutral-400 shrink-0" />
                  </button>
                </li>
              ))}
              <li className="bg-neutral-50 dark:bg-[#101114] px-4 py-2.5">
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="text-xs font-semibold text-[#DC2626] dark:text-[#F87171] hover:underline cursor-pointer"
                >
                  View all results for “{query.trim()}” →
                </button>
              </li>
            </ul>
          ) : (
            <div className="p-4 text-sm text-neutral-500 dark:text-neutral-400">
              No automotive tools matched “{query.trim()}”. Try searching for <strong>mileage</strong>,{' '}
              <strong>fuel</strong>, <strong>EMI</strong>, <strong>EV</strong>, or <strong>tyre</strong>.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
