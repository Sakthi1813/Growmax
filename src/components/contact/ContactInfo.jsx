import React from 'react';
import { Mail, Phone, MapPin, Clock, Linkedin, Twitter, Facebook, Instagram } from 'lucide-react';
import siteConfig from '../../data/siteConfig';

const infoItems = [
  { icon: Mail, text: siteConfig.email, href: `mailto:${siteConfig.email}`, label: 'Direct Enquiry' },
  { icon: Phone, text: siteConfig.phone, href: `tel:${siteConfig.phone}`, label: 'Biophysics Hotline' },
  { icon: MapPin, text: siteConfig.address, href: null, label: 'Computational Hub' },
  { icon: Clock, text: siteConfig.workingHours, href: null, label: 'Operating Schedule' },
];

const socialLinks = [
  { icon: Linkedin, label: 'LinkedIn', href: siteConfig.socials?.linkedin || '#' },
  { icon: Twitter, label: 'Twitter', href: siteConfig.socials?.twitter || '#' },
  { icon: Facebook, label: 'Facebook', href: siteConfig.socials?.facebook || '#' },
  { icon: Instagram, label: 'Instagram', href: siteConfig.socials?.instagram || '#' },
];

export default function ContactInfo() {
  return (
    <div className="bg-gradient-to-br from-[#031D3C] via-[#05294E] to-[#04281E] text-white rounded-3xl p-8 sm:p-10 h-full shadow-2xl border border-emerald-500/30 flex flex-col justify-between relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-pharma/25 blur-3xl pointer-events-none" />

      <div className="relative z-10">
        <div className="w-14 h-1.5 bg-gradient-to-r from-pharma via-teal-300 to-sky-400 rounded-full mb-6" />
        <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">Get in Touch</h3>
        <p className="text-gray-300 text-sm mb-8 leading-relaxed">
          Discuss targets, force field selection, or simulation timelines directly with our computational team.
        </p>

        <div className="space-y-6">
          {infoItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-white/10 dark:bg-emerald-400/10 border border-white/15 dark:border-emerald-500/25 flex items-center justify-center shrink-0 text-emerald-400 shadow-sm">
                  <Icon className="w-5 h-5 text-emerald-300" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-gray-200 hover:text-white text-sm font-medium transition-colors duration-200"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span className="text-gray-200 text-sm font-medium leading-relaxed block">
                      {item.text}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="pt-8 mt-8 border-t border-white/15 relative z-10">
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-300 mb-4">
          Biopharma Networks &amp; Updates
        </h4>
        <div className="flex gap-3">
          {socialLinks.map((item, idx) => {
            const Icon = item.icon;
            return (
              <a
                key={idx}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-pharma border border-white/15 hover:border-pharma transition-all duration-300 flex items-center justify-center text-white hover:scale-110 transform shadow"
              >
                <Icon className="w-4 h-4" />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
