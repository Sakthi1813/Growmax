import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function Accordion({ items = [] }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="w-full space-y-4">
      {items.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <div
            key={index}
            className={`rounded-2xl transition-all duration-300 backdrop-blur-xl border ${
              isOpen
                ? 'bg-white/90 dark:bg-[#0E1729]/90 border-pharma/50 dark:border-emerald-500/40 shadow-lg shadow-pharma/10'
                : 'bg-white/60 dark:bg-[#0A1220]/60 border-gray-200/80 dark:border-white/10 hover:border-pharma/30'
            }`}
          >
            <button
              type="button"
              className="w-full flex items-center justify-between p-5 sm:p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-pharma rounded-2xl cursor-pointer"
              aria-expanded={isOpen}
              onClick={() => toggle(index)}
            >
              <div className="flex items-center gap-3">
                <HelpCircle
                  size={18}
                  className={`shrink-0 transition-colors ${
                    isOpen ? 'text-pharma dark:text-emerald-400' : 'text-muted dark:text-gray-400'
                  }`}
                />
                <span className="font-bold text-navy dark:text-white text-base sm:text-lg">
                  {item.question}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-pharma dark:text-emerald-400 flex-shrink-0 ml-4 transition-transform duration-300 ${
                  isOpen ? 'rotate-180' : 'rotate-0'
                }`}
              />
            </button>
            <div
              className="overflow-hidden transition-all duration-300 px-5 sm:px-6"
              style={{
                maxHeight: isOpen ? '400px' : '0px',
                opacity: isOpen ? 1 : 0,
              }}
            >
              <div className="pb-5 pt-1 text-muted dark:text-gray-300 leading-relaxed text-sm sm:text-base border-t border-gray-150 dark:border-white/5">
                {item.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
