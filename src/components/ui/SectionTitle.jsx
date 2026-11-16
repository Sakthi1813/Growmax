import React from 'react';

export default function SectionTitle({ title, subtitle, className = '' }) {
  return (
    <div className={`text-center ${className}`.trim()}>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy dark:text-white tracking-tight mb-3">
        {title}
      </h2>
      <div className="w-20 h-1.5 bg-gradient-to-r from-pharma via-teal-400 to-sky-500 mx-auto mb-4 rounded-full shadow-sm shadow-pharma/30" />
      {subtitle && (
        <p className="text-muted dark:text-gray-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
