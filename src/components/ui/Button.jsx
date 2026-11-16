import React from 'react';
import { Link } from 'react-router-dom';

const variantStyles = {
  primary:
    'bg-gradient-to-r from-pharma to-teal-600 hover:from-pharma-dark hover:to-teal-700 text-white shadow-md shadow-pharma/25 hover:shadow-xl hover:shadow-pharma/40 hover:-translate-y-0.5 transition-all duration-300',
  outline:
    'border-2 border-pharma text-pharma hover:bg-pharma hover:text-white dark:border-emerald-400 dark:text-emerald-400 dark:hover:bg-pharma dark:hover:text-white hover:-translate-y-0.5 transition-all duration-300',
  secondary:
    'bg-white/10 dark:bg-white/10 hover:bg-white/20 text-ink dark:text-white border border-gray-200 dark:border-white/20 backdrop-blur-md transition-all duration-300',
};

const baseStyles =
  'rounded-full px-6 py-3 font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer';

export default function Button({
  variant = 'primary',
  children,
  className = '',
  to,
  ...rest
}) {
  const classes = `${baseStyles} ${variantStyles[variant] || variantStyles.primary} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
