import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';

// Lazy-loaded route pages for optimized performance
const Home = lazy(() => import('./pages/Home'));
const Services = lazy(() => import('./pages/Services'));
const Testimonials = lazy(() => import('./pages/Testimonials'));
const Pricing = lazy(() => import('./pages/Pricing'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Scientific-themed loading fallback
const PageLoader = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center p-8">
    <div className="relative w-16 h-16">
      <div className="absolute inset-0 rounded-full border-4 border-softblue animate-ping opacity-30" />
      <div className="w-16 h-16 rounded-full border-4 border-brand border-t-transparent animate-spin" />
    </div>
    <span className="mt-4 text-sm font-medium text-navy tracking-wide animate-pulse">
      Loading GrowMax...
    </span>
  </div>
);

function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="testimonials" element={<Testimonials />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;

