import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, BedDouble, Maximize2, ArrowUpRight } from 'lucide-react';
import StatusBadge from './StatusBadge.jsx';
import { LUXURY_EASE } from './MotionPrimitives.jsx';

export default function PropertyCard({ property }) {
  const detailPath = `/properties/${property.slug || property._id}`;
  const coverImage =
    property.images?.[0]?.url ||
    'https://images.unsplash.com/photo-1758448755952-42b404bc6f39?auto=format&fit=crop&w=1200&q=80';

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, ease: LUXURY_EASE }}
      className="group flex flex-col bg-[#FBF9F5] border border-[#E3DBCD] hover:border-[#C0A573] shadow-soft hover:shadow-editorial transition-all duration-500 overflow-hidden"
    >
      <Link to={detailPath} className="relative block aspect-[16/11] overflow-hidden bg-[#ECE5DA]">
        <img
          src={coverImage}
          alt={property.images?.[0]?.alt || property.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B241B]/50 via-transparent to-transparent" />

        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          <StatusBadge status={property.statusBadge} />
        </div>

        <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[#FBF9F5]">
          <span className="font-serif text-2xl font-semibold tracking-tight tabular-nums">
            {property.priceLabel}
          </span>
          <span className="px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] bg-[#0B241B]/75 border border-[#C0A573]/40">
            Resale
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <Link to={detailPath}>
          <h3 className="font-serif text-2xl leading-snug font-medium text-[#133227] group-hover:text-[#1B4436] transition-colors line-clamp-2">
            {property.name}
          </h3>
        </Link>

        <p className="mt-2 flex items-center gap-1.5 text-xs text-[#53625B]">
          <MapPin className="w-3.5 h-3.5 text-[#C0A573] shrink-0" />
          <span className="truncate">{property.location}</span>
        </p>

        <p className="mt-3 text-sm text-[#53625B] line-clamp-2 leading-relaxed">
          {property.shortSummary || property.description}
        </p>

        <div className="mt-auto pt-5">
          <div className="flex items-center gap-4 border-t border-[#E3DBCD] pt-4 text-xs text-[#17231F]">
            {property.bhk && (
              <span className="inline-flex items-center gap-1.5 font-medium">
                <BedDouble className="w-3.5 h-3.5 text-[#9C7E4B]" />
                {property.bhk}
              </span>
            )}
            {property.areaSqft && (
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Maximize2 className="w-3.5 h-3.5 text-[#9C7E4B]" />
                {property.areaSqft}
              </span>
            )}
            <Link
              to={detailPath}
              className="ml-auto inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#133227] group-hover:text-[#9C7E4B] transition-colors"
            >
              Details
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
