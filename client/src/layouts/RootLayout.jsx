import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

// Scroll to top helper on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname.startsWith('/projects/') || pathname.startsWith('/admin')) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
};

const RootLayout = () => {
  const location = useLocation();
  const isDetailsPage = location.pathname.startsWith('/projects/');
  const isAdminPage = location.pathname.startsWith('/admin');

  if (isAdminPage) {
    return (
      <>
        <ScrollToTop />
        <Outlet />
      </>
    );
  }

  return (
    <div className="bg-bg-dark text-white min-h-screen flex flex-col justify-between overflow-x-hidden">
      <ScrollToTop />

      {/* Global Navigation */}
      <Navbar />

      {/* Animated Content Wrapper */}
      <main className="flex-grow pt-24 pb-12">
        <AnimatePresence mode="wait">
          {isDetailsPage ? (
            <motion.div
              key="details"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="w-full h-full"
            >
              <Outlet />
            </motion.div>
          ) : (
            <div key="portfolio" className="w-full h-full">
              <Outlet />
            </div>
          )}
        </AnimatePresence>
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};

export default RootLayout;
