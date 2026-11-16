import { Helmet } from 'react-helmet-async';
import Hero from '../components/home/Hero';
import ServicesPreview from '../components/home/ServicesPreview';
import TestimonialCarousel from '../components/testimonials/TestimonialCarousel';
import PricingPreview from '../components/home/PricingPreview';
import CtaBanner from '../components/home/CtaBanner';

const Home = () => {
  return (
    <>
      <Helmet>
        <title>GrowMax | Advanced Computational Drug Discovery Solutions</title>
        <meta
          name="description"
          content="GrowMax provides cutting-edge computational drug discovery services including molecular docking, MD simulation, MM-GBSA, PCA analysis, and free energy landscape mapping."
        />
      </Helmet>
      <Hero />
      <ServicesPreview />
      <TestimonialCarousel />
      <PricingPreview />
      <CtaBanner />
    </>
  );
};

export default Home;
