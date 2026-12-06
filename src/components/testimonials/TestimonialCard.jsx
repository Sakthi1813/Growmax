import React from 'react';
import { Star, Quote, Calendar } from 'lucide-react';

const TestimonialCard = ({ testimonial }) => {
  const { name, role, institution, quote, tag, rating = 5, createdAt } = testimonial;

  const getInitials = (fullName) => {
    const parts = (fullName || 'U').trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return parts[0][0].toUpperCase();
  };

  const formattedDate = createdAt
    ? new Date(createdAt).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
    : null;

  const numericRating = Math.min(5, Math.max(1, Number(rating) || 5));

  return (
    <div className="relative group h-full rounded-2xl p-6 md:p-7 flex flex-col justify-between transition-all duration-300 backdrop-blur-xl bg-white/85 dark:bg-[#0C1527]/90 border border-emerald-900/10 dark:border-emerald-500/20 shadow-lg dark:shadow-[0_12px_35px_rgba(0,0,0,0.5)] hover:border-pharma/60 dark:hover:border-pharma/60 hover:shadow-2xl hover:shadow-pharma/15 dark:hover:shadow-pharma/20 hover:-translate-y-1">
      {/* Subtle top gradient glow line */}
      <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-pharma/40 dark:via-pharma/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Top Header: Service Tag & Date */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-4 flex-wrap">
          {tag && (
            <span className="text-[11px] font-semibold tracking-wide uppercase px-2.5 py-1 rounded-full bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20">
              {tag}
            </span>
          )}
          {formattedDate && (
            <span className="inline-flex items-center gap-1 text-[11px] text-muted dark:text-gray-400">
              <Calendar size={11} />
              {formattedDate}
            </span>
          )}
        </div>

        {/* Dynamic Star Rating */}
        <div className="flex items-center gap-1 mb-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={16}
              className={
                i < numericRating
                  ? 'fill-amber-400 text-amber-400 drop-shadow-[0_1px_4px_rgba(251,191,36,0.4)]'
                  : 'text-gray-300 dark:text-gray-600'
              }
            />
          ))}
          <span className="ml-2 text-xs font-bold text-gray-700 dark:text-gray-300">
            {numericRating.toFixed(1)}
          </span>
        </div>

        {/* Quote with Decorative Icon */}
        <div className="relative mb-6">
          <Quote
            size={28}
            className="text-pharma/20 dark:text-pharma/30 absolute -top-2 -left-1 pointer-events-none transform -scale-x-100"
          />
          <p className="text-ink/90 dark:text-gray-200 text-sm md:text-[15px] italic leading-relaxed pt-3 relative z-10">
            &ldquo;{quote}&rdquo;
          </p>
        </div>
      </div>

      {/* Author Footer */}
      <div className="pt-4 border-t border-gray-150 dark:border-white/10 flex items-center gap-3 mt-auto">
        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-pharma via-teal-500 to-sky-600 text-white flex items-center justify-center font-bold text-sm shadow-md shadow-pharma/25 shrink-0">
          {getInitials(name)}
        </div>
        <div className="min-w-0">
          <h4 className="font-bold text-navy dark:text-white text-sm leading-tight truncate">
            {name}
          </h4>
          {role && (
            <p className="text-muted dark:text-gray-400 text-xs mt-0.5 leading-snug truncate">
              {role}
            </p>
          )}
          {institution && (
            <p className="text-pharma dark:text-emerald-400 text-[11px] font-medium mt-0.5 truncate">
              {institution}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
