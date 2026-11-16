import React from 'react';
import { Star, CheckCircle, Quote, Sparkles } from 'lucide-react';

const TestimonialCard = ({ testimonial }) => {
  const { name, role, institution, quote, tag, badge, avatar } = testimonial;

  const getInitials = (fullName) => {
    const parts = fullName.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return parts[0][0].toUpperCase();
  };

  return (
    <div className="relative group h-full rounded-2xl p-6 md:p-7 flex flex-col justify-between transition-all duration-300 backdrop-blur-xl bg-white/85 dark:bg-[#0C1527]/90 border border-emerald-900/10 dark:border-emerald-500/20 shadow-lg dark:shadow-[0_12px_35px_rgba(0,0,0,0.5)] hover:border-pharma/60 dark:hover:border-pharma/60 hover:shadow-2xl hover:shadow-pharma/15 dark:hover:shadow-pharma/20 hover:-translate-y-1">
      {/* Subtle top gradient glow line */}
      <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-pharma/40 dark:via-pharma/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Top Header: Badge & Tag */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-4 flex-wrap">
          {/* Verified Researcher Badge with Pulsing Beacon */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25">
            <span className="w-1.5 h-1.5 rounded-full bg-pharma animate-ping" />
            <CheckCircle size={12} className="text-pharma shrink-0" />
            <span>Verified Researcher</span>
          </div>

          {/* Service Tag */}
          {tag && (
            <span className="text-[11px] font-medium tracking-wide uppercase px-2.5 py-1 rounded-full bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20">
              {tag}
            </span>
          )}
        </div>

        {/* 5-Star Rating */}
        <div className="flex items-center gap-1 mb-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={16}
              className="fill-amber-400 text-amber-400 drop-shadow-[0_1px_4px_rgba(251,191,36,0.4)]"
            />
          ))}
          <span className="ml-2 text-xs font-bold text-gray-700 dark:text-gray-300">
            5.0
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
      <div className="pt-4 border-t border-gray-150 dark:border-white/10 flex items-center justify-between gap-3 mt-auto">
        <div className="flex items-center gap-3">
          {avatar ? (
            <img
              src={avatar}
              alt={name}
              className="w-11 h-11 rounded-full object-cover border-2 border-pharma/40"
            />
          ) : (
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-pharma via-teal-500 to-sky-600 text-white flex items-center justify-center font-bold text-sm shadow-md shadow-pharma/25 shrink-0">
              {getInitials(name)}
            </div>
          )}
          <div>
            <h4 className="font-bold text-navy dark:text-white text-sm leading-tight flex items-center gap-1">
              {name}
            </h4>
            <p className="text-muted dark:text-gray-400 text-xs mt-0.5 leading-snug">
              {role}
            </p>
            {institution && (
              <p className="text-pharma dark:text-emerald-400 text-[11px] font-medium mt-0.5">
                {institution}
              </p>
            )}
          </div>
        </div>

        {badge && (
          <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-2 py-1 rounded bg-pharma/10 text-pharma border border-pharma/20">
            <Sparkles size={10} />
            {badge}
          </span>
        )}
      </div>
    </div>
  );
};

export default TestimonialCard;
