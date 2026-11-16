import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram, Dna } from 'lucide-react';
import siteConfig from '../../data/siteConfig';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-[#020B17] via-[#041224] to-[#021410] text-white relative overflow-hidden border-t border-emerald-500/20">
      {/* Faint molecular SVG pattern background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.06]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="mol-pattern-footer" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="3" fill="#00A064" />
              <circle cx="60" cy="10" r="2.5" fill="#0EA5E9" />
              <circle cx="100" cy="30" r="3" fill="#10B981" />
              <circle cx="40" cy="60" r="2" fill="#00A064" />
              <circle cx="80" cy="70" r="3" fill="#0EA5E9" />
              <circle cx="10" cy="90" r="2.5" fill="#10B981" />
              <circle cx="60" cy="100" r="2" fill="#00A064" />
              <circle cx="110" cy="90" r="2.5" fill="#0EA5E9" />
              <line x1="20" y1="20" x2="60" y2="10" stroke="#00A064" strokeWidth="0.8" />
              <line x1="60" y1="10" x2="100" y2="30" stroke="#0EA5E9" strokeWidth="0.8" />
              <line x1="20" y1="20" x2="40" y2="60" stroke="#10B981" strokeWidth="0.8" />
              <line x1="40" y1="60" x2="80" y2="70" stroke="#00A064" strokeWidth="0.8" />
              <line x1="100" y1="30" x2="80" y2="70" stroke="#0EA5E9" strokeWidth="0.8" />
              <line x1="10" y1="90" x2="40" y2="60" stroke="#10B981" strokeWidth="0.8" />
              <line x1="10" y1="90" x2="60" y2="100" stroke="#00A064" strokeWidth="0.8" />
              <line x1="60" y1="100" x2="110" y2="90" stroke="#0EA5E9" strokeWidth="0.8" />
              <line x1="80" y1="70" x2="110" y2="90" stroke="#10B981" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#mol-pattern-footer)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Column 1: Brand Pitch */}
          <div className="md:col-span-5">
            <Link to="/" className="flex items-center gap-2.5 mb-4 group">
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="shrink-0"
              >
                <polygon
                  points="16,2 28,9 28,23 16,30 4,23 4,9"
                  stroke="#00A064"
                  strokeWidth="2"
                  fill="none"
                />
                <polygon
                  points="16,8 22,12 22,20 16,24 10,20 10,12"
                  stroke="#00A064"
                  strokeWidth="1.5"
                  fill="#00A064"
                  fillOpacity="0.18"
                />
                <circle cx="16" cy="16" r="2.5" fill="#00A064" />
              </svg>
              <span className="text-white font-extrabold text-2xl tracking-tight">
                Grow<span className="text-pharma">Max</span>
              </span>
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed max-w-sm">
              Empowering drug discovery investigators with HPC-grade molecular dynamics (50–500 ns), high-throughput virtual docking, MM-GBSA binding free energies, and manuscript-ready analytical reports.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
              <Dna size={14} />
              <span>GROMACS &amp; AMBER HPC Infrastructure</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-white font-bold text-base mb-4 tracking-wide">Solutions &amp; Pages</h3>
            <ul className="space-y-2.5">
              {siteConfig.navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-emerald-400 transition-colors duration-200 text-sm font-medium"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/pricing"
                  className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors duration-200 text-sm"
                >
                  View Live Price List (₹ / $ / €)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="md:col-span-4">
            <h3 className="text-white font-bold text-base mb-4 tracking-wide">Scientific Headquarters</h3>
            <ul className="space-y-3.5">
              {siteConfig.contact?.email && (
                <li className="flex items-start gap-3">
                  <Mail size={17} className="text-pharma mt-0.5 shrink-0" />
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-gray-300 hover:text-emerald-400 transition-colors duration-200 text-sm"
                  >
                    {siteConfig.contact.email}
                  </a>
                </li>
              )}
              {siteConfig.contact?.phone && (
                <li className="flex items-start gap-3">
                  <Phone size={17} className="text-pharma mt-0.5 shrink-0" />
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="text-gray-300 hover:text-emerald-400 transition-colors duration-200 text-sm"
                  >
                    {siteConfig.contact.phone}
                  </a>
                </li>
              )}
              {siteConfig.contact?.address && (
                <li className="flex items-start gap-3">
                  <MapPin size={17} className="text-pharma mt-0.5 shrink-0" />
                  <span className="text-gray-300 text-sm leading-relaxed">
                    {siteConfig.contact.address}
                  </span>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Social Icons Row */}
        <div className="flex justify-center gap-4 mt-12 pt-8 border-t border-white/10">
          <a
            href={siteConfig.social?.linkedin || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-pharma border border-white/10 flex items-center justify-center transition-all duration-200"
            aria-label="LinkedIn"
          >
            <Linkedin size={17} />
          </a>
          <a
            href={siteConfig.social?.twitter || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-pharma border border-white/10 flex items-center justify-center transition-all duration-200"
            aria-label="Twitter"
          >
            <Twitter size={17} />
          </a>
          <a
            href={siteConfig.social?.facebook || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-pharma border border-white/10 flex items-center justify-center transition-all duration-200"
            aria-label="Facebook"
          >
            <Facebook size={17} />
          </a>
          <a
            href={siteConfig.social?.instagram || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-pharma border border-white/10 flex items-center justify-center transition-all duration-200"
            aria-label="Instagram"
          >
            <Instagram size={17} />
          </a>
        </div>

        {/* Copyright */}
        <div className="mt-8 text-center">
          <p className="text-gray-400 text-xs">
            &copy; {new Date().getFullYear()} GrowMax Discovery Inc. All computational deliverables governed by mutual CDA/NDA agreements.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
