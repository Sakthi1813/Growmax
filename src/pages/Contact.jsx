import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { MapPin, Navigation, ExternalLink, Dna } from 'lucide-react';
import Container from '../components/ui/Container';
import Card from '../components/ui/Card';
import ContactInfo from '../components/contact/ContactInfo';
import ContactForm from '../components/contact/ContactForm';
import siteConfig from '../data/siteConfig';

const Contact = () => {
  return (
    <>
      <Helmet>
        <title>Initiate Protocol Consultation | GrowMax Discovery Labs</title>
        <meta
          name="description"
          content="Get in touch with GrowMax for computational drug discovery inquiries, MD simulation project scoping, virtual docking batches, or research partnership opportunities."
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
            <span>Consultation &amp; Protocol Scoping</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Initiate an In Silico Campaign</h1>
          <p className="text-gray-300 mt-3 max-w-2xl mx-auto leading-relaxed">
            Have a structural target or library ready for screening? Send us your study parameters and our biophysicists will provide a detailed proposal and timeline within 24 hours.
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

          {/* Map Section */}
          <div className="mt-16">
            <div className="relative rounded-3xl overflow-hidden border border-emerald-500/30 shadow-2xl bg-[#081222] min-h-[340px] flex items-center justify-center">
              {/* Stylized background map grid pattern */}
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#00A064" strokeWidth="0.8" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#map-grid)" />
                </svg>
              </div>

              {/* Curved roadway / trajectory accents */}
              <div className="absolute inset-0 opacity-25 pointer-events-none">
                <svg viewBox="0 0 800 300" className="w-full h-full" fill="none">
                  <path d="M-50,150 Q200,50 400,160 T850,140" stroke="#00A064" strokeWidth="3" />
                  <path d="M200,-50 Q400,200 600,120 T900,320" stroke="#0EA5E9" strokeWidth="2.5" strokeDasharray="6,6" />
                </svg>
              </div>

              {/* Center Location Pin with Glow */}
              <div className="relative z-10 text-center px-8 py-8 max-w-md mx-auto bg-[#040C1A]/90 backdrop-blur-xl rounded-2xl border border-emerald-500/40 shadow-2xl">
                <div className="relative inline-flex items-center justify-center mb-4">
                  <span className="absolute w-12 h-12 rounded-full bg-pharma/40 animate-ping" />
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pharma to-teal-600 text-white flex items-center justify-center shadow-lg relative z-10">
                    <MapPin className="w-6 h-6" />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-1">GrowMax Discovery Labs</h3>
                <p className="text-gray-300 text-sm mb-5">
                  {siteConfig.address}
                </p>

                <div className="inline-flex items-center gap-3">
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-pharma to-teal-600 text-white text-xs font-bold px-4 py-2 rounded-full hover:from-pharma-dark hover:to-teal-700 transition shadow-md shadow-pharma/30"
                  >
                    <Navigation className="w-3.5 h-3.5" /> Get Directions
                  </a>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-gray-300 hover:text-white text-xs font-medium"
                  >
                    Open in Maps <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
};

export default Contact;
