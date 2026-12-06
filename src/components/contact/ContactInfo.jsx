import React from 'react';
import { Mail, Phone, Clock } from 'lucide-react';
import siteConfig from '../../data/siteConfig';

const WhatsAppIcon = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.457h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const whatsappNumber = siteConfig.whatsapp?.phoneNumber || '916374355102';
const whatsappDisplay = siteConfig.whatsapp?.displayNumber || '+91 63743 55102';
const whatsappGreeting = encodeURIComponent(
  siteConfig.whatsapp?.defaultWelcomeMessage || 'Hello GrowMax! I would like to enquire about your services.'
);

const infoItems = [
  {
    icon: WhatsAppIcon,
    text: whatsappDisplay,
    href: `https://wa.me/${whatsappNumber}?text=${whatsappGreeting}`,
    label: 'WhatsApp Direct Enquiry',
    highlight: true,
  },
  {
    icon: Mail,
    text: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    label: 'Email Support',
  },
  {
    icon: Phone,
    text: siteConfig.phone,
    href: `tel:+${whatsappNumber}`,
    label: 'Phone Contact',
  },
  {
    icon: Clock,
    text: '100 ns: Up to 2 days • 200 ns: Up to 3 days • 300 ns: Up to 5 days',
    href: null,
    label: 'MD Delivery Timelines',
  },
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
          Discuss targets, MD simulation durations (50–500 ns), docking libraries, or custom study protocols directly via WhatsApp or email.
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
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-gray-200 hover:text-white text-sm font-medium transition-colors duration-200 inline-flex items-center gap-2 flex-wrap"
                    >
                      <span>{item.text}</span>
                      {item.highlight && (
                        <span className="text-[10px] bg-[#25D366]/20 text-emerald-400 px-2 py-0.5 rounded-full font-bold border border-[#25D366]/40 tracking-wide uppercase">
                          Instant Chat
                        </span>
                      )}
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

      {/* Included plots notice */}
      <div className="pt-6 mt-8 border-t border-white/15 relative z-10">
        <p className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">
          Included in Every MD Run
        </p>
        <p className="text-xs text-gray-300 leading-relaxed">
          RMSD, RMSF, H-Bond (HB) &amp; Rg plots + raw trajectory data are provided for all MD simulations. Extra charges apply for additional analyses or custom adjustments.
        </p>
      </div>
    </div>
  );
}
