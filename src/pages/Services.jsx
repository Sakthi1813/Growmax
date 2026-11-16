import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Dna } from 'lucide-react';
import Container from '../components/ui/Container';
import { services } from '../data/services';
import ServiceCard from '../components/services/ServiceCard';
import ProcessTimeline from '../components/services/ProcessTimeline';
import CtaBanner from '../components/home/CtaBanner';

const Services = () => {
  return (
    <>
      <Helmet>
        <title>Computational Biophysics Services | GrowMax</title>
        <meta
          name="description"
          content="Explore GrowMax's comprehensive computational drug discovery services including molecular docking, MD simulation (50–500 ns), MM-GBSA calculations, PCA analysis, and Free Energy Landscape mapping."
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
              <pattern id="hex-services" x="0" y="0" width="70" height="80.82" patternUnits="userSpaceOnUse">
                <polygon
                  points="35,3 67,21 67,59 35,77 3,59 3,21"
                  stroke="rgba(0, 160, 100, 0.3)"
                  strokeWidth="0.6"
                  fill="none"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hex-services)" />
          </svg>
        </div>

        {/* Ambient glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-pharma/20 rounded-full blur-[100px] pointer-events-none" />

        <Container className="relative z-10">
          <nav className="text-gray-400 text-sm mb-4">
            <Link to="/" className="hover:text-emerald-400 transition-colors">
              Home
            </Link>
            <span className="mx-2">&gt;</span>
            <span className="text-gray-200">Services</span>
          </nav>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 mb-4">
            <Dna size={14} />
            <span>End-to-End Computational Discovery</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Our In Silico Services</h1>
          <p className="text-gray-300 mt-3 max-w-2xl mx-auto leading-relaxed">
            From virtual ligand screening to atomistic 500 ns molecular dynamics simulations and free energy surface mapping, we accelerate drug discovery pipelines with unmatched biophysical precision.
          </p>
        </Container>
      </section>

      {/* Services List */}
      <section className="py-20 relative">
        <Container>
          <div className="space-y-16 sm:space-y-24">
            {services.map((service, index) => (
              <div key={service.id || index}>
                <ServiceCard service={service} reversed={index % 2 !== 0} index={index} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ProcessTimeline />
      <CtaBanner />
    </>
  );
};

export default Services;
