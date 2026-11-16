import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Linkedin, Twitter, Facebook, Instagram, Sparkles } from 'lucide-react';
import siteConfig from '../../data/siteConfig';
import DarkModeToggle from '../ui/DarkModeToggle';
import CurrencyToggle from '../ui/CurrencyToggle';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold tracking-wide transition-all duration-200
     ${
       isActive
         ? 'text-pharma dark:text-emerald-400 border-b-2 border-pharma dark:border-emerald-400 pb-1'
         : 'text-ink/80 dark:text-gray-300 hover:text-pharma dark:hover:text-emerald-400'
     }`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 backdrop-blur-xl ${
        scrolled
          ? 'bg-white/90 dark:bg-[#070E1C]/90 shadow-lg dark:shadow-[0_4px_25px_rgba(0,0,0,0.4)] border-b border-gray-200/70 dark:border-white/10'
          : 'bg-white/70 dark:bg-[#070E1C]/75 border-b border-gray-200/40 dark:border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">

          {/* ── Brand Logo ────────────────────────────────────────────── */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="relative flex items-center justify-center">
              <span className="absolute -inset-1 rounded-lg bg-gradient-to-r from-pharma to-sky-500 opacity-20 group-hover:opacity-40 blur transition duration-300" />
              <svg
                width="34"
                height="34"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="relative shrink-0 transform group-hover:scale-105 transition-transform duration-300"
              >
                {/* Hexagon Shell */}
                <polygon
                  points="16,2 28,9 28,23 16,30 4,23 4,9"
                  stroke="#00A064"
                  strokeWidth="2"
                  className="stroke-pharma dark:stroke-emerald-400"
                  fill="none"
                />
                {/* Inner Molecular Sub-network */}
                <polygon
                  points="16,8 22,12 22,20 16,24 10,20 10,12"
                  stroke="#0EA5E9"
                  strokeWidth="1.5"
                  fill="#00A064"
                  fillOpacity="0.15"
                />
                <circle cx="16" cy="16" r="3" fill="#00A064" className="animate-pulse" />
                <line x1="16" y1="13" x2="16" y2="8" stroke="#00A064" strokeWidth="1.2" />
                <line x1="18.5" y1="14.5" x2="22" y2="12" stroke="#0EA5E9" strokeWidth="1.2" />
                <line x1="18.5" y1="17.5" x2="22" y2="20" stroke="#0EA5E9" strokeWidth="1.2" />
                <line x1="16" y1="19" x2="16" y2="24" stroke="#00A064" strokeWidth="1.2" />
                <line x1="13.5" y1="17.5" x2="10" y2="20" stroke="#0EA5E9" strokeWidth="1.2" />
                <line x1="13.5" y1="14.5" x2="10" y2="12" stroke="#0EA5E9" strokeWidth="1.2" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-navy dark:text-white font-extrabold text-xl tracking-tight">
                  Grow<span className="text-pharma dark:text-emerald-400">Max</span>
                </span>
                <span className="hidden sm:inline-flex text-[9px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded bg-pharma/10 text-pharma dark:text-emerald-400 border border-pharma/20">
                  Biopharma
                </span>
              </div>
              <p className="text-[10px] text-muted dark:text-gray-400 tracking-wider hidden sm:block -mt-0.5">
                Computational Discovery
              </p>
            </div>
          </Link>

          {/* ── Desktop Navigation Links ────────────────────────────────── */}
          <nav className="hidden lg:flex items-center gap-7">
            {siteConfig.navLinks.map((link) => (
              <NavLink key={link.path} to={link.path} className={navLinkClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* ── Top-Right Corner Controls: Theme & Currency ───────────────── */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Quick Currency Selector */}
            <CurrencyToggle compact />

            {/* Light / Dark Mode Toggle */}
            <DarkModeToggle showLabel />

            {/* Contact Action Button */}
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-gradient-to-r from-pharma to-teal-600 hover:from-pharma-dark hover:to-teal-700 text-white shadow-md shadow-pharma/25 hover:shadow-pharma/40 transition-all duration-300"
            >
              <Sparkles size={13} />
              <span>Request Quote</span>
            </Link>
          </div>

          {/* ── Mobile Header Controls ───────────────────────────────────── */}
          <div className="lg:hidden flex items-center gap-2 sm:gap-3">
            <CurrencyToggle compact />
            <DarkModeToggle />
            <button
              className="p-2 rounded-lg text-ink dark:text-gray-200 hover:text-pharma dark:hover:text-emerald-400 transition-colors"
              onClick={() => setMobileMenuOpen((p) => !p)}
              aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile Menu Dropdown ───────────────────────────────────────── */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="bg-white/95 dark:bg-[#0A1220]/95 backdrop-blur-xl border-t border-gray-200 dark:border-white/10 px-5 py-4 space-y-3">
          {siteConfig.navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `block py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-pharma dark:text-emerald-400'
                    : 'text-ink dark:text-gray-300 hover:text-pharma dark:hover:text-emerald-400'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          <div className="pt-3 border-t border-gray-200 dark:border-white/10 flex items-center justify-between">
            <Link
              to="/contact"
              className="w-full text-center py-2.5 rounded-full text-xs font-bold bg-pharma text-white shadow-md shadow-pharma/30"
            >
              Request Quote
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
