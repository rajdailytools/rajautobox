import React, { useState } from 'react';
import { Check, Copy, RotateCcw, Sparkles, AlertCircle } from 'lucide-react';

export type CurrencyCode = 'INR' | 'USD' | 'EUR' | 'GBP';

export const CURRENCIES: Record<CurrencyCode, { symbol: string; locale: string; label: string }> = {
  INR: { symbol: '₹', locale: 'en-IN', label: 'INR (₹)' },
  USD: { symbol: '$', locale: 'en-US', label: 'USD ($)' },
  EUR: { symbol: '€', locale: 'de-DE', label: 'EUR (€)' },
  GBP: { symbol: '£', locale: 'en-GB', label: 'GBP (£)' },
};

export function formatMoney(amount: number, currency: CurrencyCode, decimals = 2): string {
  if (!Number.isFinite(amount)) return `${CURRENCIES[currency].symbol}0`;
  const { symbol, locale } = CURRENCIES[currency];
  const absFormatted = Math.abs(amount).toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return `${amount < 0 ? '-' : ''}${symbol}${absFormatted}`;
}

export function formatNum(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return '0';
  return value.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function parsePositive(val: string): number {
  const n = Number(val);
  return Number.isFinite(n) ? n : NaN;
}

export function CurrencySelect({
  value,
  onChange,
}: {
  value: CurrencyCode;
  onChange: (c: CurrencyCode) => void;
}) {
  return (
    <div className="inline-flex items-center rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 p-0.5">
      {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => onChange(code)}
          className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            value === code
              ? 'bg-[#DC2626] text-white'
              : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
          }`}
        >
          {CURRENCIES[code].symbol} {code}
        </button>
      ))}
    </div>
  );
}

export function FieldInput({
  id,
  label,
  value,
  onChange,
  unit,
  placeholder,
  min = 0,
  step = 'any',
  helper,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (val: string) => void;
  unit?: string;
  placeholder?: string;
  min?: number;
  step?: string;
  helper?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-sm font-semibold text-neutral-800 dark:text-neutral-200"
      >
        {label}
      </label>
      <div className="relative flex items-center">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          step={step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#101114] px-3.5 py-2.5 text-sm font-medium text-neutral-900 dark:text-white tabular-nums placeholder:text-neutral-400 focus:border-[#DC2626] focus:ring-2 focus:ring-[#DC2626]/20 transition-all"
        />
        {unit && (
          <span className="pointer-events-none absolute right-3 text-xs font-semibold text-neutral-500 dark:text-neutral-400">
            {unit}
          </span>
        )}
      </div>
      {helper && (
        <p className="text-xs text-neutral-500 dark:text-neutral-400">{helper}</p>
      )}
    </div>
  );
}

export function ActionToolbar({
  onLoadExample,
  onReset,
  copyText,
  currency,
  onCurrencyChange,
}: {
  onLoadExample: () => void;
  onReset: () => void;
  copyText?: string;
  currency?: CurrencyCode;
  onCurrencyChange?: (c: CurrencyCode) => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!copyText) return;
    try {
      await navigator.clipboard.writeText(copyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-neutral-200 dark:border-neutral-800">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onLoadExample}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-200 hover:border-[#DC2626] hover:text-[#DC2626] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#F97316]" />
          Load Example
        </button>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-200 hover:border-neutral-400 dark:hover:border-neutral-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Clear / Reset
        </button>
        {copyText && (
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#DC2626] text-white hover:bg-[#B91C1C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied Results' : 'Copy Results'}
          </button>
        )}
      </div>
      {currency && onCurrencyChange && (
        <CurrencySelect value={currency} onChange={onCurrencyChange} />
      )}
    </div>
  );
}

export function ValidationAlert({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-2.5 rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/30 p-3.5 text-sm text-red-700 dark:text-red-300"
    >
      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
      <span>{message}</span>
    </div>
  );
}

export function ResultCard({
  label,
  value,
  subtext,
  accent = false,
}: {
  label: string;
  value: string;
  subtext?: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-xl p-4 border transition-colors ${
        accent
          ? 'border-[#DC2626]/30 bg-red-50/70 dark:bg-[#DC2626]/10'
          : 'border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-[#101114]'
      }`}
    >
      <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">{label}</p>
      <p
        className={`mt-1 text-xl sm:text-2xl font-display font-bold tabular-nums tracking-tight ${
          accent ? 'text-[#DC2626] dark:text-[#F87171]' : 'text-neutral-900 dark:text-white'
        }`}
      >
        {value}
      </p>
      {subtext && (
        <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">{subtext}</p>
      )}
    </div>
  );
}

export function BreakdownBar({
  items,
}: {
  items: { label: string; amountLabel: string; percent: number; colorClass: string }[];
}) {
  return (
    <div className="space-y-3">
      <div className="h-3 w-full overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800 flex">
        {items
          .filter((i) => i.percent > 0)
          .map((item) => (
            <div
              key={item.label}
              className={`${item.colorClass} h-full transition-all duration-300`}
              style={{ width: `${Math.max(item.percent, 1)}%` }}
              title={`${item.label}: ${item.percent.toFixed(1)}%`}
            />
          ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between text-xs py-1 border-b border-neutral-100 dark:border-neutral-800/80"
          >
            <span className="flex items-center gap-2 text-neutral-700 dark:text-neutral-300 font-medium">
              <span className={`w-2.5 h-2.5 rounded-sm shrink-0 ${item.colorClass}`} />
              {item.label}
            </span>
            <span className="font-mono tabular-nums text-neutral-900 dark:text-white font-semibold">
              {item.amountLabel}{' '}
              <span className="text-neutral-400 font-normal">({item.percent.toFixed(1)}%)</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EstimateNotice({ text }: { text?: string }) {
  return (
    <p className="mt-4 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
      <strong className="font-semibold text-neutral-700 dark:text-neutral-300">Note: </strong>
      {text ||
        'Calculated values are transparent planning estimates based solely on your entered inputs and are not official manufacturer specifications, dealer quotes, or financial advice.'}
    </p>
  );
}
