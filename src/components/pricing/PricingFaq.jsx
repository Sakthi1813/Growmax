import React from 'react';
import faqs from '../../data/faqs';
import Accordion from '../ui/Accordion';
import SectionTitle from '../ui/SectionTitle';

const PricingFaq = () => {
  return (
    <section className="py-16">
      <SectionTitle
        title="Frequently Asked Questions"
        subtitle="Have questions? We have answers."
      />
      <div className="max-w-3xl mx-auto mt-8 px-4">
        <Accordion items={faqs} />
      </div>
    </section>
  );
};

export default PricingFaq;
