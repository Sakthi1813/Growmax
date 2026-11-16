// ─────────────────────────────────────────────────────────────────────────────
// GrowMax Computational Drug Discovery - Audited Official Price List
// Exchange rates used for international parity:
// 1 USD = 0.92 EUR (1 EUR = 1.09 USD)
// 1 USD = 84 INR (for reference)
// ─────────────────────────────────────────────────────────────────────────────

export const conversionRates = {
  INR: 1,
  USD: 1 / 84,
  EUR: 0.92 / 84,
};

export const currencySymbols = {
  INR: '₹',
  USD: '$',
  EUR: '€',
};

// ── MD Simulation (apo-protein, includes RMSD, RMSF, H-bond, Rg plots + raw data) ──
export const mdSimulationPricing = [
  { length: '50 ns',  inr: 750,  usd: 70,  eur: 65  },
  { length: '100 ns', inr: 1500, usd: 130, eur: 120 },
  { length: '200 ns', inr: 1800, usd: 240, eur: 220 },
  { length: '300 ns', inr: 2100, usd: 340, eur: 315 },
  { length: '500 ns', inr: 2600, usd: 550, eur: 505 },
];

// ── Add-on analyses ──
export const addOnPricing = [
  { service: 'MM-GBSA (per complex)', inr: 400,  usd: 60,  eur: 55  },
  { service: 'PCA',                    inr: 300,  usd: 50,  eur: 46  },
  { service: 'FEL',                    inr: 300,  usd: 60,  eur: 55  },
  { service: 'PCA + FEL Bundle',       inr: 500,  usd: 100, eur: 92  },
  { service: 'PyMOL Video',            inr: 250,  usd: 30,  eur: 28  },
  { service: 'Interaction Diagrams',   inr: null, usd: 30,  eur: 28, inrNote: 'Quote / ₹250' },
  { service: 'PrankWeb Binding Site',  inr: null, usd: 20,  eur: 18, inrNote: 'Quote / ₹150' },
];

// ── Docking ──
export const dockingPricing = [
  { service: 'Per ligand',   inr: null, usd: '15–25', eur: '14–23', note: '₹15–25 / ligand (India)' },
  { service: '10 ligands',  inr: null, usd: 120,     eur: 110,     note: 'Custom / ₹120 (India)' },
  { service: '50 ligands',  inr: 300,  usd: 450,     eur: 415,     note: null },
  { service: '50+ ligands', inr: null, usd: null,    eur: null,    note: 'Custom quote' },
];

// ── Reports ──
export const reportPricing = [
  { type: 'Summary',          inr: 200,  usd: 60,        eur: 55 },
  { type: 'Full Report',      inr: 600,  usd: 120,       eur: 110 },
  { type: 'Manuscript-Ready', inr: 1500, usd: '150–200', eur: '140–185' },
];

// ── Tiered Packages (Basic / Standard / Premium) ──
// Values reflect official pricing from document:
// Basic: 50 ns MD simulation (India ₹750, Intl $70, €65)
// Standard: 500 ns MD simulation + PCA/FEL bundle (India ₹2,600, Intl $550, €505)
// Premium: 500 ns MD + Docking + PyMOL + Manuscript Report (India ₹4,850, Intl $850, €780)
export const pricing = [
  {
    id: 'basic',
    name: 'Basic',
    inrPrice: 750,
    usdPrice: 70,
    eurPrice: 65,
    period: 'project',
    popular: false,
    description: 'MD Simulation (50 ns, apo-protein) with RMSD, RMSF, H-bond & Rg plots.',
    features: [
      'MD Simulation – 50 ns',
      'RMSD, RMSF, H-bond & Rg plots',
      'Raw trajectory data included',
      'Summary Report',
      'Email Support',
    ],
  },
  {
    id: 'standard',
    name: 'Standard',
    inrPrice: 2600,
    usdPrice: 550,
    eurPrice: 505,
    period: 'project',
    popular: true,
    description: 'Full 500 ns simulation with PCA, FEL and advanced analysis bundle.',
    features: [
      'Everything in Basic',
      'MD Simulation – 500 ns',
      'PCA + FEL Bundle',
      'MM-GBSA Calculation',
      'Full Report',
      'Priority Support',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    inrPrice: 4850,
    usdPrice: 850,
    eurPrice: 780,
    period: 'project',
    popular: false,
    description: 'Complete analysis suite with docking, simulation, and manuscript report.',
    features: [
      'Everything in Standard',
      'Molecular Docking (10 ligands)',
      'PyMOL Visualization Video',
      'Interaction Diagrams',
      'Manuscript-Ready Report',
      'Dedicated Scientist',
      '24/7 Support',
    ],
  },
];

export default pricing;
