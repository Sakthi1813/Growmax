import React from 'react';
import { motion } from 'framer-motion';
import {
  Target,
  Activity,
  Calculator,
  BarChart3,
  Mountain,
  FileText,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { useCurrency } from '../../hooks/useCurrency';

const iconMap = {
  Target,
  Activity,
  Calculator,
  BarChart3,
  Mountain,
  FileText,
};

const ServiceCard = ({ service, index, reversed }) => {
  const IconComponent = iconMap[service.icon] || Target;
  const { currency } = useCurrency();
  const activePricing = service.pricingByCurrency?.[currency] || service.pricing;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${
        reversed ? 'lg:flex-row-reverse' : ''
      }`}
    >
      {/* Left Side – Service Info */}
      <div className="lg:w-1/2">
        <div className="w-20 h-20 rounded-2xl bg-emerald-500/10 dark:bg-emerald-400/15 border border-emerald-500/20 flex items-center justify-center mb-5 shadow-sm">
          <IconComponent className="text-pharma dark:text-emerald-400" size={36} />
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-navy dark:text-white tracking-tight">
          {service.title}
        </h3>
        <p className="text-muted dark:text-gray-300 mt-3 text-base leading-relaxed">
          {service.fullDescription}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          {service.turnaround && (
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-pharma dark:text-emerald-400 bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/25 px-3 py-1 rounded-full">
              <Clock size={14} />
              <span>{service.turnaround}</span>
            </div>
          )}
          {activePricing && (
            <div className="inline-flex items-center text-xs font-bold text-sky-700 dark:text-sky-300 bg-sky-500/10 dark:bg-sky-500/15 border border-sky-500/25 rounded-full px-3 py-1">
              {activePricing}
            </div>
          )}
        </div>
      </div>

      {/* Right Side – Features Container */}
      <div className="lg:w-1/2 w-full">
        <div className="rounded-2xl p-7 shadow-xl dark:shadow-[0_10px_35px_rgba(0,0,0,0.5)] backdrop-blur-xl bg-white/80 dark:bg-[#0D1627]/85 border border-gray-200/80 dark:border-white/10">
          <h4 className="font-bold text-navy dark:text-white text-base mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-pharma" />
            Key Deliverables &amp; Analysis
          </h4>
          <ul className="space-y-3">
            {service.features &&
              service.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/10 dark:bg-emerald-400/15 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2
                      size={14}
                      className="text-pharma dark:text-emerald-400 font-bold"
                    />
                  </div>
                  <span className="text-ink/90 dark:text-gray-200 text-sm leading-snug">
                    {feature}
                  </span>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
