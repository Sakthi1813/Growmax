import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Dna, Wrench, ArrowRight, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import Container from '../components/ui/Container';
import SectionTitle from '../components/ui/SectionTitle';
import PricingFaq from '../components/pricing/PricingFaq';
import CurrencyToggle from '../components/ui/CurrencyToggle';
import {
  mdSimulationPricing,
  addOnPricing,
  dockingPricing,
  reportPricing,
  EXCHANGE_RATES,
} from '../data/pricing';
import { useCurrency } from '../hooks/useCurrency';

// ── Helper: show price with proper currency formatting & optional suffix (*) ──
function FormatCell({ val, symbol, note, suffix = '', decimals = 0 }) {
  if (val != null) {
    const formatted =
      typeof val === 'number'
        ? decimals > 0
          ? val.toFixed(decimals)
          : val.toLocaleString('en-IN')
        : val;
    return (
      <span className="font-bold text-navy dark:text-emerald-400">
        {symbol}{formatted}{suffix}
      </span>
    );
  }
  return note ? (
    <span className="text-xs text-muted dark:text-gray-400 italic">{note}</span>
  ) : (
    <span className="text-muted dark:text-gray-500 italic">—</span>
  );
}

// ── Pricing table row ─────────────────────────────────────────────────────────
function TableRow({ cells, isHeader, shade, highlightCol }) {
  const Tag = isHeader ? 'th' : 'td';
  const baseRow = isHeader
    ? 'bg-gradient-to-r from-[#041D3C] to-[#04281E] text-white border-b border-emerald-500/30'
    : shade
    ? 'bg-gray-50/80 dark:bg-[#0A111F]/90'
    : 'bg-white/90 dark:bg-[#0D1627]/90';

  return (
    <tr className={`border-b border-gray-150 dark:border-white/5 transition-colors ${baseRow}`}>
      {cells.map((cell, i) => {
        const isActiveCol = highlightCol != null && i === highlightCol;
        return (
          <Tag
            key={i}
            className={`py-3.5 px-4 sm:px-5 text-sm ${
              isHeader
                ? `font-bold tracking-wide ${i === 0 ? 'text-left' : 'text-center'} ${
                    isActiveCol ? 'text-emerald-300 underline decoration-emerald-400 underline-offset-4' : ''
                  }`
                : i === 0
                ? 'font-medium text-navy dark:text-gray-200 text-left'
                : `text-center text-muted dark:text-gray-300 ${
                    isActiveCol ? 'bg-emerald-500/5 dark:bg-emerald-400/5' : ''
                  }`
            }`}
          >
            {cell}
          </Tag>
        );
      })}
    </tr>
  );
}

