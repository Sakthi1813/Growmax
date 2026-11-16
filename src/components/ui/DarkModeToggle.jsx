import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';

export default function DarkModeToggle({ className = '', showLabel = false }) {
  const { dark, toggle } = useTheme();

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <button
        onClick={toggle}
        type="button"
        title={dark ? 'Switch to Light Theme' : 'Switch to Gradient Dark Theme'}
        aria-label={dark ? 'Switch to Light Theme' : 'Switch to Gradient Dark Theme'}
        className={`relative w-14 h-7 rounded-full flex items-center transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-pharma cursor-pointer ${
          dark
            ? 'bg-gradient-to-r from-pharma to-teal-600 shadow-[0_0_14px_rgba(0,160,100,0.55)] border border-emerald-400/40'
            : 'bg-gray-200 border border-gray-300 shadow-inner'
        }`}
      >
        {/* Track icons */}
        <Sun
          size={13}
          className={`absolute left-1.5 transition-all duration-300 ${
            dark ? 'opacity-0 scale-50' : 'opacity-80 text-amber-500 scale-100'
          }`}
        />
        <Moon
          size={13}
          className={`absolute right-1.5 transition-all duration-300 ${
            dark ? 'opacity-90 text-white scale-100' : 'opacity-0 scale-50'
          }`}
        />

        {/* Sliding Thumb */}
        <span
          className={`absolute top-0.5 w-6 h-6 rounded-full shadow-md transition-all duration-300 flex items-center justify-center ${
            dark
              ? 'translate-x-7 bg-[#060B14] text-emerald-400 shadow-[0_2px_8px_rgba(0,0,0,0.6)]'
              : 'translate-x-0.5 bg-white text-amber-500'
          }`}
        >
          {dark ? (
            <Moon size={12} className="text-emerald-400" />
          ) : (
            <Sun size={12} className="text-amber-500" />
          )}
        </span>
      </button>

      {showLabel && (
        <span className="text-xs font-semibold text-muted dark:text-gray-300 select-none">
          {dark ? 'Dark' : 'Light'}
        </span>
      )}
    </div>
  );
}
