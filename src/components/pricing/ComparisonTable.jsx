import React from 'react';
import { Check, Minus } from 'lucide-react';
import { pricing } from '../../data/pricing';

const allFeatures = [
  'MD Simulation – 50 ns',
  'MD Simulation – 500 ns',
  'RMSD, RMSF, H-bond & Rg plots',
  'Raw trajectory data included',
  'PCA + FEL Bundle',
  'MM-GBSA Calculation',
  'Molecular Docking (10 ligands)',
  'PyMOL Visualization Video',
  'Interaction Diagrams',
  'Summary Report',
  'Full Report',
  'Manuscript-Ready Report',
  'Email Support',
  'Priority Support',
  'Dedicated Scientist',
  '24/7 Support',
];

const tierIncludesFeature = (tier, feature, allTiers) => {
  if (!tier.features) return false;
  if (tier.features.some((f) => f.toLowerCase() === feature.toLowerCase())) return true;
  for (const f of tier.features) {
    const inheritMatch = f.match(/everything in (\w+)/i);
    if (inheritMatch) {
      const parentName = inheritMatch[1];
      const parentTier = allTiers.find((t) => t.name.toLowerCase() === parentName.toLowerCase());
      if (parentTier && tierIncludesFeature(parentTier, feature, allTiers)) return true;
    }
  }
  return false;
};

const ComparisonTable = () => {
  const tiers = pricing;
  return (
    <div className="overflow-x-auto rounded-2xl border border-gray-200/80 dark:border-white/10 shadow-lg dark:shadow-2xl">
      <table className="w-full min-w-[620px] border-collapse backdrop-blur-xl">
        <thead>
          <tr className="bg-gradient-to-r from-[#041E3D] via-[#06294D] to-[#04281F] text-white border-b border-emerald-500/30">
            <th className="text-left py-4 px-6 font-bold text-sm tracking-wide">Feature / Deliverable</th>
            {tiers.map((tier) => (
              <th key={tier.id} className="text-center py-4 px-6 font-bold text-sm tracking-wide">
                <span className={tier.popular ? 'text-emerald-400 font-extrabold' : 'text-white'}>
                  {tier.name}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {allFeatures.map((feature, rowIndex) => (
            <tr
              key={feature}
              className={`border-b border-gray-150 dark:border-white/5 transition-colors ${
                rowIndex % 2 === 0
                  ? 'bg-white/90 dark:bg-[#0D1627]/90'
                  : 'bg-gray-50/90 dark:bg-[#0A111F]/90'
              }`}
            >
              <td className="py-4 px-6 text-sm text-navy dark:text-gray-200 font-medium">
                {feature}
              </td>
              {tiers.map((tier) => (
                <td key={`${tier.name}-${feature}`} className="py-4 px-6 text-center">
                  {tierIncludesFeature(tier, feature, tiers) ? (
                    <div className="w-6 h-6 rounded-full bg-emerald-500/10 dark:bg-emerald-400/15 flex items-center justify-center mx-auto">
                      <Check size={14} className="text-pharma dark:text-emerald-400 font-bold" aria-label="Included" />
                    </div>
                  ) : (
                    <Minus size={16} className="text-gray-300 dark:text-gray-600 mx-auto" aria-label="Not included" />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ComparisonTable;
