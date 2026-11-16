import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Dna, Wrench, ArrowRight, CheckCircle2 } from 'lucide-react';
import Container from '../components/ui/Container';
import SectionTitle from '../components/ui/SectionTitle';
import PricingCard from '../components/pricing/PricingCard';
import ComparisonTable from '../components/pricing/ComparisonTable';
import PricingFaq from '../components/pricing/PricingFaq';
import CtaBanner from '../components/home/CtaBanner';
import CurrencyToggle from '../components/ui/CurrencyToggle';
import {
  pricing,
  mdSimulationPricing,
  addOnPricing,
  dockingPricing,
  reportPricing,
  currencySymbols,
} from '../data/pricing';
import { useCurrency } from '../hooks/useCurrency';
import useScrollReveal from '../hooks/useScrollReveal';

// ── Helper: show price with proper currency display ──────────────────
function FormatCell({ val, symbol, note }) {
  if (val != null) {
    const formatted = typeof val === 'number' ? val.toLocaleString('en-US') : val;
    return (
      <span className="font-bold text-navy dark:text-emerald-400">
        {symbol}{formatted}
      </span>
    );
  }
  return note ? (
    <span className="text-xs text-muted dark:text-gray-400 italic">{note}</span>
  ) : (
    <span className="text-muted dark:text-gray-500 italic">—</span>
  );
}

// ── Pricing table row ───────────────────────────────────────────────
function TableRow({ cells, isHeader, shade }) {
  const Tag = isHeader ? 'th' : 'td';
  const baseRow = isHeader
    ? 'bg-gradient-to-r from-[#041D3C] to-[#04281E] text-white border-b border-emerald-500/30'
    : shade
    ? 'bg-gray-50/80 dark:bg-[#0A111F]/90'
    : 'bg-white/90 dark:bg-[#0D1627]/90';

  return (
    <tr className={`border-b border-gray-150 dark:border-white/5 transition-colors ${baseRow}`}>
      {cells.map((cell, i) => (
        <Tag
          key={i}
          className={`py-3.5 px-5 text-sm ${
            isHeader
              ? 'font-bold text-left tracking-wide'
              : i === 0
              ? 'font-medium text-navy dark:text-gray-200'
              : 'text-center text-muted dark:text-gray-300'
          }`}
        >
          {cell}
        </Tag>
      ))}
    </tr>
  );
}

