import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle, X, Copy, Check, ArrowUpRight } from 'lucide-react';
import { useSite } from '../context/SiteContext.jsx';
import { buildWhatsAppUrl } from '../lib/constants.js';
import { LUXURY_EASE } from './MotionPrimitives.jsx';

export default function FloatingContact({ propertyContext = null }) {
  const { settings } = useSite();
  const [openChannel, setOpenChannel] = useState(null); // 'call' | 'whatsapp' | null
  const [copiedIdx, setCopiedIdx] = useState(null);
  const containerRef = useRef(null);

  const numbers = (settings.contactNumbers || []).slice(0, 3);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenChannel(null);
    };
    const onClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpenChannel(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const handleToggle = (channel) => {
    setOpenChannel((prev) => (prev === channel ? null : channel));
    setCopiedIdx(null);
  };

  const handleCopy = async (text, idx) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const waMessage = propertyContext
    ? `Hello Chaar Deewar Homes, I am interested in "${propertyContext}" in Jaipur. Please share complete details and visit availability.`
    : 'Hello Chaar Deewar Homes, I am inquiring about a resale flat or direct DLC-rate flat sale in Jaipur.';

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 flex flex-col items-end gap-3"
    >
      {/* Expanded 3-Number Contact Card */}
      <AnimatePresence>
        {openChannel && (
          <motion.div
            key={openChannel}
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            transition={{ duration: 0.34, ease: LUXURY_EASE }}
            role="dialog"
            aria-label={
              openChannel === 'whatsapp'
                ? 'WhatsApp Chaar Deewar Homes advisors'
                : 'Call Chaar Deewar Homes advisors'
            }
            className="w-[318px] sm:w-[356px] max-w-[calc(100vw-2.5rem)] bg-[#FBF9F5] border border-[#C0A573]/55 shadow-floating overflow-hidden"
          >
            {/* Header strip */}
            <div
              className={`px-5 py-4 flex items-start justify-between ${
                openChannel === 'whatsapp' ? 'bg-[#124B34]' : 'bg-[#133227]'
              } text-[#FBF9F5]`}
            >
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D9C398]">
                  {openChannel === 'whatsapp' ? 'Direct WhatsApp Desk' : 'Direct Call Advisory'}
                </p>
                <h3 className="mt-1 font-serif text-xl font-medium tracking-wide">
                  {openChannel === 'whatsapp'
                    ? 'Message Our Jaipur Team'
                    : 'Speak With an Advisor'}
                </h3>
                <p className="mt-0.5 text-[11px] text-[#F7F3ED]/75">
                  Choose any of our 3 direct lines below
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpenChannel(null)}
                aria-label="Close contact options"
                className="p-1.5 text-[#F7F3ED]/80 hover:text-[#D9C398] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 3 Clickable Number Rows */}
            <div className="divide-y divide-[#E3DBCD]">
              {numbers.map((item, idx) => {
                const href =
                  openChannel === 'whatsapp'
                    ? buildWhatsAppUrl(item.whatsapp || item.phone, waMessage)
                    : `tel:${String(item.phone || item.displayPhone).replace(/\s+/g, '')}`;

                return (
                  <div
                    key={`${item.phone}-${idx}`}
                    className="group px-5 py-3.5 hover:bg-[#F3EBD9]/45 transition-colors flex items-center justify-between gap-2"
                  >
                    <a
                      href={href}
                      target={openChannel === 'whatsapp' ? '_blank' : undefined}
                      rel={openChannel === 'whatsapp' ? 'noopener noreferrer' : undefined}
                      className="flex items-center gap-3 flex-1 min-w-0"
                    >
                      <span
                        className={`shrink-0 h-10 w-10 rounded-full flex items-center justify-center border transition-transform duration-300 group-hover:scale-105 ${
                          openChannel === 'whatsapp'
                            ? 'bg-[#1D7A4C] text-white border-[#1D7A4C]'
                            : 'bg-[#133227] text-[#D9C398] border-[#C0A573]/60'
                        }`}
                      >
                        {openChannel === 'whatsapp' ? (
                          <MessageCircle className="w-4 h-4" />
                        ) : (
                          <Phone className="w-4 h-4" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9C7E4B] truncate">
                          {item.label}
                        </p>
                        <p className="text-[14px] font-semibold text-[#133227] tabular-nums">
                          {item.displayPhone}
                        </p>
                        <p className="text-[11px] text-[#53625B] truncate">{item.role}</p>
                      </div>
                    </a>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopy(item.displayPhone, idx)}
                        title="Copy number"
                        aria-label={`Copy ${item.displayPhone}`}
                        className="p-2 text-[#53625B] hover:text-[#133227] transition-colors"
                      >
                        {copiedIdx === idx ? (
                          <Check className="w-3.5 h-3.5 text-[#1D7A4C]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <a
                        href={href}
                        target={openChannel === 'whatsapp' ? '_blank' : undefined}
                        rel={openChannel === 'whatsapp' ? 'noopener noreferrer' : undefined}
                        aria-label={`${openChannel === 'whatsapp' ? 'WhatsApp' : 'Call'} ${item.displayPhone}`}
                        className="p-1.5 text-[#133227] group-hover:text-[#9C7E4B] transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="px-5 py-2.5 bg-[#F7F3ED] border-t border-[#E3DBCD] flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#53625B]">
              <span>Available Daily</span>
              <span className="text-[#133227] font-semibold">Jaipur Direct Desk</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Two Floating Trigger Buttons (WhatsApp + Call) */}
      <div className="flex flex-col items-end gap-3">
        {/* Call Floating Button */}
        <motion.button
          type="button"
          onClick={() => handleToggle('call')}
          whileHover={{ scale: 1.06, x: -2 }}
          whileTap={{ scale: 0.95 }}
          aria-expanded={openChannel === 'call'}
          aria-label="Call Chaar Deewar Homes — 3 numbers"
          className={`relative group flex items-center gap-2.5 h-[52px] px-4 py-3 rounded-full shadow-floating border transition-colors ${
            openChannel === 'call'
              ? 'bg-[#0B241B] text-[#D9C398] border-[#C0A573]'
              : 'bg-[#133227] text-[#FBF9F5] border-[#C0A573]/75 hover:bg-[#1B4436]'
          }`}
        >
          {openChannel !== 'call' && (
            <span className="pointer-events-none absolute inset-0 rounded-full border border-[#C0A573]/70 animate-halo" />
          )}
          <span className="flex items-center justify-center">
            {openChannel === 'call' ? (
              <X className="w-5 h-5" />
            ) : (
              <Phone className="w-5 h-5 text-[#D9C398]" />
            )}
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] pr-1 hidden sm:inline">
            Call (3)
          </span>
        </motion.button>

        {/* WhatsApp Floating Button */}
        <motion.button
          type="button"
          onClick={() => handleToggle('whatsapp')}
          whileHover={{ scale: 1.06, x: -2 }}
          whileTap={{ scale: 0.95 }}
          aria-expanded={openChannel === 'whatsapp'}
          aria-label="WhatsApp Chaar Deewar Homes — 3 numbers"
          className={`relative group flex items-center gap-2.5 px-4 py-3 rounded-full shadow-floating border transition-colors ${
            openChannel === 'whatsapp'
              ? 'bg-[#145A38] text-white border-[#D9C398]'
              : 'bg-[#1D7A4C] text-white border-[#E7EFEA]/40 hover:bg-[#17643E]'
          }`}
        >
          {openChannel !== 'whatsapp' && (
            <span className="pointer-events-none absolute inset-0 rounded-full border border-[#1D7A4C]/65 animate-halo" style={{ animationDelay: '1.2s' }} />
          )}
          <span className="flex items-center justify-center">
            {openChannel === 'whatsapp' ? (
              <X className="w-5 h-5" />
            ) : (
              <MessageCircle className="w-5 h-5" />
            )}
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] pr-1 hidden sm:inline">
            WhatsApp (3)
          </span>
        </motion.button>
      </div>
    </div>
  );
}
