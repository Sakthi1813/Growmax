import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Dna } from 'lucide-react';
import Container from '../components/ui/Container';
import Card from '../components/ui/Card';
import ContactInfo from '../components/contact/ContactInfo';
import ContactForm from '../components/contact/ContactForm';

const Contact = () => {
  return (
    <>
      <Helmet>
        <title>Enquire &amp; Protocol Consultation | GrowMax</title>
        <meta
          name="description"
          content="Contact GrowMax via WhatsApp or email for MD simulation (50–500 ns), molecular docking, MM-GBSA, PCA, and FEL research enquiries."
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
              <pattern id="hex-contact" x="0" y="0" width="70" height="80.82" patternUnits="userSpaceOnUse">
                <polygon
                  points="35,3 67,21 67,59 35,77 3,59 3,21"
                  stroke="rgba(0, 160, 100, 0.3)"
                  strokeWidth="0.6"
                  fill="none"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hex-contact)" />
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
            <span className="text-gray-200">Contact</span>
          </nav>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30 mb-4">
            <Dna size={14} />
            <span>Direct WhatsApp &amp; Email Consultation</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Initiate a Research Enquiry</h1>
          <p className="text-gray-300 mt-3 max-w-2xl mx-auto leading-relaxed">
            Share your target macromolecule, ligand count, or desired simulation length (50–500 ns). Enquiries are routed straight to WhatsApp with an email backup for fast confirmation.
          </p>
        </Container>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20 relative">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-stretch">
            <div className="lg:col-span-2">
              <ContactInfo />
            </div>
            <div className="lg:col-span-3">
              <Card className="p-8 sm:p-10 h-full">
                <ContactForm />
              </Card>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Contact;
