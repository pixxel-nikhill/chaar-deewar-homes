import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Mail, Phone, MessageCircle, ShieldCheck } from 'lucide-react';
import { useSite } from '../context/SiteContext.jsx';
import { buildWhatsAppUrl, JAIPUR_NEIGHBORHOODS } from '../lib/constants.js';

export default function Footer() {
  const { settings } = useSite();
  const numbers = (settings.contactNumbers || []).slice(0, 3);
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B241B] text-[#F7F3ED] relative overflow-hidden">
      {/* Decorative top gold rule */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#0B241B] via-[#C0A573] to-[#0B241B]" />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand Column with transparent Light Logo on Ivory Plate */}
          <div className="lg:col-span-4 space-y-6">
            <Link
              to="/"
              className="inline-block bg-[#F7F3ED] px-5 py-4 border border-[#C0A573]/70 shadow-sm"
            >
              <img
                src={settings.logoFullUrl || settings.logoUrl || '/images/logo-light-full.png'}
                alt="Chaar Deewar Homes — Expert Advice. Confident Decisions."
                className="h-24 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-[#F7F3ED]/75 max-w-sm">
              17 years of real estate experience across Jaipur sales and rentals — today dedicated
              exclusively to verified resale flats and direct DLC-rate flat purchases.
            </p>
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#D9C398]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>17+ Years • Resale Flat Specialists</span>
            </div>
          </div>

          {/* Navigation (no Admin link) */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D9C398] font-sans">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F7F3ED]/75">
              <li>
                <Link to="/" className="hover:text-[#D9C398] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/properties" className="hover:text-[#D9C398] transition-colors">
                  Resale Flats
                </Link>
              </li>
              <li>
                <Link to="/#direct-buy" className="hover:text-[#D9C398] transition-colors">
                  Direct DLC Buy
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#D9C398] transition-colors">
                  Why Trust Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#D9C398] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Active Jaipur Localities (strictly 3) */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D9C398] font-sans">
              Active Areas
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F7F3ED]/75">
              {JAIPUR_NEIGHBORHOODS.map((area) => (
                <li key={area.name}>
                  <Link
                    to={`/properties?neighborhood=${encodeURIComponent(area.name)}`}
                    className="hover:text-[#D9C398] transition-colors"
                  >
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct 3 Advisor Lines */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D9C398] font-sans">
              3 Direct Lines
            </h3>
            <div className="space-y-3">
              {numbers.map((item, idx) => (
                <div
                  key={`${item.phone}-${idx}`}
                  className="flex items-center justify-between gap-3 py-2.5 px-3.5 bg-[#133227]/75 border border-[#C0A573]/25"
                >
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#D9C398] truncate">
                      {item.label}
                    </p>
                    <p className="text-sm font-medium text-[#FBF9F5] tabular-nums">
                      {item.displayPhone}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href={`tel:${String(item.phone).replace(/\s+/g, '')}`}
                      aria-label={`Call ${item.displayPhone}`}
                      className="p-2 bg-[#0B241B] text-[#D9C398] hover:bg-[#C0A573] hover:text-[#0B241B] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={buildWhatsAppUrl(item.whatsapp || item.phone)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`WhatsApp ${item.displayPhone}`}
                      className="p-2 bg-[#1D7A4C] text-white hover:bg-[#22925A] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 space-y-2 text-xs text-[#F7F3ED]/70">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 mt-0.5 text-[#C0A573] shrink-0" />
                <span>{settings.officeAddress}</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#C0A573] shrink-0" />
                <span>{settings.officeHours}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C0A573] shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-[#D9C398] transition-colors">
                  {settings.email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#C0A573]/20 bg-[#081A14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#F7F3ED]/55">
          <p>© {year} Chaar Deewar Homes, Jaipur. All rights reserved.</p>
          <p className="tracking-[0.14em] uppercase text-[#D9C398]/70">
            {settings.tagline || 'Expert Advice. Confident Decisions.'}
          </p>
        </div>
      </div>
    </footer>
  );
}
