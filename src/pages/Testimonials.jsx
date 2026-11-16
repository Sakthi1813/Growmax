import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Award } from 'lucide-react';
import Container from '../components/ui/Container';
import TestimonialCarousel from '../components/testimonials/TestimonialCarousel';
import CtaBanner from '../components/home/CtaBanner';

const Testimonials = () => {
  return (
    <>
      <Helmet>
        <title>Client Reviews &amp; Validations | GrowMax</title>
        <meta
          name="description"
          content="See what structural biophysicists, medicinal chemists, and biotech executives say about GrowMax's MD simulations, docking, and free energy calculations."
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
              <pattern id="hex-testimonials" x="0" y="0" width="70" height="80.82" patternUnits="userSpaceOnUse">
                <polygon
                  points="35,3 67,21 67,59 35,77 3,59 3,21"
                  stroke="rgba(0, 160, 100, 0.3)"
                  strokeWidth="0.6"
                  fill="none"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hex-testimonials)" />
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
            <span className="text-gray-200">Reviews &amp; Testimonials</span>
          </nav>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 mb-4">
            <Award size={14} />
            <span>Independent Scientific Validation</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Peer Validations &amp; Reviews</h1>
          <p className="text-gray-300 mt-3 max-w-2xl mx-auto leading-relaxed">
            Trusted by biopharmaceutical discovery teams and university institutes worldwide for rigorous, reproducible in silico biophysics.
          </p>
        </Container>
      </section>

      <TestimonialCarousel />
      <CtaBanner />
    </>
  );
};

export default Testimonials;
