import React from 'react';
import { motion } from 'framer-motion';
import { pricing } from '../../data/pricing';
import Button from '../ui/Button';
import SectionTitle from '../ui/SectionTitle';
import Container from '../ui/Container';
import CurrencyToggle from '../ui/CurrencyToggle';
import PricingCard from '../pricing/PricingCard';

export default function PricingPreview() {
  return (
    <section className="py-24 relative overflow-hidden">
      <Container className="relative z-10">
        <SectionTitle
          title="Transparent Research Pricing"
          subtitle="Fixed upfront pricing for India & international institutions. Select your preferred currency to preview real-time converted rates."
        />

        <div className="mt-8 flex justify-center">
          <CurrencyToggle />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14 max-w-5xl mx-auto">
          {pricing.map((tier, index) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.12, duration: 0.5 }}
              viewport={{ once: true }}
              className="h-full"
            >
              <PricingCard tier={tier} />
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center mt-12">
          <Button variant="outline" to="/pricing">
            View Complete Analytical Price List &amp; Add-ons
          </Button>
        </div>
      </Container>
    </section>
  );
}
