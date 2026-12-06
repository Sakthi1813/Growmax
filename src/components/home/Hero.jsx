import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, ArrowRight, Dna } from 'lucide-react';
import Button from '../ui/Button';
import Container from '../ui/Container';
import Molecular3DViewer from './Molecular3DViewer';

export default function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[640px] lg:min-h-[88vh] flex items-center bg-gradient-to-br from-[#04162E] via-[#05223F] to-[#032018] text-white">
      {/* 
        Whisper-light, right-aligned hexagonal pattern with radial gradient mask.
        Notice: The mask completely hides the pattern on the left side where the text is,
        so the letters are 100% clean and unobstructed!
      */}
      <div
        className="absolute inset-0 pointer-events-none select-none opacity-40"
        style={{
          maskImage: 'radial-gradient(circle at 75% 45%, black 15%, transparent 65%)',
          WebkitMaskImage: 'radial-gradient(circle at 75% 45%, black 15%, transparent 65%)',
        }}
      >
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hero-hex-light" x="0" y="0" width="70" height="80.82" patternUnits="userSpaceOnUse">
              <polygon
                points="35,3 67,21 67,59 35,77 3,59 3,21"
                stroke="rgba(0, 160, 100, 0.35)"
                strokeWidth="0.8"
                fill="none"
              />
              <circle cx="35" cy="3" r="1.5" fill="rgba(14, 165, 233, 0.4)" />
              <circle cx="67" cy="59" r="1.5" fill="rgba(0, 160, 100, 0.4)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hero-hex-light)" />
        </svg>
      </div>

      {/* Bioluminescent ambient gradient spotlights */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-pharma/20 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/2 -right-20 w-[500px] h-[500px] bg-sky-500/15 rounded-full blur-[140px] pointer-events-none" />

      {/* Left text-shield gradient to guarantee maximum letter clarity and contrast */}
      <div className="absolute inset-y-0 left-0 w-full lg:w-3/5 bg-gradient-to-r from-[#04162E]/90 via-[#04162E]/60 to-transparent pointer-events-none z-0" />

      <Container className="relative z-10 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left column – Main Pitch (Clean, Razor-Sharp Text) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            {/* Scientific Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 mb-6 shadow-sm shadow-emerald-500/20 backdrop-blur-md">
              <Dna size={14} className="animate-spin duration-[15000ms]" />
              <span>Next-Gen In Silico Drug Discovery &amp; MD Simulation</span>
            </div>

            {/* Main Headline with High-Contrast Legibility */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] tracking-tight drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)]">
              Accelerate Lead Discovery With{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-300">
                Atomic Precision
              </span>
            </h1>

            {/* Subtitle / Paragraph */}
            <p className="text-base sm:text-lg text-gray-200 mt-6 max-w-xl leading-relaxed font-normal drop-shadow-[0_1px_8px_rgba(0,0,0,0.5)]">
              Production-grade MD simulations (50–500 ns) with RMSD, RMSF, HB &amp; Rg plots included, alongside molecular docking, MM-GBSA binding free energies, PCA dynamics, and FEL maps.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                variant="primary"
                to="/pricing"
                className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-bold shadow-xl shadow-pharma/30"
              >
                <span>Explore Official Price List</span>
                <ArrowRight className="w-4 h-4" />
              </Button>

              <Button
                variant="secondary"
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-md"
              >
                <MessageSquare className="w-4 h-4 text-emerald-400" />
                <span>Request Custom Quote</span>
              </Button>
            </div>

            {/* Metrics Strip */}
            <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400 tracking-tight drop-shadow-sm">
                  500 ns
                </p>
                <p className="text-xs text-gray-300 font-medium mt-1">MD Simulation Depth</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-sky-400 tracking-tight drop-shadow-sm">
                  2–5 Days
                </p>
                <p className="text-xs text-gray-300 font-medium mt-1">Delivery (100–300 ns)</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-teal-300 tracking-tight drop-shadow-sm">
                  100%
                </p>
                <p className="text-xs text-gray-300 font-medium mt-1">RMSD, RMSF, HB &amp; Rg</p>
              </div>
            </div>
          </motion.div>

          {/* Right column – Interactive 3D Molecular Simulation Structure */}
          <div className="lg:col-span-5 mt-2 lg:mt-0">
            <Molecular3DViewer />
          </div>
        </div>
      </Container>

      {/* Seamless Transition Divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-12 md:h-18 transition-colors duration-700"
          preserveAspectRatio="none"
        >
          <path
            d="M0,40 C320,80 520,10 820,45 C1120,80 1320,20 1440,35 L1440,80 L0,80 Z"
            className="fill-[#F4F8F6] dark:fill-[#040813] transition-colors duration-700"
          />
        </svg>
      </div>
    </section>
  );
}
