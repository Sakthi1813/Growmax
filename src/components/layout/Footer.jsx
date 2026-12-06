import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import siteConfig from '../../data/siteConfig';

const Footer = () => {
  const whatsappNumber = siteConfig.whatsapp?.phoneNumber || '916374355102';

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

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Column 1: Clean Brand Mark Only */}
          <div className="md:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <svg
                width="34"
                height="34"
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
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-4">
            <h3 className="text-white font-bold text-base mb-4 tracking-wide">Quick Links</h3>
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
                  Official Price List (₹ / $ / €)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Direct Contact */}
          <div className="md:col-span-4">
            <h3 className="text-white font-bold text-base mb-4 tracking-wide">Direct Contact</h3>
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
              {siteConfig.whatsapp?.phoneNumber && (
                <li className="flex items-start gap-3">
                  <span className="text-[#25D366] mt-0.5 shrink-0">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-[17px] h-[17px]">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.457h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </span>
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsapp.defaultWelcomeMessage || 'Hello GrowMax!')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-emerald-400 transition-colors duration-200 text-sm inline-flex items-center gap-2"
                  >
                    <span>{siteConfig.whatsapp.displayNumber || '+91 63743 55102'}</span>
                    <span className="text-[10px] bg-[#25D366]/20 text-[#25D366] px-1.5 py-0.5 rounded font-bold border border-[#25D366]/30">
                      WhatsApp
                    </span>
                  </a>
                </li>
              )}
              {siteConfig.contact?.phone && (
                <li className="flex items-start gap-3">
                  <Phone size={17} className="text-pharma mt-0.5 shrink-0" />
                  <a
                    href={`tel:+${whatsappNumber}`}
                    className="text-gray-300 hover:text-emerald-400 transition-colors duration-200 text-sm"
                  >
                    {siteConfig.contact.phone}
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-10 pt-6 border-t border-white/10 text-center">
          <p className="text-gray-400 text-xs">
            &copy; {new Date().getFullYear()} GrowMax. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
