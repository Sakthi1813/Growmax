export const services = [
  {
    id: 'molecular-docking',
    title: 'Molecular Docking',
    shortDescription: 'Predict binding modes and interactions with high accuracy.',
    fullDescription:
      'Our molecular docking service predicts how small molecules bind to target proteins. We deliver binding pose predictions, interaction analysis, and comprehensive scoring for single ligands, 10-ligand panels, 50-ligand sets, or custom 50+ ligand screening libraries.',
    icon: 'Target',
    features: [
      'Single ligand to 50+ ligand virtual screening',
      'Binding pose prediction & ranking',
      'Interaction analysis & diagrams (add-on)',
      'PrankWeb binding site prediction (add-on)',
      'Detailed docking results',
    ],
    turnaround: 'Up to 2–3 days',
    pricingByCurrency: {
      INR: '₹300 (50 ligands) • Custom (<50)',
      USD: '$3.22 (50 ligands) • Custom (<50)',
      EUR: '€2.98 (50 ligands) • Custom (<50)',
    },
    pricing: '₹300 / $3.22 / €2.98 (50 ligands)',
  },
  {
    id: 'md-simulation',
    title: 'MD Simulation',
    shortDescription: 'Production runs (50–500 ns) with RMSD, RMSF, HB & Rg plots included.',
    fullDescription:
      'Our molecular dynamics simulation service captures biomolecular stability and dynamics from 50 ns to 500 ns. For all MD simulations, RMSD, RMSF, H-bond (HB), and Radius of Gyration (Rg) plots along with raw data are provided. Extra charges apply for anything beyond these standard deliverables or for non-apo complexes.',
    icon: 'Activity',
    features: [
      'Apo-protein baseline: 50 ns to 500 ns runs',
      '100 ns: up to 2 days • 200 ns: up to 3 days • 300 ns: up to 5 days',
      'RMSD, RMSF, H-Bond (HB) & Rg plots given for all runs',
      'Raw trajectory data included',
      'Extra charges apply for additional analyses or custom systems',
    ],
    turnaround: 'Up to 2–5 days (100–300 ns)',
    pricingByCurrency: {
      INR: '₹750* (50 ns) – ₹2,600* (500 ns)',
      USD: '$8.05* (50 ns) – $27.90* (500 ns)',
      EUR: '€7.44* (50 ns) – €25.79* (500 ns)',
    },
    pricing: 'From ₹750* / $8.05* / €7.44* (50 ns)',
  },
  {
    id: 'mm-gbsa',
    title: 'MM-GBSA Calculation',
    shortDescription: 'Compute binding free energies per complex with high precision.',
    fullDescription:
      'Offered as an add-on analysis for MD simulations to estimate ligand binding free energies (per complex) and rank lead candidates with energetic rigor.',
    icon: 'Calculator',
    features: [
      'Per-complex binding free energy estimation',
      'Energy decomposition breakdown',
      'Comparative candidate ranking',
      'Publication-ready tabular results',
    ],
    turnaround: 'Add-on analysis',
    pricingByCurrency: {
      INR: '₹400 per complex',
      USD: '$4.29 per complex',
      EUR: '€3.97 per complex',
    },
    pricing: '₹400 / $4.29 / €3.97 per complex',
  },
  {
    id: 'pca-analysis',
    title: 'PCA Analysis',
    shortDescription: 'Extract dominant motions and conformational shifts from MD runs.',
    fullDescription:
      'Offered as an individual add-on analysis or bundled with Free Energy Landscape (PCA + FEL bundle) to isolate essential collective motions and conformational clustering across your MD trajectory.',
    icon: 'BarChart3',
    features: [
      'Principal component extraction',
      'Variance & conformational clustering',
      '2D/3D PCA projections',
      'Available standalone or as PCA + FEL bundle',
    ],
    turnaround: 'Add-on analysis',
    pricingByCurrency: {
      INR: '₹300 (PCA) • ₹500 (PCA + FEL)',
      USD: '$3.22 (PCA) • $5.36 (PCA + FEL)',
      EUR: '€2.98 (PCA) • €4.96 (PCA + FEL)',
    },
    pricing: '₹300 / $3.22 / €2.98 (add-on)',
  },
  {
    id: 'free-energy-landscape',
    title: 'Free Energy Landscape (FEL)',
    shortDescription: 'Map stable conformational energy basins from simulation trajectories.',
    fullDescription:
      'Constructs conformational energy surfaces from MD trajectory data to pinpoint low-energy metastable states. Available as an individual add-on or discounted PCA + FEL bundle.',
    icon: 'Mountain',
    features: [
      'Free energy surface construction',
      'Metastable state identification',
      'Energy basin visualization',
      'Discounted PCA + FEL bundle option',
    ],
    turnaround: 'Add-on analysis',
    pricingByCurrency: {
      INR: '₹300 (FEL) • ₹500 (PCA + FEL)',
      USD: '$3.22 (FEL) • $5.36 (PCA + FEL)',
      EUR: '€2.98 (FEL) • €4.96 (PCA + FEL)',
    },
    pricing: '₹300 / $3.22 / €2.98 (add-on)',
  },
  {
    id: 'reports',
    title: 'Research Reports',
    shortDescription: 'Choose Summary, Full Report, or Manuscript-Ready documentation.',
    fullDescription:
      'Clear, structured scientific write-ups tailored to your research stage — from concise Summary highlights to Full Reports and journal-formatted Manuscript-Ready documentation.',
    icon: 'FileText',
    features: [
      'Summary report (₹200 / $2.15 / €1.98)',
      'Full report (₹600 / $6.44 / €5.95)',
      'Manuscript-ready (₹1,500 / $16.09 / €14.88)',
      'PyMOL videos & interaction diagrams (add-ons)',
    ],
    turnaround: 'Included on request',
    pricingByCurrency: {
      INR: '₹200 – ₹1,500',
      USD: '$2.15 – $16.09',
      EUR: '€1.98 – €14.88',
    },
    pricing: 'From ₹200 / $2.15 / €1.98',
  },
];

export default services;
