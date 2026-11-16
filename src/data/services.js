export const services = [
  {
    id: 'molecular-docking',
    title: 'Molecular Docking',
    shortDescription: 'Predict binding modes and interactions with high accuracy.',
    fullDescription:
      'Our molecular docking service leverages state-of-the-art algorithms to predict how small molecules bind to target proteins. We deliver detailed interaction maps, binding pose predictions, and comprehensive scoring to accelerate your drug discovery pipeline. Packages from a single ligand to 50+ ligand high-throughput screening are available.',
    icon: 'Target',
    features: [
      'High-throughput virtual screening',
      'Binding pose prediction & ranking',
      'Interaction analysis & diagrams',
      'PrankWeb binding site prediction',
      'Detailed docking report',
    ],
    turnaround: '3–5 business days',
    pricing: 'From ₹15 / $15 / €14 per ligand',
  },
  {
    id: 'md-simulation',
    title: 'MD Simulation',
    shortDescription: 'Explore dynamic behaviour and stability at the molecular level.',
    fullDescription:
      'Our molecular dynamics simulation service captures the time-dependent behaviour of biomolecular systems with high fidelity. We provide fully equilibrated systems, production-grade trajectories, and in-depth analyses including RMSD, RMSF, hydrogen bond profiling, and radius of gyration. Simulation lengths from 50 ns to 500 ns are available for apo-proteins, protein–ligand complexes, membrane proteins and more.',
    icon: 'Activity',
    features: [
      'System setup & equilibration',
      'Production MD runs (50–500 ns)',
      'RMSD, RMSF, H-bond & Rg plots',
      'Raw trajectory data included',
      'Comprehensive simulation report',
    ],
    turnaround: '5–7 business days',
    pricing: 'From ₹750 / $70 / €65 (50 ns)',
  },
  {
    id: 'mm-gbsa',
    title: 'MM-GBSA Calculation',
    shortDescription: 'Compute binding free energies with robust, reliable precision.',
    fullDescription:
      'Our MM-GBSA calculation service provides accurate binding free energy estimates to rank and compare ligand candidates. We deliver per-residue energy decomposition, comparative assessments, and statistically rigorous results ready for publication.',
    icon: 'Calculator',
    features: [
      'Binding free energy estimation',
      'Per-residue energy decomposition',
      'Comparative binding assessment',
      'Statistical analysis',
      'Publication-ready results',
    ],
    turnaround: '3–5 business days',
    pricing: '₹400 / $60 / €55 per complex',
  },
  {
    id: 'pca-analysis',
    title: 'PCA Analysis',
    shortDescription: 'Reduce dimensionality and uncover hidden conformational insights.',
    fullDescription:
      'Our PCA analysis service extracts the most significant motions from complex molecular trajectories, revealing dominant conformational changes. We provide variance analysis, conformational clustering, and intuitive 2D/3D projections to guide your research decisions.',
    icon: 'BarChart3',
    features: [
      'Principal component extraction',
      'Variance & conformational analysis',
      'Conformational clustering',
      '2D/3D PCA projections',
      'Interpretive analysis report',
    ],
    turnaround: '4–6 business days',
    pricing: '₹300 / $50 / €46 (add-on)',
  },
  {
    id: 'free-energy-landscape',
    title: 'Free Energy Landscape (FEL)',
    shortDescription: 'Map energy landscapes and guide decisions with confidence.',
    fullDescription:
      'Our free energy landscape service constructs detailed energy surfaces from simulation data to identify metastable states and transition pathways. We deliver comprehensive maps that characterise energy basins and provide actionable insights for rational drug design.',
    icon: 'Mountain',
    features: [
      'Free energy surface construction',
      'Metastable state identification',
      'Transition pathway analysis',
      'Energy basin characterisation',
      'Visual landscape maps',
    ],
    turnaround: '5–8 business days',
    pricing: '₹300 / $60 / €55 (add-on)',
  },
  {
    id: 'reports',
    title: 'Research Reports',
    shortDescription: 'Professional summary, full, or manuscript-ready write-ups.',
    fullDescription:
      'All our services come with clear, structured reports tailored to your audience — from concise summaries to fully formatted manuscript-ready documents. Choose the level of detail that suits your research or publication needs.',
    icon: 'FileText',
    features: [
      'Summary report (key findings)',
      'Full report (complete analysis)',
      'Manuscript-ready (publication format)',
      'Figures, tables & raw data',
      'Revision support included',
    ],
    turnaround: '1–3 business days',
    pricing: 'From ₹200 / $60 / €55',
  },
];

export default services;