function PricingTable({ headers, rows }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-gray-200/80 dark:border-white/10 shadow-lg dark:shadow-2xl backdrop-blur-xl">
      <table className="w-full min-w-[520px] border-collapse">
        <thead>
          <TableRow cells={headers} isHeader />
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <TableRow key={i} cells={row} shade={i % 2 !== 0} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ── Main Pricing Grid ───────────────────────────────────────────────
const PricingGrid = () => {
  const { ref, isInView } = useScrollReveal();
  return (
    <div ref={ref}>
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.6 }}
      >
        {pricing.map((tier, index) => (
          <motion.div
            key={tier.id || index}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: index * 0.12 }}
          >
            <PricingCard tier={tier} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

// ── Page ────────────────────────────────────────────────────────────
const Pricing = () => {
  const { currency } = useCurrency();

  // Helper row builder
  const mdRows = mdSimulationPricing.map((r) => [
    r.length,
    <FormatCell val={r.inr} symbol="₹" />,
    <FormatCell val={r.usd} symbol="$" />,
    <FormatCell val={r.eur} symbol="€" />,
  ]);

  const addOnRows = addOnPricing.map((r) => [
    r.service,
    <FormatCell val={r.inr} symbol="₹" note={r.inrNote} />,
    <FormatCell val={r.usd} symbol="$" />,
    <FormatCell val={r.eur} symbol="€" />,
  ]);

  const dockingRows = dockingPricing.map((r) => [
    r.service,
    <FormatCell val={r.inr} symbol="₹" note={r.note} />,
    <FormatCell val={r.usd} symbol="$" note={r.note} />,
    <FormatCell val={r.eur} symbol="€" note={r.note} />,
  ]);

  const reportRows = reportPricing.map((r) => [
    r.type,
    <FormatCell val={r.inr} symbol="₹" />,
    <FormatCell val={r.usd} symbol="$" />,
    <FormatCell val={r.eur} symbol="€" />,
  ]);

  return (
    <>
      <Helmet>
        <title>Pricing &amp; Deliverables | GrowMax Computational Drug Discovery</title>
        <meta
          name="description"
          content="Explore GrowMax's official audited pricing for MD simulation (50–500 ns), molecular docking, MM-GBSA, PCA, FEL, and publication-ready reports in ₹ INR, $ USD, and € EUR."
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
            <span>Audited Official Rate Card (₹ INR / $ USD / € EUR)</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Transparent Research Pricing</h1>
          <p className="text-gray-300 mt-3 max-w-2xl mx-auto leading-relaxed">
            Dedicated rates for Indian academic researchers &amp; international biopharma organizations. Select your preferred currency below to preview package rates.
          </p>
          <div className="mt-8 flex justify-center">
            <CurrencyToggle />
          </div>
        </Container>
      </section>

      {/* Package Cards */}
      <section className="py-20 relative">
        <Container>
          <SectionTitle
            title="Service Packages"
            subtitle="Pre-bundled end-to-end analytical suites for the most common computational drug discovery projects."
          />
          <div className="mt-14">
            <PricingGrid />
          </div>
        </Container>
      </section>

      {/* Detailed Price Lists */}
      <section className="py-20 relative">
        <Container>
          <SectionTitle
            title="A La Carte Analytical Price List"
            subtitle="Pick exactly the services you need — compare domestic India (₹), International ($ USD), and Europe (€ EUR) side-by-side."
          />

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* MD Simulation */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="backdrop-blur-xl p-6 rounded-2xl bg-white/70 dark:bg-[#0C1527]/70 border border-gray-200/70 dark:border-white/10"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-navy dark:text-white">MD Simulation</h3>
                <span className="text-[11px] font-bold text-pharma bg-pharma/10 px-2.5 py-0.5 rounded-full border border-pharma/20">
                  Apo-Protein Baseline
                </span>
              </div>
              <p className="text-muted dark:text-gray-400 text-xs sm:text-sm mb-5 leading-relaxed">
                Includes RMSD, RMSF, H-bond &amp; Rg plots + raw trajectory data. Custom quote for protein–ligand complexes &amp; membrane systems.
              </p>
              <PricingTable
                headers={['Length', '🇮🇳 India (₹)', '🌍 Intl ($)', '🇪🇺 Europe (€)']}
                rows={mdRows}
              />
            </motion.div>

            {/* Add-on Analyses */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="backdrop-blur-xl p-6 rounded-2xl bg-white/70 dark:bg-[#0C1527]/70 border border-gray-200/70 dark:border-white/10"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-navy dark:text-white">Add-on Analyses</h3>
                <span className="text-[11px] font-bold text-sky-600 dark:text-sky-400 bg-sky-500/10 px-2.5 py-0.5 rounded-full border border-sky-500/20">
                  Biophysical Insights
                </span>
              </div>
              <p className="text-muted dark:text-gray-400 text-xs sm:text-sm mb-5 leading-relaxed">
                Available as add-ons to any MD trajectory order for deeper thermodynamic insights.
              </p>
              <PricingTable
                headers={['Service', '🇮🇳 India (₹)', '🌍 Intl ($)', '🇪🇺 Europe (€)']}
                rows={addOnRows}
              />
            </motion.div>

            {/* Docking */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="backdrop-blur-xl p-6 rounded-2xl bg-white/70 dark:bg-[#0C1527]/70 border border-gray-200/70 dark:border-white/10"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-navy dark:text-white">Molecular Docking</h3>
                <span className="text-[11px] font-bold text-teal-600 dark:text-teal-400 bg-teal-500/10 px-2.5 py-0.5 rounded-full border border-teal-500/20">
                  Virtual Screening
                </span>
              </div>
              <p className="text-muted dark:text-gray-400 text-xs sm:text-sm mb-5 leading-relaxed">
                Predict binding affinities and interaction diagrams. Scales with library volume.
              </p>
              <PricingTable
                headers={['Package', '🇮🇳 India (₹)', '🌍 Intl ($)', '🇪🇺 Europe (€)']}
                rows={dockingRows}
              />
            </motion.div>

            {/* Reports */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="backdrop-blur-xl p-6 rounded-2xl bg-white/70 dark:bg-[#0C1527]/70 border border-gray-200/70 dark:border-white/10"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-navy dark:text-white">Research Reports</h3>
                <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                  Nature / ACS Standard
                </span>
              </div>
              <p className="text-muted dark:text-gray-400 text-xs sm:text-sm mb-5 leading-relaxed">
                Publication-grade scientific documentation formatted to peer-reviewed journal standards.
              </p>
              <PricingTable
                headers={['Report Type', '🇮🇳 India (₹)', '🌍 Intl ($)', '🇪🇺 Europe (€)']}
                rows={reportRows}
              />
            </motion.div>
          </div>

          {/* Adjustment note card */}
          <div className="mt-12 backdrop-blur-xl bg-gradient-to-br from-emerald-500/10 via-sky-500/5 to-teal-500/10 border border-emerald-500/30 rounded-2xl p-7 text-navy dark:text-gray-200 shadow-xl">
            <div className="flex items-center gap-2 mb-3">
              <Wrench size={18} className="text-pharma dark:text-emerald-400" />
              <h4 className="font-bold text-base text-navy dark:text-white">Custom System Protocol Adjustments</h4>
            </div>
            <p className="text-sm text-muted dark:text-gray-300 mb-4 leading-relaxed">
              We specialize in non-standard macromolecular assemblies. Reach out for custom protocols &amp; multi-replicate volume discounts:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-ink/90 dark:text-gray-200">
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-pharma dark:text-emerald-400 shrink-0" />
                Protein–protein &amp; protein–DNA complexes
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-pharma dark:text-emerald-400 shrink-0" />
                Multi-ligand binding pockets &amp; allosteric systems
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-pharma dark:text-emerald-400 shrink-0" />
                Membrane protein bilayers (POPC / lipid vesicles)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={16} className="text-pharma dark:text-emerald-400 shrink-0" />
                Replicate trajectory runs (volume discounts applied)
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

      {/* Feature Comparison */}
      <section className="py-20 relative">
        <Container>
          <SectionTitle
            title="Package Deliverable Matrix"
            subtitle="Compare computational methodology, turnaround times, and post-simulation advisory support."
          />
          <div className="mt-14">
            <ComparisonTable />
          </div>
        </Container>
      </section>

      {/* FAQs */}
      <PricingFaq />

      {/* CTA */}
      <CtaBanner />
    </>
  );
};

export default Pricing;
