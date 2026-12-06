// ─────────────────────────────────────────────────────────────────────────────
// GrowMax - Official Price List (Base currency: Indian Rupees ₹ INR)
// All USD ($) and EUR (€) prices are direct currency conversions from INR:
//   1 USD ≈ ₹93.20
//   1 EUR ≈ ₹100.80
// ─────────────────────────────────────────────────────────────────────────────

export const EXCHANGE_RATES = {
  USD_IN_INR: 93.2,
  EUR_IN_INR: 100.8,
};

export const currencySymbols = {
  INR: '₹',
  USD: '$',
  EUR: '€',
};

const toUsd = (inr) => (inr != null ? Number((inr / EXCHANGE_RATES.USD_IN_INR).toFixed(2)) : null);
const toEur = (inr) => (inr != null ? Number((inr / EXCHANGE_RATES.EUR_IN_INR).toFixed(2)) : null);

// ── MD Simulation (apo-protein baseline) ──
// Includes RMSD, RMSF, HB (H-bond) & Rg plots + raw trajectory data.
// Additional analyses / custom modifications incur extra charges.
const mdBaseInr = [
  { length: '50 ns',  inr: 750,  turnaround: '≤ 2 days' },
  { length: '100 ns', inr: 1500, turnaround: 'Up to 2 days' },
  { length: '200 ns', inr: 1800, turnaround: 'Up to 3 days' },
  { length: '300 ns', inr: 2100, turnaround: 'Up to 5 days' },
  { length: '500 ns', inr: 2600, turnaround: 'On request' },
];

export const mdSimulationPricing = mdBaseInr.map((row) => ({
  ...row,
  usd: toUsd(row.inr),
  eur: toEur(row.inr),
}));

// ── Add-on Analyses (Extra charges apply) ──
const addOnBaseInr = [
  { service: 'MM-GBSA (per complex)', inr: 400 },
  { service: 'PCA',                   inr: 300 },
  { service: 'FEL',                   inr: 300 },
  { service: 'PCA + FEL Bundle',      inr: 500 },
  { service: 'PyMOL Video',           inr: 250 },
  { service: 'Interaction Diagrams',  inr: null, note: 'Custom quote' },
  { service: 'PrankWeb Binding Site', inr: null, note: 'Custom quote' },
];

export const addOnPricing = addOnBaseInr.map((row) => ({
  ...row,
  usd: toUsd(row.inr),
  eur: toEur(row.inr),
}));

// ── Molecular Docking ──
const dockingBaseInr = [
  { service: 'Per ligand',  inr: null, note: 'Custom quote' },
  { service: '10 ligands',  inr: null, note: 'Custom quote' },
  { service: '50 ligands',  inr: 300,  note: null },
  { service: '50+ ligands', inr: null, note: 'Custom quote' },
];

export const dockingPricing = dockingBaseInr.map((row) => ({
  ...row,
  usd: toUsd(row.inr),
  eur: toEur(row.inr),
}));

// ── Research Reports ──
const reportBaseInr = [
  { type: 'Summary',          inr: 200 },
  { type: 'Full Report',      inr: 600 },
  { type: 'Manuscript-Ready', inr: 1500 },
];

export const reportPricing = reportBaseInr.map((row) => ({
  ...row,
  usd: toUsd(row.inr),
  eur: toEur(row.inr),
}));
