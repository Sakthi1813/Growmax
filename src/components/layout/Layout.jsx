import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';
import PharmaBackground from '../ui/PharmaBackground';
import FloatingWhatsApp from '../ui/FloatingWhatsApp';

const Layout = () => {
  return (
    <div className="relative min-h-screen text-ink dark:text-gray-100 selection:bg-pharma selection:text-white">
      {/* Dynamic Pharma Background Canvas */}
      <PharmaBackground />
      <ScrollToTop />
      <Navbar />
      <main className="min-h-screen relative z-10">
        <Outlet />
      </main>
      <Footer />
      {/* Quick WhatsApp Protocol Consultation Widget */}
      <FloatingWhatsApp />
    </div>
  );
};

export default Layout;
