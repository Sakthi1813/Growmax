import React from 'react';
import { motion } from 'framer-motion';
import { Send, Users, Cpu, FileCheck } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';

const steps = [
  {
    number: 1,
    title: 'Protocol Enquiry',
    description: 'Submit your target PDB accession, ligand SMILES, and computational requirements.',
    icon: Send,
  },
  {
    number: 2,
    title: 'Consultation & Scoping',
    description: 'Our biophysicists review binding sites, force fields, and equilibration parameters.',
    icon: Users,
  },
  {
    number: 3,
    title: 'HPC Simulation Run',
    description: 'GPU-accelerated MD trajectory generation (GROMACS/AMBER) & MM-GBSA scoring.',
    icon: Cpu,
  },
  {
    number: 4,
    title: 'Report & Raw Data',
    description: 'Receive RMSD/RMSF plots, PyMOL renders, raw DCD/XTC trajectories & manuscript write-ups.',
    icon: FileCheck,
  },
];

const ProcessTimeline = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <SectionTitle
        title="Our Rigorous 4-Step Process"
        subtitle="A validated computational pipeline engineered for biophysical fidelity, auditability, and speed."
      />
      <div className="max-w-6xl mx-auto px-4 mt-16">
        {/* Desktop: Horizontal Timeline */}
        <div className="hidden md:flex justify-between items-start relative">
          {/* Connecting Line */}
          <div
            className="absolute top-7 left-12 right-12 h-0.5 bg-gradient-to-r from-pharma via-sky-500 to-teal-400 opacity-40"
            aria-hidden="true"
          />

          {steps.map((step, index) => {
            const StepIcon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center relative z-10 flex-1 px-4"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pharma to-teal-600 text-white flex items-center justify-center font-bold text-lg shadow-xl shadow-pharma/30 border-2 border-white/20">
                  <StepIcon size={22} />
                </div>
                <span className="mt-3 text-xs font-bold uppercase tracking-widest text-pharma dark:text-emerald-400">
                  Stage 0{step.number}
                </span>
                <h4 className="font-bold text-navy dark:text-white text-base mt-1">
                  {step.title}
                </h4>
                <p className="text-muted dark:text-gray-300 text-xs sm:text-sm mt-2 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile: Vertical Timeline */}
        <div className="flex flex-col md:hidden relative pl-12 space-y-8">
          {/* Vertical Line */}
          <div
            className="absolute top-4 bottom-4 left-6 w-0.5 bg-gradient-to-b from-pharma via-sky-500 to-teal-400 opacity-40"
            aria-hidden="true"
          />

          {steps.map((step, index) => {
            const StepIcon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                viewport={{ once: true }}
                className="relative flex items-start gap-4"
              >
                <div className="absolute -left-12 w-12 h-12 rounded-2xl bg-gradient-to-br from-pharma to-teal-600 text-white flex items-center justify-center font-bold text-sm shadow-lg shadow-pharma/30 border-2 border-white/20 shrink-0">
                  <StepIcon size={18} />
                </div>
                <div className="pt-0.5">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-pharma dark:text-emerald-400">
                    Stage 0{step.number}
                  </span>
                  <h4 className="font-bold text-navy dark:text-white text-base">
                    {step.title}
                  </h4>
                  <p className="text-muted dark:text-gray-300 text-xs mt-1.5 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;
