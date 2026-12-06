import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Target,
  Activity,
  Calculator,
  BarChart3,
  Mountain,
  FileText,
  ArrowRight,
  X,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { services } from '../../data/services';
import Button from '../ui/Button';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import Container from '../ui/Container';
import { useCurrency } from '../../hooks/useCurrency';

const iconMap = {
  Target,
  Activity,
  Calculator,
  BarChart3,
  Mountain,
  FileText,
};

export default function ServicesPreview() {
  const { currency } = useCurrency();
  const [selectedService, setSelectedService] = useState(null);

  // Close modal on Escape key
  useEffect(() => {
    if (!selectedService) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedService]);

  const SelectedIcon = selectedService ? iconMap[selectedService.icon] || Activity : Activity;
  const selectedPricing = selectedService
    ? selectedService.pricingByCurrency?.[currency] || selectedService.pricing
    : '';

  return (
    <section className="py-24 relative overflow-hidden">
      <Container className="relative z-10">
        <SectionTitle
          title="Core Computational Services"
          subtitle="From high-throughput molecular docking to 500 ns MD runs with RMSD, RMSF, HB & Rg plots included — additional analyses incur extra charges."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-14">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Activity;
            const activePricing = service.pricingByCurrency?.[currency] || service.pricing;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <Card
                  className="p-7 h-full flex flex-col justify-between group cursor-pointer"
                  hover
                  onClick={() => setSelectedService(service)}
                >
                  <div>
                    {/* Icon & Turnaround */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-13 h-13 rounded-2xl bg-emerald-500/10 dark:bg-emerald-400/15 border border-emerald-500/20 flex items-center justify-center shadow-sm">
                        <IconComponent className="w-6 h-6 text-pharma dark:text-emerald-400" />
                      </div>
                      {service.turnaround && (
                        <span className="text-[11px] font-semibold text-muted dark:text-gray-400 bg-gray-100/80 dark:bg-white/5 border border-gray-200 dark:border-white/10 px-2.5 py-1 rounded-full">
                          {service.turnaround}
                        </span>
                      )}
                    </div>

                    <h3 className="font-bold text-navy dark:text-white text-xl tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-muted dark:text-gray-300 text-sm mt-2.5 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  {/* Pricing Badge & Clickable Details Button */}
                  {activePricing && (
                    <div className="mt-6 pt-4 border-t border-gray-150 dark:border-white/10 flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-pharma dark:text-emerald-400 bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/20 rounded-full px-3 py-1 truncate">
                        {activePricing}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedService(service);
                        }}
                        className="text-xs font-bold text-navy dark:text-emerald-300 hover:text-pharma dark:hover:text-emerald-400 flex items-center gap-1 shrink-0 cursor-pointer transition-colors"
                        aria-label={`View details for ${service.title}`}
                      >
                        <span>Details</span>
                        <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </div>

        <div className="flex justify-center mt-12">
          <Button variant="outline" to="/services">
            View All Services &amp; Methodology
          </Button>
        </div>
      </Container>

      {/* Interactive Service Details Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl rounded-3xl bg-white dark:bg-[#0B1424] border border-emerald-500/30 shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20 text-navy dark:text-gray-200 flex items-center justify-center transition cursor-pointer"
                aria-label="Close service details"
              >
                <X size={18} />
              </button>

              {/* Header */}
              <div className="flex items-start gap-4 pr-10">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 dark:bg-emerald-400/15 border border-emerald-500/25 flex items-center justify-center shrink-0">
                  <SelectedIcon className="w-7 h-7 text-pharma dark:text-emerald-400" />
                </div>
                <div>
                  <h3
                    id="service-modal-title"
                    className="text-2xl sm:text-3xl font-extrabold text-navy dark:text-white tracking-tight"
                  >
                    {selectedService.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    {selectedService.turnaround && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-pharma dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 rounded-full">
                        <Clock size={13} />
                        {selectedService.turnaround}
                      </span>
                    )}
                    {selectedPricing && (
                      <span className="inline-flex items-center text-xs font-bold text-sky-700 dark:text-sky-300 bg-sky-500/10 border border-sky-500/25 px-3 py-1 rounded-full">
                        {selectedPricing}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Full Description */}
              <p className="mt-5 text-sm sm:text-base text-muted dark:text-gray-300 leading-relaxed">
                {selectedService.fullDescription}
              </p>

              {/* Deliverables List */}
              <div className="mt-6 rounded-2xl p-5 bg-gray-50/90 dark:bg-[#070E1C]/80 border border-gray-200/80 dark:border-white/10">
                <h4 className="font-bold text-navy dark:text-white text-sm uppercase tracking-wider mb-3.5 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-pharma" />
                  Key Deliverables &amp; Details
                </h4>
                <ul className="space-y-2.5">
                  {selectedService.features?.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-pharma dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span className="text-sm text-ink/90 dark:text-gray-200 leading-snug">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <Link
                  to={`/services#${selectedService.id}`}
                  onClick={() => setSelectedService(null)}
                  className="text-xs sm:text-sm font-semibold text-pharma dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
                >
                  <span>Open on Services Page</span>
                  <ArrowRight size={14} />
                </Link>

                <Link
                  to={`/contact?service=${encodeURIComponent(selectedService.title)}`}
                  onClick={() => setSelectedService(null)}
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-pharma to-teal-600 hover:from-pharma-dark hover:to-teal-700 text-white font-bold text-xs sm:text-sm shadow-lg shadow-pharma/25 inline-flex items-center gap-2 transition"
                >
                  <span>Enquire About {selectedService.title}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
