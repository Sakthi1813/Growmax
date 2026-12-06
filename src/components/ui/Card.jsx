import React from 'react';

export default function Card({ children, className = '', hover = true, ...props }) {
  const hoverStyles = hover
    ? 'hover:shadow-2xl hover:-translate-y-1 hover:border-pharma/40 dark:hover:border-pharma/50 hover:shadow-pharma/10 dark:hover:shadow-pharma/15 transition-all duration-300'
    : '';

  return (
    <div
      {...props}
      className={`rounded-2xl transition-all duration-300 backdrop-blur-xl bg-white/80 dark:bg-[#0D1524]/80 border border-gray-200/80 dark:border-white/10 shadow-lg dark:shadow-[0_10px_30px_rgba(0,0,0,0.5)] overflow-hidden ${hoverStyles} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
