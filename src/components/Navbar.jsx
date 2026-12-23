import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useSite } from '../context/SiteContext.jsx';
import { LUXURY_EASE } from './MotionPrimitives.jsx';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/properties', label: 'Resale Flats' },
  { to: '/about', label: 'Why Trust Us' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { settings } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#FFFFFF]/95 backdrop-blur-md shadow-soft border-b border-[#E3DBCD]'
          : 'bg-[#F7F3ED] border-b border-[#E3DBCD]/80'
      }`}
    >
      {/* Clean Top Heritage Announcement Strip (no phone number, no admin button) */}
      <div className="bg-[#133227] text-[#F7F3ED] text-[10px] sm:text-[11px] tracking-[0.18em] uppercase">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-8 flex items-center justify-center sm:justify-between gap-4">
          <span className="truncate text-[#D9C398]">
            17 Years of Jaipur Real Estate Experience
          </span>
          <span className="hidden sm:inline text-[#F7F3ED]/80 truncate">
            Malviya Nagar • Pratap Nagar • Jagatpura
          </span>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-[76px] sm:h-[84px] flex items-center justify-between gap-4">
        {/* Official Light Logo with true transparent background — seamlessly matches ivory & white */}
        <Link
          to="/"
          className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C0A573]"
          aria-label="Chaar Deewar Homes — Home"
        >
          <img
            src={settings.logoUrl || '/images/logo-light-navbar.png'}
            alt="Chaar Deewar Homes — Resale Flat Advisory"
            className="h-11 sm:h-[52px] w-auto object-contain transition-transform duration-300 hover:scale-[1.02]"
          />
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-1 text-[12px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                  isActive ? 'text-[#133227]' : 'text-[#53625B] hover:text-[#133227]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      className="absolute left-0 right-0 -bottom-1 h-[1.5px] bg-[#C0A573]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Primary Action */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/#direct-buy"
            className="px-5 py-2.5 bg-[#133227] text-[#FBF9F5] text-[11px] font-semibold uppercase tracking-[0.2em] border border-[#133227] hover:bg-[#1B4436] hover:border-[#C0A573] transition-all duration-300 shadow-sm"
          >
            Sell at DLC Rate
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden p-2.5 text-[#133227] border border-[#E3DBCD] bg-[#FBF9F5] hover:border-[#C0A573] transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer (no admin link) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.36, ease: LUXURY_EASE }}
            aria-label="Mobile navigation"
            className="lg:hidden overflow-hidden bg-[#FBF9F5] border-t border-[#E3DBCD]"
          >
            <div className="px-5 py-6 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `py-3 border-b border-[#E3DBCD]/70 text-[13px] font-semibold uppercase tracking-[0.18em] ${
                      isActive ? 'text-[#133227]' : 'text-[#53625B]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/#direct-buy"
                className="mt-4 py-3 text-center bg-[#133227] text-[#FBF9F5] text-[11px] font-semibold uppercase tracking-[0.2em]"
              >
                Sell Your Flat at DLC Rate
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
