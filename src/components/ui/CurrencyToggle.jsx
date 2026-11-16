import React from 'react';
import { useCurrency } from '../../hooks/useCurrency';

const currencies = [
  { code: 'INR', label: '₹ INR', short: '₹' },
  { code: 'USD', label: '$ USD', short: '$' },
  { code: 'EUR', label: '€ EUR', short: '€' },
];

export default function CurrencyToggle({ className = '', compact = false }) {
  const { currency, setCurrency } = useCurrency();

  return (
    <div
      role="group"
      aria-label="Currency Selector"
      className={`inline-flex items-center gap-1 rounded-full p-1 transition-all duration-300 backdrop-blur-md bg-white/80 dark:bg-[#111C30]/80 border border-gray-200 dark:border-white/10 shadow-sm ${className}`}
    >
      {currencies.map(({ code, label, short }) => {
        const isActive = currency === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setCurrency(code)}
            aria-pressed={isActive}
            className={`rounded-full font-bold transition-all duration-200 cursor-pointer ${
              compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-1 text-xs sm:text-sm'
            } ${
              isActive
                ? 'bg-gradient-to-r from-pharma to-teal-600 text-white shadow-md shadow-pharma/25'
                : 'text-muted dark:text-gray-400 hover:text-navy dark:hover:text-white'
            }`}
          >
            {compact ? short : label}
          </button>
        );
      })}
    </div>
  );
}
