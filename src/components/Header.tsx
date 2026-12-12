import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SearchBar } from './SearchBar';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const CALCULATOR_DROPDOWN_LINKS = [
  { label: 'Mileage Tools', to: '/categories/mileage-calculators' },
  { label: 'Fuel Calculators', to: '/categories/fuel-cost-calculators' },
  { label: 'Maintenance Tools', to: '/categories/maintenance-calculators' },
  { label: 'Vehicle Cost Tools', to: '/categories/vehicle-ownership-cost' },
  { label: 'All 15 Categories', to: '/categories' },
];

const ALL_MOBILE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'All Tools', to: '/tools' },
  { label: 'Car Tools', to: '/categories/car-calculators' },
  { label: 'Bike Tools', to: '/categories/bike-calculators' },
  { label: 'Mileage Tools', to: '/categories/mileage-calculators' },
  { label: 'Fuel Calculators', to: '/categories/fuel-cost-calculators' },
  { label: 'Maintenance Tools', to: '/categories/maintenance-calculators' },
  { label: 'Vehicle Cost Tools', to: '/categories/vehicle-ownership-cost' },
  { label: 'Articles', to: '/articles' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact Us', to: '/contact' },
];

export function Header({ isDark, onToggleTheme }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [calcMenuOpen, setCalcMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setCalcMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCalcMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setCalcMenuOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
      isActive
        ? 'text-[#DC2626] dark:text-[#F87171] font-semibold'
        : 'text-neutral-600 dark:text-neutral-300 hover:text-[#DC2626] dark:hover:text-white'
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-neutral-200/90 dark:border-neutral-800/90 bg-white/95 dark:bg-[#101114]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <Link to="/" aria-label="RajAutoBox.online Home" className="shrink-0">
            <BrandLogo />
          </Link>

          {/* Zone 2: Desktop Single-Line Navigation */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-6">
            <NavLink to="/" end className={linkClass}>
              Home
            </NavLink>
            <NavLink to="/tools" className={linkClass}>
              All Tools
            </NavLink>
            <NavLink to="/categories/car-calculators" className={linkClass}>
              Car Tools
            </NavLink>
            <NavLink to="/categories/bike-calculators" className={linkClass}>
              Bike Tools
            </NavLink>

            {/* Calculators Dropdown for Mileage, Fuel, Maintenance, Vehicle Cost */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setCalcMenuOpen((o) => !o)}
                aria-expanded={calcMenuOpen}
                className="inline-flex items-center gap-1 text-sm font-medium text-neutral-600 dark:text-neutral-300 hover:text-[#DC2626] dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Calculators
                <ChevronDown className={`w-4 h-4 transition-transform ${calcMenuOpen ? 'rotate-180' : ''}`} />
              </button>
              {calcMenuOpen && (
                <div className="absolute left-0 mt-3 w-56 rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-800 shadow-lg py-2 z-50">
                  {CALCULATOR_DROPDOWN_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="block px-4 py-2.5 text-sm font-medium text-neutral-700 dark:text-neutral-200 hover:bg-red-50 dark:hover:bg-[#DC2626]/10 hover:text-[#DC2626] dark:hover:text-[#F87171] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink to="/articles" className={linkClass}>
              Articles
            </NavLink>
            <NavLink to="/about" className={linkClass}>
              About Us
            </NavLink>
            <NavLink to="/contact" className={linkClass}>
              Contact Us
            </NavLink>
          </nav>

          {/* Zone 3: Exact RajToolBox Rounded Action Buttons (Search, Dark Mode, Mobile Menu) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Open tool search"
              className="w-10 h-10 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#181A1F] flex items-center justify-center text-[#DC2626] dark:text-[#F87171] hover:border-[#DC2626]/50 transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#181A1F] flex items-center justify-center text-[#DC2626] dark:text-[#F97316] hover:border-[#DC2626]/50 transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden w-10 h-10 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#181A1F] flex items-center justify-center text-[#171717] dark:text-white hover:border-[#DC2626]/50 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="lg:hidden border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#101114] px-4 py-4 max-h-[80vh] overflow-y-auto"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {ALL_MOBILE_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-red-50 dark:bg-[#DC2626]/15 text-[#DC2626] dark:text-[#F87171] font-semibold'
                        : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-900'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Global Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#181A1F] border border-neutral-200 dark:border-neutral-800 p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <p className="font-display font-bold text-base text-[#171717] dark:text-white">
                Search Automotive Tools
              </p>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search modal"
                className="p-1.5 rounded-lg text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <SearchBar autoFocus onSelectComplete={() => setSearchOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
