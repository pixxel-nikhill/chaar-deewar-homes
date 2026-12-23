import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  Compass,
  Layers,
  Car,
  Sofa,
  Calendar,
  CheckCircle2,
  Phone,
  MessageCircle,
  Share2,
  Check,
  Navigation,
  ShieldCheck,
} from 'lucide-react';
import { useSite } from '../context/SiteContext.jsx';
import { apiGet, normalizeProperty } from '../lib/api.js';
import { buildWhatsAppUrl } from '../lib/constants.js';
import StatusBadge from '../components/StatusBadge.jsx';
import ImageGallery from '../components/ImageGallery.jsx';
import InquiryForm from '../components/InquiryForm.jsx';
import PropertyCard from '../components/PropertyCard.jsx';
import { ArchReveal, GoldLineDraw, SectionEyebrow } from '../components/MotionPrimitives.jsx';

export default function PropertyDetailPage({ setPropertyContext }) {
  const { slug } = useParams();
  const { properties, settings } = useSite();

  const [property, setProperty] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setNotFound(false);
      try {
        const res = await apiGet(`/api/properties/${encodeURIComponent(slug)}`);
        if (!active) return;
        setProperty(normalizeProperty(res.property));
        setRelated((res.related || []).map(normalizeProperty));
        setPropertyContext?.(res.property?.name || null);
      } catch {
        // Fallback lookup against already loaded properties
        const local = properties.find((p) => p.slug === slug || p._id === slug);
        if (active) {
          if (local) {
            setProperty(local);
            setRelated(properties.filter((p) => p._id !== local._id).slice(0, 3));
            setPropertyContext?.(local.name);
          } else {
            setNotFound(true);
            setPropertyContext?.(null);
          }
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
      setPropertyContext?.(null);
    };
  }, [slug, properties, setPropertyContext]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // ignore
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 space-y-8">
        <div className="h-8 w-48 bg-[#ECE5DA] animate-pulse" />
        <div className="h-[480px] w-full bg-[#ECE5DA] animate-pulse border border-[#E3DBCD]" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 h-64 bg-[#ECE5DA] animate-pulse" />
          <div className="h-96 bg-[#ECE5DA] animate-pulse" />
        </div>
      </div>
    );
  }

  if (notFound || !property) {
    return (
      <div className="min-h-[65vh] flex flex-col items-center justify-center px-4 text-center py-20">
        <SectionEyebrow centered>Listing Unavailable</SectionEyebrow>
        <h1 className="mt-4 font-serif text-4xl sm:text-5xl text-[#133227]">
          Residence Not Found
        </h1>
        <p className="mt-3 text-sm text-[#53625B] max-w-md">
          This resale flat may have been sold or updated. Browse our active Malviya Nagar,
          Pratap Nagar, and Jagatpura portfolio instead.
        </p>
        <Link
          to="/properties"
          className="mt-7 inline-flex items-center gap-2 px-6 py-3 bg-[#133227] text-[#FBF9F5] text-[11px] font-semibold uppercase tracking-[0.2em]"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Curated Portfolio
        </Link>
      </div>
    );
  }

  const numbers = (settings.contactNumbers || []).slice(0, 3);
  const specs = [
    { icon: BedDouble, label: 'Configuration', value: property.bhk },
    { icon: Maximize2, label: 'Super Area', value: property.areaSqft },
    { icon: Bath, label: 'Bathrooms', value: property.bathrooms },
    { icon: Layers, label: 'Floor', value: property.floor },
    { icon: Compass, label: 'Facing', value: property.facing },
    { icon: Sofa, label: 'Furnishing', value: property.furnishing },
    { icon: Car, label: 'Parking', value: property.parking },
    { icon: Calendar, label: 'Year Built', value: property.yearBuilt },
  ].filter((s) => Boolean(s.value));

  const paragraphs = String(property.description || '')
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="bg-[#F7F3ED] paper-texture pb-20">
      {/* Top Breadcrumb Bar */}
      <div className="bg-[#FFFFFF] border-b border-[#E3DBCD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-[#53625B]">
            <Link
              to="/properties"
              className="inline-flex items-center gap-1.5 font-semibold text-[#133227] hover:text-[#9C7E4B] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Properties
            </Link>
            <span>/</span>
            <span className="truncate max-w-[200px] sm:max-w-md">{property.neighborhood || 'Jaipur'}</span>
            <span>/</span>
            <span className="text-[#133227] truncate max-w-[160px] sm:max-w-xs">{property.name}</span>
          </div>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#133227] border border-[#E3DBCD] hover:border-[#C0A573] transition-colors"
          >
            {copiedLink ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#1D7A4C]" />
                Link Copied
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" />
                Share Property
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Title Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-8">
        <ArchReveal>
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <StatusBadge status={property.statusBadge} />
            <span className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] bg-[#FFFFFF] text-[#133227] border border-[#E3DBCD]">
              Resale Flat
            </span>
            {property.neighborhood && (
              <span className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] bg-[#F3EBD9] text-[#9C7E4B] border border-[#C0A573]/40">
                {property.neighborhood}, Jaipur
              </span>
            )}
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] font-medium text-[#133227] max-w-4xl">
                {property.name}
              </h1>
              <p className="mt-3 flex items-center gap-2 text-sm sm:text-base text-[#53625B]">
                <MapPin className="w-4 h-4 text-[#C0A573] shrink-0" />
                <span>{property.location}</span>
              </p>
            </div>

            <div className="bg-[#FFFFFF] border border-[#C0A573]/70 px-6 py-4 shadow-soft shrink-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7A8780]">
                Asking Price
              </p>
              <p className="mt-0.5 font-serif text-4xl sm:text-[42px] font-semibold text-[#133227] tabular-nums leading-none">
                {property.priceLabel}
              </p>
            </div>
          </div>
          <GoldLineDraw className="mt-7 w-40" />
        </ArchReveal>
      </section>

      {/* Gallery + Details + Sticky Advisor Sidebar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Content Column */}
          <div className="lg:col-span-8 space-y-10">
            <ImageGallery images={property.images} title={property.name} />

            {/* Specifications Grid */}
            {specs.length > 0 && (
              <ArchReveal className="bg-[#FFFFFF] border border-[#E3DBCD] p-6 sm:p-8 shadow-soft">
                <SectionEyebrow>Property Overview</SectionEyebrow>
                <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-5">
                  {specs.map(({ icon: Icon, label, value }) => (
                    <div
                      key={label}
                      className="p-3.5 bg-[#FBF9F5] border border-[#E3DBCD]/80 space-y-1.5"
                    >
                      <Icon className="w-4 h-4 text-[#9C7E4B]" />
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[#7A8780]">
                        {label}
                      </p>
                      <p className="text-sm font-semibold text-[#133227]">{value}</p>
                    </div>
                  ))}
                </div>
              </ArchReveal>
            )}

            {/* Full Description */}
            <ArchReveal className="bg-[#FFFFFF] border border-[#E3DBCD] p-7 sm:p-10 shadow-soft">
              <SectionEyebrow>About This Residence</SectionEyebrow>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#133227]">
                Property Story &amp; Context
              </h2>
              <div className="mt-5 space-y-4 text-[15px] leading-[1.8] text-[#45534D]">
                {paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </ArchReveal>

            {/* Key Highlights */}
            {property.highlights?.length > 0 && (
              <ArchReveal className="bg-[#133227] text-[#FBF9F5] p-7 sm:p-10 border border-[#C0A573]/50">
                <SectionEyebrow light>Advisory Notes</SectionEyebrow>
                <h2 className="mt-3 font-serif text-3xl font-medium">Key Highlights</h2>
                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {property.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#F7F3ED]/90">
                      <CheckCircle2 className="w-4 h-4 text-[#D9C398] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </ArchReveal>
            )}

            {/* Amenities */}
            {property.amenities?.length > 0 && (
              <ArchReveal className="bg-[#FFFFFF] border border-[#E3DBCD] p-7 sm:p-10 shadow-soft">
                <SectionEyebrow>Comforts &amp; Infrastructure</SectionEyebrow>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#133227]">Amenities</h2>
                <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {property.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-2.5 px-3.5 py-3 bg-[#FBF9F5] border border-[#E3DBCD] text-sm text-[#17231F]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C0A573] shrink-0" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </ArchReveal>
            )}

            {/* Nearby Jaipur Landmarks */}
            {property.nearbyLandmarks?.length > 0 && (
              <ArchReveal className="bg-[#FFFFFF] border border-[#E3DBCD] p-7 sm:p-10 shadow-soft">
                <SectionEyebrow>Connectivity</SectionEyebrow>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#133227]">
                  Nearby Jaipur Landmarks
                </h2>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {property.nearbyLandmarks.map((landmark) => (
                    <div
                      key={landmark}
                      className="flex items-center gap-3 px-4 py-3 bg-[#F7F3ED] border border-[#E3DBCD]/80 text-sm text-[#133227]"
                    >
                      <Navigation className="w-4 h-4 text-[#9C7E4B] shrink-0" />
                      <span>{landmark}</span>
                    </div>
                  ))}
                </div>
              </ArchReveal>
            )}
          </div>

          {/* Right Sticky Advisor Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            {/* 3 Direct Advisor Numbers Card */}
            <div className="bg-[#FBF9F5] border border-[#C0A573]/70 shadow-editorial overflow-hidden">
              <div className="bg-[#133227] text-[#FBF9F5] p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D9C398]">
                  Direct Jaipur Desk
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-medium">
                  Connect About This Residence
                </h3>
                <p className="mt-1 text-xs text-[#F7F3ED]/75">
                  Call or WhatsApp any of our 3 advisor numbers directly
                </p>
              </div>

              <div className="divide-y divide-[#E3DBCD]">
                {numbers.map((item, idx) => (
                  <div key={`${item.phone}-${idx}`} className="p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9C7E4B] truncate">
                        {item.label}
                      </p>
                      <p className="text-sm font-semibold text-[#133227] tabular-nums">
                        {item.displayPhone}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <a
                        href={`tel:${String(item.phone).replace(/\s+/g, '')}`}
                        className="p-2.5 bg-[#133227] text-[#D9C398] hover:bg-[#1B4436] transition-colors"
                        title={`Call ${item.displayPhone}`}
                        aria-label={`Call ${item.displayPhone}`}
                      >
                        <Phone className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={buildWhatsAppUrl(
                          item.whatsapp || item.phone,
                          `Hello Chaar Deewar Homes, I am interested in "${property.name}" (${property.priceLabel}) at ${property.location}. Please share full details and visit timing.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 bg-[#1D7A4C] text-white hover:bg-[#17643E] transition-colors"
                        title={`WhatsApp ${item.displayPhone}`}
                        aria-label={`WhatsApp ${item.displayPhone}`}
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Site Visit Inquiry Form */}
            <div className="bg-[#FFFFFF] border border-[#E3DBCD] p-6 shadow-soft">
              <SectionEyebrow>Private Viewing</SectionEyebrow>
              <h3 className="mt-2 font-serif text-2xl font-medium text-[#133227]">
                Schedule a Site Visit
              </h3>
              <p className="mt-1 mb-5 text-xs text-[#53625B] leading-relaxed">
                Leave your number and our local advisor will confirm a calm, unhurried walkthrough.
              </p>
              <InquiryForm
                propertyId={/^[0-9a-fA-F]{24}$/.test(property._id || '') ? property._id : null}
                propertyName={property.name}
                defaultType="Site Visit"
                compact
              />
            </div>

            {/* Trust Badge */}
            <div className="p-4 bg-[#E7EFEA] border border-[#1B4436]/20 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#133227] shrink-0 mt-0.5" />
              <p className="text-xs leading-relaxed text-[#133227]">
                <strong>Advisory Assurance:</strong> Initial consultations and accompanied site
                visits carry zero obligation or hidden charges.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Residences */}
      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mt-20 pt-14 border-t border-[#E3DBCD]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <SectionEyebrow>Continue Exploring</SectionEyebrow>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#133227]">
                More Curated Jaipur Homes
              </h2>
            </div>
            <Link
              to="/properties"
              className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#133227] border-b border-[#C0A573] pb-1"
            >
              View All Listings
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {related.map((item) => (
              <PropertyCard key={item._id || item.slug} property={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
