import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Activity, Layers, Target, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import {
  mdSimulationPricing,
  addOnPricing,
  dockingPricing,
  reportPricing,
  currencySymbols,
  EXCHANGE_RATES,
} from '../../data/pricing';
import { useCurrency } from '../../hooks/useCurrency';
import Button from '../ui/Button';
import SectionTitle from '../ui/SectionTitle';
import Container from '../ui/Container';
import CurrencyToggle from '../ui/CurrencyToggle';

function formatRate(item, currency, suffix = '') {
  const symbol = currencySymbols[currency] || '₹';
  if (currency === 'INR') {
    if (item.inr != null) return `${symbol}${item.inr.toLocaleString('en-IN')}${suffix}`;
    return item.note || 'Custom quote';
  }
  if (currency === 'USD') {
    if (item.usd != null) {
      const val = typeof item.usd === 'number' ? item.usd.toFixed(2) : item.usd;
      return `${symbol}${val}${suffix}`;
    }
    return item.note || 'Custom quote';
  }
  // EUR
  if (item.eur != null) {
    const val = typeof item.eur === 'number' ? item.eur.toFixed(2) : item.eur;
    return `${symbol}${val}${suffix}`;
  }
  return item.note || 'Custom quote';
}

export default function PricingPreview() {
  const { currency } = useCurrency();

  return (
    <section className="pt-10 pb-20 relative overflow-hidden">
      <Container className="relative z-10">
        <SectionTitle
          title="Official Research Price List"
          subtitle={`All base rates are in Indian Rupees (₹ INR), with live equivalents in USD (1 USD ≈ ₹${EXCHANGE_RATES.USD_IN_INR.toFixed(2)}) and EUR (1 EUR ≈ ₹${EXCHANGE_RATES.EUR_IN_INR.toFixed(2)}).`}
        />

        <div className="mt-8 flex justify-center">
          <CurrencyToggle />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-14">
          {/* Card 1: MD Simulation (50–500 ns) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.5 }}
            viewport={{ once: true }}
            className="rounded-2xl p-7 flex flex-col justify-between backdrop-blur-xl bg-white/90 dark:bg-[#0E182A]/95 border-2 border-pharma/70 dark:border-emerald-400/60 shadow-2xl shadow-pharma/15"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center text-pharma dark:text-emerald-400">
                  <Activity size={22} />
                </div>
                <span className="text-[11px] font-bold text-pharma dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  *Apo-Protein Baseline
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-navy dark:text-white">
                MD Simulation (50–500 ns)
              </h3>
              <p className="text-xs text-muted dark:text-gray-300 mt-1.5 leading-relaxed">
                RMSD, RMSF, HB &amp; Rg plots + raw data included for all runs. Extra charges apply for additional items.
              </p>

              <div className="mt-5 space-y-2.5 border-t border-gray-150 dark:border-white/10 pt-4">
                {mdSimulationPricing.map((row) => (
                  <div
                    key={row.length}
                    className="flex items-center justify-between text-sm py-1.5 border-b border-gray-100 dark:border-white/5 last:border-none"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-navy dark:text-white">{row.length}</span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-muted dark:text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-0.5 rounded-full">
                        <Clock size={10} className="text-pharma dark:text-emerald-400" />
                        {row.turnaround}
                      </span>
                    </div>
                    <span className="font-extrabold text-pharma dark:text-emerald-400">
                      {formatRate(row, currency, '*')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              to="/contact?service=MD+Simulation"
              className="mt-7 w-full py-3 px-5 rounded-full bg-gradient-to-r from-pharma to-teal-600 hover:from-pharma-dark hover:to-teal-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-pharma/25 transition"
            >
              <span>Enquire MD Simulation</span>
              <ArrowRight size={14} />
            </Link>
          </motion.div>

          {/* Card 2: Add-on Analyses & Reports */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            viewport={{ once: true }}
            className="rounded-2xl p-7 flex flex-col justify-between backdrop-blur-xl bg-white/85 dark:bg-[#0C1423]/90 border border-gray-200/80 dark:border-white/10 shadow-xl"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-sky-500/15 border border-sky-500/25 flex items-center justify-center text-sky-600 dark:text-sky-400">
                  <Layers size={22} />
                </div>
                <span className="text-[11px] font-bold text-sky-600 dark:text-sky-400 bg-sky-500/10 px-2.5 py-1 rounded-full border border-sky-500/20">
                  Extra Charges Applied
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-navy dark:text-white">
                Add-on Analyses &amp; Reports
              </h3>
              <p className="text-xs text-muted dark:text-gray-300 mt-1.5 leading-relaxed">
                Available as add-ons alongside MD simulations or docking orders.
              </p>

              <div className="mt-5 space-y-2 border-t border-gray-150 dark:border-white/10 pt-4">
                {addOnPricing.slice(0, 5).map((item) => (
                  <div
                    key={item.service}
                    className="flex items-center justify-between text-xs sm:text-sm py-1.5 border-b border-gray-100 dark:border-white/5"
                  >
                    <span className="text-ink/90 dark:text-gray-200 font-medium">{item.service}</span>
                    <span className="font-bold text-navy dark:text-emerald-400">
                      {formatRate(item, currency)}
                    </span>
                  </div>
                ))}
                {reportPricing.map((rep) => (
                  <div
                    key={rep.type}
                    className="flex items-center justify-between text-xs sm:text-sm py-1.5 border-b border-gray-100 dark:border-white/5 last:border-none"
                  >
                    <span className="text-ink/90 dark:text-gray-200 font-medium">
                      {rep.type} Report
                    </span>
                    <span className="font-bold text-navy dark:text-emerald-400">
                      {formatRate(rep, currency)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <Link
              to="/contact?service=MM-GBSA+Calculation"
              className="mt-7 w-full py-3 px-5 rounded-full border-2 border-pharma text-pharma dark:border-emerald-400 dark:text-emerald-400 hover:bg-pharma hover:text-white dark:hover:bg-pharma dark:hover:text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition"
            >
              <span>Request Add-on / Report</span>
              <ArrowRight size={14} />
            </Link>
          </motion.div>

          {/* Card 3: Molecular Docking & Custom Systems */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            viewport={{ once: true }}
            className="rounded-2xl p-7 flex flex-col justify-between backdrop-blur-xl bg-white/85 dark:bg-[#0C1423]/90 border border-gray-200/80 dark:border-white/10 shadow-xl"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-teal-500/15 border border-teal-500/25 flex items-center justify-center text-teal-600 dark:text-teal-400">
                  <Target size={22} />
                </div>
                <span className="text-[11px] font-bold text-teal-600 dark:text-teal-400 bg-teal-500/10 px-2.5 py-1 rounded-full border border-teal-500/20">
                  Screening &amp; Complexes
                </span>
              </div>

              <h3 className="text-xl font-extrabold text-navy dark:text-white">
                Docking &amp; Custom Quotes
              </h3>
              <p className="text-xs text-muted dark:text-gray-300 mt-1.5 leading-relaxed">
                Virtual screening per ligand or bulk sets, plus custom quotes for complexes &amp; membranes.
              </p>

              <div className="mt-5 space-y-2 border-t border-gray-150 dark:border-white/10 pt-4">
                {dockingPricing.map((item) => (
                  <div
                    key={item.service}
                    className="flex items-center justify-between text-xs sm:text-sm py-1.5 border-b border-gray-100 dark:border-white/5"
                  >
                    <span className="text-ink/90 dark:text-gray-200 font-medium">{item.service}</span>
                    <span className="font-bold text-navy dark:text-emerald-400">
                      {formatRate(item, currency)}
                    </span>
                  </div>
                ))}

                <div className="pt-2 space-y-1.5 text-xs text-muted dark:text-gray-300">
                  <p className="flex items-center gap-1.5">
                    <CheckCircle2 size={13} className="text-pharma dark:text-emerald-400 shrink-0" />
                    Protein–protein / DNA / ligand complex
                  </p>
                  <p className="flex items-center gap-1.5">
                    <CheckCircle2 size={13} className="text-pharma dark:text-emerald-400 shrink-0" />
                    Membrane proteins &amp; replicates discount
                  </p>
                </div>
              </div>
            </div>

            <Link
              to="/contact?service=Molecular+Docking"
              className="mt-7 w-full py-3 px-5 rounded-full border-2 border-pharma text-pharma dark:border-emerald-400 dark:text-emerald-400 hover:bg-pharma hover:text-white dark:hover:bg-pharma dark:hover:text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition"
            >
              <span>Request Custom Quote</span>
              <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>

        <div className="flex justify-center mt-12">
          <Button variant="outline" to="/pricing">
            View Complete Price List &amp; Breakdown
          </Button>
        </div>
      </Container>
    </section>
  );
}
