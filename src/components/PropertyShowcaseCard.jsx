import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MapPin,
  ArrowRight,
  Maximize2,
  BedDouble,
  Compass,
  Sofa,
  MessageCircle,
} from 'lucide-react';
import StatusBadge from './StatusBadge.jsx';
import { LUXURY_EASE } from './MotionPrimitives.jsx';
import { useSite } from '../context/SiteContext.jsx';
import { buildWhatsAppUrl } from '../lib/constants.js';

export default function PropertyShowcaseCard({ property, index = 0 }) {
  const { settings } = useSite();
  const [hovered, setHovered] = useState(false);

  const isReversed = index % 2 === 1;
  const images = property.images || [];
  const primaryImage =
    images[0]?.url ||
    'https://images.unsplash.com/photo-1758448755952-42b404bc6f39?auto=format&fit=crop&w=1600&q=82';
  const secondaryImage = images[1]?.url || null;
  const detailPath = `/properties/${property.slug || property._id}`;
  const firstNumber = settings.contactNumbers?.[0];

  const specs = [
    { icon: BedDouble, label: property.bhk },
    { icon: Maximize2, label: property.areaSqft },
    { icon: Compass, label: property.facing },
    { icon: Sofa, label: property.furnishing },
  ].filter((s) => Boolean(s.label));

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.85, ease: LUXURY_EASE }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group bg-[#FFFFFF] border border-[#E3DBCD] shadow-editorial overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Grand Image Column */}
        <Link
          to={detailPath}
          className={`relative block lg:col-span-7 min-h-[320px] sm:min-h-[420px] lg:min-h-[520px] overflow-hidden bg-[#ECE5DA] ${
            isReversed ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <img
            src={primaryImage}
            alt={images[0]?.alt || property.name}
            loading={index === 0 ? 'eager' : 'lazy'}
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
              hovered && secondaryImage ? 'opacity-0 scale-105' : 'opacity-100 group-hover:scale-105'
            }`}
          />
          {secondaryImage && (
            <img
              src={secondaryImage}
              alt={images[1]?.alt || `${property.name} interior`}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                hovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
              }`}
            />
          )}

          {/* Subtle luxury gradient veil */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B241B]/55 via-transparent to-[#0B241B]/10" />

          {/* Top Left Status Badge */}
          <div className="absolute top-5 left-5 z-10 flex flex-wrap items-center gap-2">
            <StatusBadge status={property.statusBadge} />
            <span className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] bg-[#FBF9F5]/90 text-[#133227] border border-[#E3DBCD]">
              Resale Flat
            </span>
          </div>

          {/* Bottom Left Photo Count & Index */}
          <div className="absolute bottom-5 left-5 right-5 z-10 flex items-end justify-between text-[#FBF9F5]">
            <span className="font-serif text-4xl sm:text-5xl font-medium tracking-tight opacity-90 tabular-nums">
              {String(index + 1).padStart(2, '0')}
            </span>
            {images.length > 1 && (
              <span className="px-3 py-1 text-[10px] uppercase tracking-[0.2em] bg-[#0B241B]/75 border border-[#C0A573]/40 backdrop-blur-sm">
                {images.length} Photographs
              </span>
            )}
          </div>
        </Link>

        {/* Editorial Details Column */}
        <div
          className={`lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-between bg-[#FBF9F5] ${
            isReversed ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9C7E4B]">
                Curated Residence {String(index + 1).padStart(2, '0')}
              </span>
              <span className="h-[1px] flex-1 max-w-[70px] bg-[#C0A573]/60" />
            </div>

            <Link to={detailPath} className="block group/title">
              <h3 className="font-serif text-3xl sm:text-[34px] leading-[1.15] font-medium text-[#133227] group-hover/title:text-[#1B4436] transition-colors">
                {property.name}
              </h3>
            </Link>

            <p className="mt-3 flex items-center gap-1.5 text-sm text-[#53625B]">
              <MapPin className="w-4 h-4 text-[#C0A573] shrink-0" />
              <span>{property.location}</span>
            </p>

            {/* Price Plate */}
            <div className="mt-6 pt-5 border-t border-[#E3DBCD] flex items-baseline justify-between gap-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#7A8780]">
                  Asking Price
                </p>
                <p className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-[#133227] tabular-nums">
                  {property.priceLabel}
                </p>
              </div>
              {property.yearBuilt && (
                <span className="text-[11px] uppercase tracking-[0.16em] text-[#53625B] bg-[#F7F3ED] px-2.5 py-1 border border-[#E3DBCD]">
                  Built {property.yearBuilt}
                </span>
              )}
            </div>

            <p className="mt-5 text-[14.5px] leading-relaxed text-[#53625B] line-clamp-3">
              {property.shortSummary || property.description}
            </p>

            {/* Specs Grid */}
            {specs.length > 0 && (
              <div className="mt-6 grid grid-cols-2 gap-3 pt-5 border-t border-[#E3DBCD]/80">
                {specs.map(({ icon: Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 text-xs text-[#17231F]">
                    <Icon className="w-3.5 h-3.5 text-[#9C7E4B] shrink-0" />
                    <span className="truncate font-medium">{label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link
              to={detailPath}
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#133227] text-[#FBF9F5] text-[11px] font-semibold uppercase tracking-[0.2em] hover:bg-[#1B4436] transition-all duration-300 border border-[#133227] hover:border-[#C0A573]"
            >
              <span>View Full Residence</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            {firstNumber && (
              <a
                href={buildWhatsAppUrl(
                  firstNumber.whatsapp || firstNumber.phone,
                  `Hello Chaar Deewar Homes, I'd like details and a visit for "${property.name}" (${property.priceLabel}) at ${property.location}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#F7F3ED] text-[#133227] text-[11px] font-semibold uppercase tracking-[0.18em] border border-[#C0A573]/70 hover:bg-[#1D7A4C] hover:text-white hover:border-[#1D7A4C] transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Inquire</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
