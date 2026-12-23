import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, RotateCcw, Building2, ArrowRight } from 'lucide-react';
import { useSite } from '../context/SiteContext.jsx';
import { JAIPUR_NEIGHBORHOODS } from '../lib/constants.js';
import { ArchReveal, SectionEyebrow } from '../components/MotionPrimitives.jsx';
import PropertyShowcaseCard from '../components/PropertyShowcaseCard.jsx';
import PropertyCard from '../components/PropertyCard.jsx';

export default function PropertiesPage() {
  const { properties, loading } = useSite();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [neighborhood, setNeighborhood] = useState(searchParams.get('neighborhood') || 'All');

  useEffect(() => {
    const paramArea = searchParams.get('neighborhood');
    if (paramArea) setNeighborhood(paramArea);
  }, [searchParams]);

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (neighborhood !== 'All') {
        const hay = `${p.neighborhood || ''} ${p.location || ''}`.toLowerCase();
        if (!hay.includes(neighborhood.toLowerCase())) return false;
      }
      if (query.trim()) {
        const needle = query.trim().toLowerCase();
        const hay = [
          p.name,
          p.location,
          p.neighborhood,
          p.description,
          p.bhk,
          p.statusBadge,
          p.priceLabel,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [properties, neighborhood, query]);

  const resetFilters = () => {
    setQuery('');
    setNeighborhood('All');
    setSearchParams({});
  };

  const hasFilters = query || neighborhood !== 'All';

  return (
    <div className="bg-[#F7F3ED] paper-texture min-h-[80vh]">
      {/* Editorial Header */}
      <section className="bg-[#133227] text-[#FBF9F5] py-16 sm:py-20 border-b border-[#C0A573]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionEyebrow light>Verified Resale Flats</SectionEyebrow>
          <div className="mt-4 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-serif text-4xl sm:text-6xl font-medium leading-[1.06]">
                Curated Resale Portfolio
              </h1>
              <p className="mt-3 max-w-xl text-sm sm:text-[15px] text-[#F7F3ED]/80 leading-relaxed">
                Exclusively resale apartments across Malviya Nagar, Pratap Nagar, and Jagatpura.
                Select any flat to open its full dedicated page.
              </p>
            </div>
            <div className="px-5 py-3 bg-[#0B241B]/70 border border-[#C0A573]/45 text-center shrink-0">
              <p className="font-serif text-3xl text-[#D9C398] tabular-nums">{properties.length}</p>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#F7F3ED]/75">
                Active Resale Flats
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar (Resale-only + 3 localities) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 -mt-7 relative z-10">
        <div className="bg-[#FFFFFF] border border-[#E3DBCD] shadow-editorial p-4 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-7 relative">
              <Search className="w-4 h-4 text-[#9C7E4B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by residence name, locality, BHK, or status..."
                className="w-full pl-10 pr-4 py-2.5 bg-[#FBF9F5] border border-[#E3DBCD] focus:border-[#133227] focus:outline-none text-sm text-[#17231F] placeholder:text-[#7A8780]"
              />
            </div>

            <div className="md:col-span-4 relative">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#9C7E4B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 bg-[#FBF9F5] border border-[#E3DBCD] focus:border-[#133227] focus:outline-none text-sm text-[#17231F]"
              >
                <option value="All">All 3 Localities</option>
                {JAIPUR_NEIGHBORHOODS.map((area) => (
                  <option key={area.name} value={area.name}>
                    {area.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-1 flex justify-end">
              <button
                type="button"
                onClick={resetFilters}
                disabled={!hasFilters}
                title="Reset filters"
                className="p-2.5 border border-[#E3DBCD] text-[#53625B] hover:text-[#133227] hover:border-[#C0A573] disabled:opacity-35 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Listings */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        {loading ? (
          <div className="space-y-10">
            {[0, 1].map((n) => (
              <div key={n} className="h-[420px] bg-[#ECE5DA] animate-pulse border border-[#E3DBCD]" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <ArchReveal className="p-12 sm:p-16 bg-[#FBF9F5] border border-[#E3DBCD] text-center max-w-2xl mx-auto">
            <Building2 className="w-10 h-10 text-[#C0A573] mx-auto mb-4" />
            <h2 className="font-serif text-3xl text-[#133227]">
              No Public Resale Flat in {neighborhood !== 'All' ? neighborhood : 'This Filter'} Yet
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#53625B]">
              We regularly acquire and renovate flats in Malviya Nagar, Pratap Nagar, and
              Jagatpura. View our other active homes or share your flat requirement.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-6 py-3 bg-[#133227] text-[#FBF9F5] text-[11px] font-semibold uppercase tracking-[0.18em]"
                >
                  Show All Resale Flats
                </button>
              )}
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#C0A573] text-[#133227] text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-[#133227] hover:text-[#FBF9F5] transition-colors"
              >
                Share Requirement
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </ArchReveal>
        ) : filtered.length <= 2 ? (
          <div className="space-y-12 sm:space-y-16">
            {filtered.map((property, index) => (
              <PropertyShowcaseCard
                key={property._id || property.slug}
                property={property}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((property) => (
              <PropertyCard key={property._id || property.slug} property={property} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
