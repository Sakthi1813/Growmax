import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Atom } from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from '../ui/Container';

export default function CtaBanner() {
  return (
    <section className="py-20 relative overflow-hidden">
      <Container className="relative z-10">
        <div className="relative rounded-3xl overflow-hidden p-10 md:p-16 text-center text-white bg-gradient-to-br from-[#041D3C] via-[#05294E] to-[#04281E] border border-emerald-500/30 shadow-2xl shadow-black/50">
          {/* Bioluminescent ambient background glows */}
          <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-pharma/30 blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-sky-500/25 blur-[100px] pointer-events-none" />

          {/* Whisper-light hexagonal chemical watermark */}
          <div
            className="absolute inset-0 opacity-25 pointer-events-none"
            style={{
              maskImage: 'radial-gradient(circle at 50% 50%, black 0%, transparent 75%)',
              WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black 0%, transparent 75%)',
            }}
          >
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="cta-hex-pattern" x="0" y="0" width="70" height="80.82" patternUnits="userSpaceOnUse">
                  <polygon
                    points="35,3 67,21 67,59 35,77 3,59 3,21"
                    stroke="rgba(0, 160, 100, 0.3)"
                    strokeWidth="0.6"
                    fill="none"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#cta-hex-pattern)" />
            </svg>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative z-10 max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 mb-5">
              <Atom size={14} className="animate-spin duration-[12000ms]" />
              <span>Initiate Your Computational Campaign</span>
            </div>

            <h2 className="font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight">
              Ready to Accelerate Your{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-200">
                Drug Discovery Pipeline?
              </span>
            </h2>

            <p className="text-base sm:text-lg mt-5 text-gray-200 leading-relaxed">
              Consult directly via WhatsApp or email. Whether you need a 100 ns run (up to 2 days), 200 ns (up to 3 days), 300 ns (up to 5 days), or custom docking libraries, RMSD, RMSF, HB &amp; Rg plots are always included.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="bg-gradient-to-r from-pharma to-teal-500 hover:from-pharma-dark hover:to-teal-600 text-white rounded-full px-8 py-3.5 font-bold text-sm inline-flex items-center gap-2 transition-all shadow-xl shadow-pharma/35 hover:shadow-pharma/50 hover:-translate-y-0.5"
              >
                <span>Request Project Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/pricing"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full px-7 py-3.5 font-semibold text-sm inline-flex items-center gap-2 transition-all backdrop-blur-md"
              >
                <Sparkles className="w-4 h-4 text-emerald-300" />
                <span>Browse Full Pricing List</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
