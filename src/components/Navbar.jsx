import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import BrandLogo from './BrandLogo.jsx';
import { BUSINESS_INFO } from '../data/hotelData.js';

const NAV_LINKS = [
  { label: 'HOME', to: '/' },
  { label: 'ABOUT', to: '/about' },
  { label: 'ROOMS', to: '/rooms' },
  { label: 'RESTO & BAR', to: '/restaurant' },
  { label: 'FACILITIES', to: '/facilities' },
  { label: 'CONTACT', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  const isLightTopRoute = pathname.startsWith('/rooms/') && pathname !== '/rooms/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const useSolidHeader = scrolled || isLightTopRoute;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        useSolidHeader
          ? 'bg-white/95 backdrop-blur-md text-[#0B1F3A] border-b border-[#0B1F3A]/10 shadow-xs'
          : 'bg-gradient-to-b from-[#0B1F3A]/85 via-[#0B1F3A]/45 to-transparent text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between gap-6">
        <Link
          to="/"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A477]"
        >
          <BrandLogo lightText={!useSolidHeader} />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-7" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-xs font-medium tracking-[0.16em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#C6A477]'
                    : useSolidHeader
                    ? 'text-[#0B1F3A]/85 hover:text-[#C6A477]'
                    : 'text-white/90 hover:text-[#D4AF37]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#C6A477] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/booking"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] whitespace-nowrap shrink-0 bg-[#C6A477] hover:bg-[#A88454] text-white transition-colors duration-200"
          >
            BOOK NOW
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 transition-colors ${
              useSolidHeader
                ? 'text-[#0B1F3A] hover:bg-[#0B1F3A]/5'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden bg-[#0B1F3A] text-white border-t border-white/10 shadow-xl"
          >
            <nav className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-1" aria-label="Mobile Navigation">
              {[
                ...NAV_LINKS,
                { label: 'GALLERY', to: '/gallery' },
                { label: 'BLOG', to: '/blog' },
              ].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `py-3 text-xs font-medium tracking-[0.2em] uppercase border-b border-white/10 transition-colors ${
                      isActive ? 'text-[#D4AF37]' : 'text-white/90 hover:text-[#D4AF37]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <div className="pt-5 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/booking"
                  className="flex-1 inline-flex items-center justify-center py-3.5 px-6 bg-[#C6A477] hover:bg-[#A88454] text-white text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
                >
                  Book Room / Event Hall
                </Link>
                <a
                  href={`tel:${BUSINESS_INFO.phoneRawPrimary}`}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-6 border border-white/25 text-white text-xs font-medium uppercase tracking-[0.16em] hover:border-[#C6A477] hover:text-[#D4AF37] transition-colors tabular-nums"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {BUSINESS_INFO.phoneDisplayPrimary}
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
