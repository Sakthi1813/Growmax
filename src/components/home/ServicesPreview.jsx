import React from 'react';
import { motion } from 'framer-motion';
import { Target, Activity, Calculator, BarChart3, Mountain, FileText, ArrowRight } from 'lucide-react';
import { services } from '../../data/services';
import Button from '../ui/Button';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import Container from '../ui/Container';

const iconMap = {
  Target,
  Activity,
  Calculator,
  BarChart3,
  Mountain,
  FileText,
};

export default function ServicesPreview() {
  return (
    <section className="py-24 relative overflow-hidden">
      <Container className="relative z-10">
        <SectionTitle
          title="Core Computational Services"
          subtitle="From high-throughput molecular docking to 500 ns MD production runs, our in silico biophysics platform accelerates lead optimization with rigorous statistical reproducibility."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-14">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Activity;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <Card className="p-7 h-full flex flex-col justify-between" hover>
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

                  {/* Pricing Badge */}
                  {service.pricing && (
                    <div className="mt-6 pt-4 border-t border-gray-150 dark:border-white/10 flex items-center justify-between">
                      <span className="text-xs font-bold text-pharma dark:text-emerald-400 bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/20 rounded-full px-3 py-1">
                        {service.pricing}
                      </span>
                      <span className="text-xs font-semibold text-muted dark:text-gray-400 group-hover:text-pharma flex items-center gap-1">
                        Details <ArrowRight size={12} />
                      </span>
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
    </section>
  );
}
