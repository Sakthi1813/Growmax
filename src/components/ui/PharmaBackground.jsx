import React from 'react';

/**
 * PharmaBackground
 * Inspired by premier computational biology & pharma platforms
 * (Schrödinger, Recursion, Isomorphic Labs, Relay Therapeutics)
 *
 * Features:
 * - Bioluminescent ambient glowing mesh orbs (emerald, cyan, sapphire)
 * - Animated drifting molecular nodes & chemical bond networks
 * - Topographic Free Energy Landscape (FEL) contour isoclines
 * - High-precision laboratory microplate digital grid
 */
export default function PharmaBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none -z-10 overflow-hidden select-none transition-colors duration-700"
    >
      {/* ── Base Gradient Canvas ─────────────────────────────────────────── */}
      <div className="absolute inset-0 bg-[#F4F8F6] dark:bg-[#040813] transition-colors duration-700" />

      {/* ── Bioluminescent Ambient Glowing Mesh Orbs ──────────────────────── */}
      {/* Top-left: Emerald / Pharma Green Glow */}
      <div className="absolute -top-32 -left-32 w-[550px] h-[550px] rounded-full bg-emerald-500/15 dark:bg-[#00A064]/22 blur-[130px] animate-pulse duration-[8000ms]" />

      {/* Top-right: Electric Cyan / Bioinformatics Azure */}
      <div className="absolute top-10 -right-28 w-[600px] h-[600px] rounded-full bg-sky-400/15 dark:bg-[#0284C7]/20 blur-[140px] animate-pulse duration-[10000ms]" />

      {/* Mid-screen: Deep Indigo / Quantum Chemistry Void */}
      <div className="absolute top-[45%] -left-40 w-[650px] h-[650px] rounded-full bg-teal-500/10 dark:bg-[#0F766E]/18 blur-[150px] animate-pulse duration-[12000ms]" />

      {/* Bottom-right: Bioluminescent Mint Spark */}
      <div className="absolute bottom-10 right-0 w-[500px] h-[500px] rounded-full bg-emerald-400/12 dark:bg-[#10B981]/18 blur-[130px] animate-pulse duration-[9000ms]" />

      {/* Center ambient glow */}
      <div className="absolute top-[30%] left-[35%] w-[450px] h-[450px] rounded-full bg-blue-600/8 dark:bg-[#1E3A8A]/25 blur-[160px]" />

      {/* ── Topographic Free Energy Landscape (FEL) Waves & Molecular Lattice ── */}
      <svg
        className="absolute inset-0 w-full h-full opacity-15 dark:opacity-12"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          {/* Subtle gradient for contour lines */}
          <linearGradient id="fel-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00A064" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#0284C7" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.05" />
          </linearGradient>

          <linearGradient id="fel-grad-2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.25" />
            <stop offset="70%" stopColor="#00A064" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0.05" />
          </linearGradient>

          {/* Benzene / Hexagonal Carbon Framework Pattern */}
          <pattern
            id="pharma-hex-lattice"
            x="0"
            y="0"
            width="120"
            height="138.56"
            patternUnits="userSpaceOnUse"
          >
            {/* Hexagon 1 */}
            <polygon
              points="60,6 114,37 114,101 60,132 6,101 6,37"
              fill="none"
              stroke="currentColor"
              className="text-emerald-900/5 dark:text-emerald-400/5"
              strokeWidth="0.5"
            />
            {/* Inner benzene ring */}
            <circle
              cx="60"
              cy="69.28"
              r="28"
              fill="none"
              stroke="currentColor"
              className="text-teal-900/5 dark:text-teal-400/5"
              strokeWidth="0.5"
              strokeDasharray="4 4"
            />
            {/* Vertex nodes (Atoms) */}
            <circle cx="60" cy="6" r="1.5" className="fill-emerald-600/20 dark:fill-emerald-400/20" />
            <circle cx="114" cy="37" r="1" className="fill-sky-600/20 dark:fill-sky-400/20" />
            <circle cx="114" cy="101" r="1.5" className="fill-emerald-600/20 dark:fill-emerald-400/20" />
            <circle cx="60" cy="132" r="1" className="fill-teal-600/20 dark:fill-teal-400/20" />
            <circle cx="6" cy="101" r="1.5" className="fill-sky-600/20 dark:fill-sky-400/20" />
            <circle cx="6" cy="37" r="1" className="fill-emerald-600/20 dark:fill-emerald-400/20" />
          </pattern>

          {/* High-Precision Lab Microplate Dot Grid */}
          <pattern
            id="microplate-grid"
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="16"
              cy="16"
              r="0.8"
              className="fill-slate-900/5 dark:fill-emerald-400/10"
            />
          </pattern>
        </defs>

        {/* Microplate Dot Grid Canvas */}
        <rect width="100%" height="100%" fill="url(#microplate-grid)" />

        {/* Hexagonal Benzene Framework Layer */}
        <rect width="100%" height="100%" fill="url(#pharma-hex-lattice)" />

        {/* Flowing Energy Landscape (FEL) Topographic Isoclines */}
        <g className="transition-all duration-1000">
          <path
            d="M -100,280 C 300,150 650,420 1200,260 S 1800,120 2200,320"
            fill="none"
            stroke="url(#fel-grad-1)"
            strokeWidth="1.5"
            strokeDasharray="8 6"
          />
          <path
            d="M -100,360 C 250,220 700,500 1300,340 S 1750,200 2200,410"
            fill="none"
            stroke="url(#fel-grad-1)"
            strokeWidth="1"
          />
          <path
            d="M -100,440 C 350,300 800,580 1400,420 S 1800,280 2200,490"
            fill="none"
            stroke="url(#fel-grad-2)"
            strokeWidth="1.5"
          />
          <path
            d="M -100,720 C 400,580 850,860 1450,700 S 1900,540 2200,780"
            fill="none"
            stroke="url(#fel-grad-2)"
            strokeWidth="1.2"
            strokeDasharray="6 4"
          />
          <path
            d="M -100,820 C 320,670 780,940 1380,800 S 1820,640 2200,890"
            fill="none"
            stroke="url(#fel-grad-1)"
            strokeWidth="1"
          />
        </g>
      </svg>

      {/* ── Floating Animated Micro-Molecules ────────────────────────────── */}
      <div className="absolute top-28 left-[12%] w-16 h-16 opacity-30 dark:opacity-40 animate-float pointer-events-none">
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          <line x1="20" y1="50" x2="50" y2="20" stroke="#00A064" strokeWidth="2" />
          <line x1="50" y1="20" x2="80" y2="50" stroke="#0EA5E9" strokeWidth="2" />
          <line x1="80" y1="50" x2="50" y2="80" stroke="#00A064" strokeWidth="2" />
          <line x1="50" y1="80" x2="20" y2="50" stroke="#0EA5E9" strokeWidth="2" />
          <circle cx="20" cy="50" r="5" fill="#00A064" />
          <circle cx="50" cy="20" r="6" fill="#0EA5E9" />
          <circle cx="80" cy="50" r="5" fill="#00A064" />
          <circle cx="50" cy="80" r="6" fill="#0EA5E9" />
          <circle cx="50" cy="50" r="3" fill="#10B981" />
        </svg>
      </div>

      <div
        className="absolute top-[58%] right-[10%] w-24 h-24 opacity-25 dark:opacity-35 animate-float pointer-events-none"
        style={{ animationDelay: '3s', animationDuration: '8s' }}
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
          <line x1="30" y1="30" x2="70" y2="30" stroke="#00A064" strokeWidth="2" />
          <line x1="70" y1="30" x2="90" y2="65" stroke="#00A064" strokeWidth="2" />
          <line x1="90" y1="65" x2="50" y2="90" stroke="#0284C7" strokeWidth="2" />
          <line x1="50" y1="90" x2="10" y2="65" stroke="#00A064" strokeWidth="2" />
          <line x1="10" y1="65" x2="30" y2="30" stroke="#0284C7" strokeWidth="2" />
          <circle cx="30" cy="30" r="5" fill="#00A064" />
          <circle cx="70" cy="30" r="5" fill="#0EA5E9" />
          <circle cx="90" cy="65" r="6" fill="#10B981" />
          <circle cx="50" cy="90" r="5" fill="#00A064" />
          <circle cx="10" cy="65" r="6" fill="#0284C7" />
        </svg>
      </div>

      {/* ── Vignette & Depth Mask ────────────────────────────────────────── */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/10 dark:to-black/30 pointer-events-none" />
    </div>
  );
}