function PricingTable({ headers, rows, highlightCol }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-gray-200/80 dark:border-white/10 shadow-lg dark:shadow-2xl backdrop-blur-xl">
      <table className="w-full min-w-[520px] border-collapse">
        <thead>
          <TableRow cells={headers} isHeader highlightCol={highlightCol} />
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <TableRow key={i} cells={row} shade={i % 2 !== 0} highlightCol={highlightCol} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
const Pricing = () => {
  const { currency } = useCurrency();
  const activeColIdx = currency === 'INR' ? 1 : currency === 'USD' ? 2 : 3;

  // 1. MD Simulation rows
  const mdRows = mdSimulationPricing.map((r) => [
    r.length,
    <FormatCell val={r.inr} symbol="₹" suffix="*" />,
    <FormatCell val={r.usd} symbol="$" suffix="*" decimals={2} />,
    <FormatCell val={r.eur} symbol="€" suffix="*" decimals={2} />,
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-pharma dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 whitespace-nowrap">
      <Clock size={11} />
      {r.turnaround}
    </span>,
  ]);

  // 2. Add-on Analyses rows
  const addOnRows = addOnPricing.map((r) => [
    r.service,
    <FormatCell val={r.inr} symbol="₹" note={r.note} />,
    <FormatCell val={r.usd} symbol="$" note={r.note} decimals={2} />,
    <FormatCell val={r.eur} symbol="€" note={r.note} decimals={2} />,
  ]);

  // 3. Docking rows
  const dockingRows = dockingPricing.map((r) => [
    r.service,
    <FormatCell val={r.inr} symbol="₹" note={r.note} />,
    <FormatCell val={r.usd} symbol="$" note={r.note} decimals={2} />,
    <FormatCell val={r.eur} symbol="€" note={r.note} decimals={2} />,
  ]);

  // 4. Reports rows
  const reportRows = reportPricing.map((r) => [
    r.type,
    <FormatCell val={r.inr} symbol="₹" />,
    <FormatCell val={r.usd} symbol="$" decimals={2} />,
    <FormatCell val={r.eur} symbol="€" decimals={2} />,
  ]);

  return (
    <>
      <Helmet>
        <title>Official Price List | GrowMax</title>
        <meta
          name="description"
          content="Explore GrowMax's official pricing in Indian Rupees (₹ INR) with converted USD ($) and EUR (€) equivalents for MD simulation, molecular docking, MM-GBSA, PCA, FEL, and research reports."
        />
      </Helmet>

      {/* Page Header */}
      <section className="bg-gradient-to-br from-[#031733] via-[#052445] to-[#04281E] text-white py-20 text-center relative overflow-hidden">
        {/* Whisper-light masked background texture */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            maskImage: 'radial-gradient(circle at 50% 50%, black 0%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 0%, transparent 70%)',
          }}
        >
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hex-pricing" x="0" y="0" width="70" height="80.82" patternUnits="userSpaceOnUse">
                <polygon
                  points="35,3 67,21 67,59 35,77 3,59 3,21"
                  stroke="rgba(0, 160, 100, 0.3)"
                  strokeWidth="0.6"
                  fill="none"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hex-pricing)" />
          </svg>
        </div>

        {/* Ambient bioluminescent glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-pharma/20 rounded-full blur-[100px] pointer-events-none" />

        <Container className="relative z-10">
          <nav className="text-gray-400 text-sm mb-4">
            <Link to="/" className="hover:text-emerald-400 transition-colors">Home</Link>
            <span className="mx-2">&gt;</span>
            <span className="text-gray-200">Pricing</span>
          </nav>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 mb-4">
            <Dna size={14} />
            <span>Base Rate Card (₹ INR &rarr; $ USD / € EUR)</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Service Pricing &amp; Turnaround</h1>
          <p className="text-gray-300 mt-3 max-w-2xl mx-auto leading-relaxed">
            All baseline rates are in Indian Rupees (₹ INR), automatically converted to US Dollars ($ USD) and Euros (€ EUR).
          </p>
          <div className="mt-8 flex justify-center">
            <CurrencyToggle />
          </div>
        </Container>
      </section>

      {/* Main Price List Tables */}
      <section className="py-20 relative">
        <Container>
          <SectionTitle
            title="Final Analytical Price List"
            subtitle={`INR (₹) base pricing converted directly to USD (1 USD ≈ ₹${EXCHANGE_RATES.USD_IN_INR.toFixed(2)}) and EUR (1 EUR ≈ ₹${EXCHANGE_RATES.EUR_IN_INR.toFixed(2)}).`}
          />

          {/* Full-width Featured MD Simulation Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-14 backdrop-blur-xl p-6 sm:p-8 rounded-2xl bg-white/80 dark:bg-[#0C1527]/80 border border-gray-200/80 dark:border-white/10 shadow-xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-2xl font-bold text-navy dark:text-white">MD Simulation (50–500 ns)</h3>
              <span className="text-xs font-bold text-pharma dark:text-emerald-400 bg-pharma/10 px-3 py-1 rounded-full border border-pharma/20">
                *For Apo-Protein Only
              </span>
            </div>
            <p className="text-muted dark:text-gray-300 text-xs sm:text-sm mb-6 leading-relaxed">
              For all MD runs, <strong>RMSD, RMSF, H-Bond (HB) &amp; Rg plots</strong> and raw data will be given. Extra charges apply for any additional analyses or custom adjustments.
            </p>

            <PricingTable
              headers={['Length', 'INR (₹)', 'USD ($)', 'EUR (€)', 'Turnaround']}
              rows={mdRows}
              highlightCol={activeColIdx}
            />

            {/* Explicit Delivery & Policy Callout */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 p-4 text-xs sm:text-sm text-navy dark:text-gray-200 flex items-start gap-3">
                <CheckCircle2 size={18} className="text-pharma dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-navy dark:text-white mb-1">Included Plots &amp; Timelines</p>
                  <p className="text-muted dark:text-gray-300 leading-relaxed">
                    RMSD, RMSF, HB &amp; Rg plots included in every run. Turnaround: <strong>100 ns</strong> (up to 2 days), <strong>200 ns</strong> (up to 3 days), <strong>300 ns</strong> (up to 5 days).
                  </p>
                </div>
              </div>
              <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 p-4 text-xs sm:text-sm text-navy dark:text-gray-200 flex items-start gap-3">
                <AlertCircle size={18} className="text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-navy dark:text-white mb-1">Extra Charges Policy</p>
                  <p className="text-muted dark:text-gray-300 leading-relaxed">
                    Base prices marked with <strong>*</strong> are for apo-protein only. Anything extra (protein–ligand, membrane proteins, MM-GBSA, PCA, FEL, PyMOL video, etc.) incurs extra charges.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Add-on Analyses, Docking, and Reports */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Add-on Analyses */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="backdrop-blur-xl p-6 rounded-2xl bg-white/75 dark:bg-[#0C1527]/75 border border-gray-200/70 dark:border-white/10"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-navy dark:text-white">Add-on Analyses</h3>
                <span className="text-[11px] font-bold text-sky-600 dark:text-sky-400 bg-sky-500/10 px-2.5 py-0.5 rounded-full border border-sky-500/20">
                  Extra Charges Applied
                </span>
              </div>
              <p className="text-muted dark:text-gray-400 text-xs sm:text-sm mb-5 leading-relaxed">
                Optional thermodynamic, conformational, and visualization analyses beyond included RMSD/RMSF/HB/Rg plots.
              </p>
              <PricingTable
                headers={['Service', 'INR (₹)', 'USD ($)', 'EUR (€)']}
                rows={addOnRows}
                highlightCol={activeColIdx}
              />
            </motion.div>

            {/* Docking */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="backdrop-blur-xl p-6 rounded-2xl bg-white/75 dark:bg-[#0C1527]/75 border border-gray-200/70 dark:border-white/10"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-navy dark:text-white">Molecular Docking</h3>
                <span className="text-[11px] font-bold text-teal-600 dark:text-teal-400 bg-teal-500/10 px-2.5 py-0.5 rounded-full border border-teal-500/20">
                  Ligand Screening
                </span>
              </div>
              <p className="text-muted dark:text-gray-400 text-xs sm:text-sm mb-5 leading-relaxed">
                Binding affinity prediction and docking pose analysis across individual ligands or bulk screening libraries.
              </p>
              <PricingTable
                headers={['Service', 'INR (₹)', 'USD ($)', 'EUR (€)']}
                rows={dockingRows}
                highlightCol={activeColIdx}
              />
            </motion.div>
          </div>

          {/* Reports */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-10 backdrop-blur-xl p-6 rounded-2xl bg-white/75 dark:bg-[#0C1527]/75 border border-gray-200/70 dark:border-white/10"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xl font-bold text-navy dark:text-white">Research Reports</h3>
              <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                Documentation Add-ons
              </span>
            </div>
            <p className="text-muted dark:text-gray-400 text-xs sm:text-sm mb-5 leading-relaxed">
              Structured scientific documentation from quick summaries to full publication-formatted manuscripts.
            </p>
            <PricingTable
              headers={['Report Type', 'INR (₹)', 'USD ($)', 'EUR (€)']}
              rows={reportRows}
              highlightCol={activeColIdx}
            />
          </motion.div>

          {/* Custom System Adjustment note card */}
          <div className="mt-12 backdrop-blur-xl bg-gradient-to-br from-emerald-500/10 via-sky-500/5 to-teal-500/10 border border-emerald-500/30 rounded-2xl p-7 text-navy dark:text-gray-200 shadow-xl">
            <div className="flex items-center gap-2 mb-3">
              <Wrench size={18} className="text-pharma dark:text-emerald-400" />
              <h4 className="font-bold text-base text-navy dark:text-white">
                Custom Quote Adjustments for Other Systems
              </h4>
            </div>
            <p className="text-sm text-muted dark:text-gray-300 mb-4 leading-relaxed">
              Base MD simulation pricing is for <strong>apo-protein only</strong>. Custom quote adjustments and extra charges apply for specialized systems:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-ink/90 dark:text-gray-200">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-pharma dark:text-emerald-400 shrink-0" />
                Protein–protein or protein–DNA complexes
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-pharma dark:text-emerald-400 shrink-0" />
                Protein–ligand complex simulations
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-pharma dark:text-emerald-400 shrink-0" />
                Membrane protein simulations
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-pharma dark:text-emerald-400 shrink-0" />
                Replicates: discount available
              </li>
            </ul>
            <div className="mt-6">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-pharma to-teal-600 hover:from-pharma-dark hover:to-teal-700 text-white text-sm font-bold px-6 py-2.5 rounded-full transition-all shadow-md shadow-pharma/25 hover:shadow-pharma/40"
              >
                <span>Request Custom Protocol Quote</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQs */}
      <PricingFaq />
    </>
  );
};

export default Pricing;
