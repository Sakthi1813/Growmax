import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Sparkles } from 'lucide-react';
import { useCurrency } from '../../hooks/useCurrency';
import { currencySymbols } from '../../data/pricing';

const PricingCard = ({ tier, plan }) => {
  const currentTier = tier || plan || {};
  const { id, name, inrPrice, usdPrice, eurPrice, period, description, features, popular } = currentTier;
  const { currency } = useCurrency();
  const symbol = currencySymbols[currency] || '₹';

  let displayPrice;
  if (currency === 'INR') {
    displayPrice = inrPrice ? inrPrice.toLocaleString('en-IN') : 'Custom';
  } else if (currency === 'USD') {
    displayPrice = usdPrice ? usdPrice.toLocaleString('en-US') : 'Custom';
  } else {
    // EUR
    displayPrice = eurPrice ? eurPrice.toLocaleString('en-US') : 'Custom';
  }

  const displayPeriod = period ? String(period).replace(/^\//, '') : 'project';

  return (
    <div
      className={`rounded-2xl p-8 text-center flex flex-col h-full transition-all duration-300 backdrop-blur-xl ${
        popular
          ? 'bg-white/95 dark:bg-[#0E182A]/95 border-2 border-pharma dark:border-emerald-400 shadow-2xl shadow-pharma/20 relative lg:scale-105 z-10'
          : 'bg-white/80 dark:bg-[#0C1423]/80 border border-gray-200/80 dark:border-white/10 shadow-lg dark:shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:shadow-2xl hover:border-pharma/50 hover:-translate-y-1'
      }`}
    >
      {/* Most Popular Badge */}
      {popular && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-pharma to-teal-600 text-white text-xs px-4 py-1 rounded-full font-bold uppercase tracking-wider whitespace-nowrap shadow-lg shadow-pharma/35 flex items-center gap-1.5">
          <Sparkles size={12} />
          Most Popular
        </span>
      )}

      {/* Plan Name */}
      <h3 className="text-2xl font-bold text-navy dark:text-white tracking-tight">{name}</h3>

      {/* Price */}
      <div className="mt-4 flex items-baseline justify-center gap-1">
        {displayPrice !== 'Custom' ? (
          <>
            <span className="text-2xl text-pharma dark:text-emerald-400 font-bold">{symbol}</span>
            <span className="text-5xl font-extrabold text-navy dark:text-white tracking-tight">{displayPrice}</span>
            {displayPeriod && (
              <span className="text-muted dark:text-gray-400 text-sm ml-1.5">/{displayPeriod}</span>
            )}
          </>
        ) : (
          <span className="text-4xl font-extrabold text-navy dark:text-white">Custom Quote</span>
        )}
      </div>

      {/* Description */}
      <p className="text-muted dark:text-gray-300 text-sm mt-3 mb-8 leading-relaxed">{description}</p>

      {/* Feature List */}
      <ul className="space-y-3.5 text-left flex-1 border-t border-gray-150 dark:border-white/10 pt-6">
        {features &&
          features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-emerald-500/10 dark:bg-emerald-400/15 flex items-center justify-center shrink-0 mt-0.5">
                <Check size={13} className="text-pharma dark:text-emerald-400 font-bold" />
              </div>
              <span className="text-ink/90 dark:text-gray-200 text-sm leading-snug">{feature}</span>
            </li>
          ))}
      </ul>

      {/* CTA Button */}
      <Link
        to={`/contact?plan=${id}`}
        className={`block w-full mt-8 py-3.5 px-6 rounded-full font-bold text-sm text-center transition-all duration-300 ${
          popular
            ? 'bg-gradient-to-r from-pharma to-teal-600 text-white shadow-lg shadow-pharma/30 hover:shadow-pharma/50 hover:-translate-y-0.5'
            : 'border-2 border-pharma text-pharma dark:border-emerald-400 dark:text-emerald-400 hover:bg-pharma hover:text-white dark:hover:bg-pharma dark:hover:text-white'
        }`}
      >
        Enquire Now
      </Link>
    </div>
  );
};

export default PricingCard;
