import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { IconMenu2, IconX, IconAppsFilled, IconMessageCircle } from '@tabler/icons-react';
import { Link, Outlet, useLocation } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import LocomotiveScroll from 'locomotive-scroll';
import Footer from './Footer';
import TiltCard from './TiltCard';

const Layout: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t } = useTranslation();
  const location = useLocation();
  const locomotiveScrollRef = React.useRef<LocomotiveScroll | null>(null);

  React.useEffect(() => {
    locomotiveScrollRef.current = new LocomotiveScroll();

    return () => {
      if (locomotiveScrollRef.current) {
        locomotiveScrollRef.current.destroy();
      }
    };
  }, []);

  React.useEffect(() => {
    // Reset scroll on route change
    window.scrollTo(0, 0);
  }, [location.pathname]);



  return (
    <div className="relative w-screen min-h-screen overflow-x-hidden bg-[#1C1C1C] text-[#F5E8D8] flex flex-col font-sans">
      {/* Ambient Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#FF6F61] opacity-[0.08] blur-[120px]"></div>
        <div className="absolute top-[40%] right-[-10%] w-[30%] h-[50%] rounded-full bg-[#DAA520] opacity-[0.06] blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] rounded-full bg-[#FF4500] opacity-[0.07] blur-[120px]"></div>
      </div>

      {/* Top Navigation Bar */}
      <header className="w-full max-w-7xl mx-auto px-6 md:px-12 py-6 flex items-center justify-between z-50 relative">
        {/* Left: Logo */}
        <Link to="/" className="flex items-center gap-2">
          <IconAppsFilled className="text-[#FF6F61]" size={32} />
          <span className="text-2xl font-black tracking-tighter text-[#F5E8D8]">LuarKerja.</span>
        </Link>

        {/* Center: Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8 bg-white/5 backdrop-blur-xl border border-white/10 px-8 py-3 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
          <Link
            to="/products"
            className="text-sm font-medium text-[#F5E8D8]/80 hover:text-[#F5E8D8] transition-colors"
          >
            {t('nav.products', 'Products')}
          </Link>
          <Link
            to="/resources"
            className="text-sm font-medium text-[#F5E8D8]/80 hover:text-[#F5E8D8] transition-colors"
          >
            {t('nav.resources', 'Resources')}
          </Link>
          <Link
            to="/pricing"
            className="text-sm font-medium text-[#F5E8D8]/80 hover:text-[#F5E8D8] transition-colors"
          >
            {t('nav.pricing', 'Pricing')}
          </Link>
          <Link
            to="/blog"
            className="text-sm font-medium text-[#F5E8D8]/80 hover:text-[#F5E8D8] transition-colors"
          >
            {t('nav.blog', 'Blog')}
          </Link>
        </nav>

        {/* Right: Actions */}
        <div className="hidden md:flex items-center gap-4">
          <TiltCard className="inline-block rounded-full overflow-hidden">
            <Link
              to="/contact"
              className="flex items-center gap-2 bg-[#FF6F61]/80 backdrop-blur-md border border-white/10 text-[#F5E8D8] px-5 py-2.5 rounded-full text-[15px] font-bold shadow-[0_8px_20px_rgba(255,111,97,0.3),_inset_0_1px_1px_rgba(255,255,255,0.4)] hover:bg-[#FF6F61] hover:shadow-[0_8px_25px_rgba(255,111,97,0.5),_inset_0_1px_1px_rgba(255,255,255,0.5)] transition-all duration-500 ease-out"
            >
              <IconMessageCircle size={18} /> {t('nav.getInTouch', 'Get in touch')}
            </Link>
          </TiltCard>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-[#F5E8D8] p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <IconX size={24} /> : <IconMenu2 size={24} />}
        </button>
      </header>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-[#1C1C1C]/40 backdrop-blur-md">
            <div className="w-full bg-[#1C1C1C]/70 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.25)] flex flex-col relative">
              <div className="flex justify-between items-center mb-8">
                <Link
                  to="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2"
                >
                  <IconAppsFilled className="text-[#FF6F61]" size={32} />
                  <span className="text-2xl font-black tracking-tighter text-[#F5E8D8]">
                    LuarKerja.
                  </span>
                </Link>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-[#C2B5A5] p-2 rounded-md hover:bg-[#3D3D3D]"
                >
                  <IconX size={24} />
                </button>
              </div>

              <nav className="flex flex-col gap-6 text-xl font-medium text-[#F5E8D8] mb-8">
                <Link to="/products" onClick={() => setIsMobileMenuOpen(false)}>
                  {t('nav.products', 'Products')}
                </Link>
                <Link to="/resources" onClick={() => setIsMobileMenuOpen(false)}>
                  {t('nav.resources', 'Resources')}
                </Link>
                <Link to="/pricing" onClick={() => setIsMobileMenuOpen(false)}>
                  {t('nav.pricing', 'Pricing')}
                </Link>
                <Link to="/blog" onClick={() => setIsMobileMenuOpen(false)}>
                  {t('nav.blog', 'Blog')}
                </Link>
              </nav>

              <hr className="my-2 border-[#3D3D3D]" />

              <div className="flex items-center justify-end">
                <Link
                  to="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="bg-[#F5E8D8] text-[#1C1C1C] px-6 py-3 rounded-full font-medium"
                >
                  {t('nav.bookDemo', 'Book a demo')}
                </Link>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-grow w-full max-w-7xl mx-auto relative z-10">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Layout;
