import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Plus,
  Minus,
  ShieldCheck,
  Building2,
  Award,
  FileSignature,
  ArrowUpRight,
} from 'lucide-react';
import { useSite } from '../context/SiteContext.jsx';
import {
  HERO_IMAGE,
  ADVISORY_IMAGE,
  DLC_DIRECT_BUY,
  TRUST_PILLARS,
  ADVISORY_STEPS,
  JAIPUR_NEIGHBORHOODS,
  VERIFICATION_CHECKLIST,
  ADVISORY_SERVICES,
  FAQS,
} from '../lib/constants.js';
import {
  ArchReveal,
  GoldLineDraw,
  SectionEyebrow,
  StaggerGroup,
  StaggerItem,
  LUXURY_EASE,
} from '../components/MotionPrimitives.jsx';
import PropertyShowcaseCard from '../components/PropertyShowcaseCard.jsx';
import PropertyCard from '../components/PropertyCard.jsx';
import ReviewsSection from '../components/ReviewsSection.jsx';

export default function HomePage() {
  const { properties, loading } = useSite();
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const heroContentY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  const showcaseProperties = properties.slice(0, 2);
  const extraProperties = properties.slice(2);

  return (
    <div className="bg-[#F7F3ED] paper-texture">
      {/* ==================== 1. FULL-BLEED EDITORIAL HERO ==================== */}
      <section
        ref={heroRef}
        className="relative min-h-[82vh] lg:min-h-[88vh] flex items-end overflow-hidden bg-[#0B241B]"
      >
        <motion.div style={{ y: heroImageY }} className="absolute inset-0 -top-8 -bottom-8">
          <img
            src={properties[0]?.images?.[0]?.url || HERO_IMAGE}
            alt="Verified Jaipur resale flat curated by Chaar Deewar Homes"
            className="h-full w-full object-cover animate-ken-burns opacity-90"
          />
        </motion.div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B241B]/95 via-[#0B241B]/55 to-[#0B241B]/30" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B241B]/80 via-[#0B241B]/35 to-transparent" />
        <div className="pointer-events-none hidden sm:block absolute inset-6 border border-[#C0A573]/30" />

        <motion.div
          style={{ y: heroContentY }}
          className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-24 pb-14 sm:pb-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 text-[#FBF9F5]">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: LUXURY_EASE }}
              >
                <SectionEyebrow light>17 Years in Jaipur • Resale Flat Specialists</SectionEyebrow>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.12, ease: LUXURY_EASE }}
                className="mt-5 font-serif text-[42px] sm:text-6xl lg:text-[72px] font-medium leading-[1.03] tracking-tight"
              >
                Expert Advice.
                <br />
                <span className="italic font-normal text-[#E6D4AD]">Confident Decisions.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.24, ease: LUXURY_EASE }}
                className="mt-6 max-w-xl text-[15px] sm:text-base leading-relaxed text-[#F7F3ED]/85 font-light"
              >
                Backed by 17 years of real estate experience across Jaipur, Chaar Deewar Homes now
                specializes exclusively in verified resale flats and direct DLC-rate flat purchases
                across Malviya Nagar, Pratap Nagar, and Jagatpura.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.36, ease: LUXURY_EASE }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <a
                  href="#curated-residences"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#C0A573] text-[#0B241B] text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-[#D9C398] transition-all duration-300 shadow-soft"
                >
                  <span>Explore Resale Flats</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#direct-buy"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-transparent text-[#FBF9F5] border border-[#FBF9F5]/45 hover:border-[#C0A573] hover:text-[#E6D4AD] text-[11px] font-semibold uppercase tracking-[0.2em] transition-all duration-300 backdrop-blur-sm"
                >
                  <span>Sell Directly at DLC Rate</span>
                </a>
              </motion.div>
            </div>

            {/* Right Curated Quick-Jump Stack */}
            {showcaseProperties.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.42, ease: LUXURY_EASE }}
                className="lg:col-span-5 space-y-3"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D9C398] pl-1">
                  Now Showing Resale Flats ({properties.length})
                </p>
                {showcaseProperties.map((prop, idx) => (
                  <Link
                    key={prop._id || prop.slug}
                    to={`/properties/${prop.slug || prop._id}`}
                    className="group flex items-center gap-4 p-3 bg-[#FBF9F5]/95 backdrop-blur-md border border-[#C0A573]/55 hover:bg-[#FFFFFF] transition-all duration-300 shadow-floating"
                  >
                    <div className="relative h-20 w-24 shrink-0 overflow-hidden bg-[#ECE5DA]">
                      <img
                        src={prop.images?.[0]?.url || HERO_IMAGE}
                        alt={prop.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9C7E4B]">
                          0{idx + 1} · Resale
                        </span>
                        <span className="h-1 w-1 rounded-full bg-[#C0A573]" />
                        <span className="text-[10px] text-[#53625B] truncate">
                          {prop.neighborhood || 'Jaipur'}
                        </span>
                      </div>
                      <p className="font-serif text-lg leading-tight font-semibold text-[#133227] truncate">
                        {prop.name}
                      </p>
                      <div className="mt-1 flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#1B4436] tabular-nums">
                          {prop.priceLabel}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.16em] text-[#9C7E4B] group-hover:text-[#133227] transition-colors">
                          View <ArrowUpRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </motion.div>
            )}
          </div>
        </motion.div>
      </section>

      {/* ==================== 2. TRUST CREDENTIALS STRIP ==================== */}
      <section className="bg-[#FFFFFF] border-b border-[#E3DBCD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 lg:divide-x divide-[#E3DBCD]">
            {[
              { icon: Award, title: '17 Years Experience', sub: 'Deep Jaipur market history' },
              { icon: FileSignature, title: '10-Day Registry', sub: 'Once documents are clear' },
              { icon: MapPin, title: '3 Focused Localities', sub: 'Malviya, Pratap & Jagatpura' },
              { icon: ShieldCheck, title: 'Written Agreement', sub: 'Every promise documented' },
            ].map(({ icon: Icon, title, sub }, idx) => (
              <div key={title} className={`flex items-start gap-3.5 ${idx > 0 ? 'lg:pl-8' : ''}`}>
                <span className="h-10 w-10 shrink-0 flex items-center justify-center bg-[#F7F3ED] border border-[#C0A573]/55 text-[#133227]">
                  <Icon className="w-[18px] h-[18px]" />
                </span>
                <div>
                  <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.12em] text-[#133227]">
                    {title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#53625B]">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 3. SIGNATURE RESALE COLLECTION (TAILORED FOR 2 FLATS) ==================== */}
      <section id="curated-residences" className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <ArchReveal>
            <SectionEyebrow>Signature Resale Collection</SectionEyebrow>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium text-[#133227] leading-[1.08]">
              Personally Inspected
              <br className="hidden sm:block" />{' '}
              <span className="italic font-normal text-[#1B4436]">Resale Flats</span>
            </h2>
            <GoldLineDraw className="mt-5 w-28" />
          </ArchReveal>

          <ArchReveal delay={0.12} className="max-w-md md:text-right space-y-3">
            <p className="text-sm leading-relaxed text-[#53625B]">
              We list only active, verified resale apartments across Malviya Nagar, Pratap Nagar,
              and Jagatpura. Click any residence to open its complete page.
            </p>
            <Link
              to="/properties"
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#133227] border-b border-[#C0A573] pb-1 hover:text-[#9C7E4B] transition-colors"
            >
              View All Resale Flats ({properties.length})
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </ArchReveal>
        </div>

        {loading ? (
          <div className="space-y-10">
            {[0, 1].map((n) => (
              <div key={n} className="h-[460px] bg-[#ECE5DA]/70 border border-[#E3DBCD] animate-pulse" />
            ))}
          </div>
        ) : showcaseProperties.length > 0 ? (
          <div className="space-y-12 sm:space-y-16">
            {showcaseProperties.map((property, index) => (
              <PropertyShowcaseCard
                key={property._id || property.slug || index}
                property={property}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="p-12 bg-[#FBF9F5] border border-[#E3DBCD] text-center">
            <Building2 className="w-10 h-10 text-[#C0A573] mx-auto mb-3" />
            <h3 className="font-serif text-3xl text-[#133227]">New Resale Flats Arriving Shortly</h3>
            <p className="mt-2 text-sm text-[#53625B] max-w-md mx-auto">
              Freshly verified residences in Malviya Nagar, Pratap Nagar, and Jagatpura will appear
              here soon.
            </p>
          </div>
        )}

        {extraProperties.length > 0 && (
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {extraProperties.map((property) => (
              <PropertyCard key={property._id || property.slug} property={property} />
            ))}
          </div>
        )}
      </section>

      {/* ==================== 4. DIRECT DLC-RATE FLAT PURCHASE (EXACT USER COPY) ==================== */}
      <section
        id="direct-buy"
        className="relative bg-[#133227] text-[#F7F3ED] py-20 sm:py-28 overflow-hidden scroll-mt-24"
      >
        <div className="pointer-events-none absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#C0A573] to-transparent" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[#C0A573]/15" />
        <div className="pointer-events-none absolute -left-20 -bottom-20 h-72 w-72 rounded-full border border-[#C0A573]/10" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14 items-end">
            <ArchReveal className="lg:col-span-7">
              <SectionEyebrow light>Direct Flat Purchase</SectionEyebrow>
              <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-medium leading-[1.08]">
                Sell Your Flat Directly at the{' '}
                <span className="italic font-normal text-[#E6D4AD]">DLC Rate</span>
              </h2>
            </ArchReveal>
            <ArchReveal delay={0.1} className="lg:col-span-5">
              <p className="text-base sm:text-[17px] leading-relaxed text-[#F7F3ED]/90 font-light">
                {DLC_DIRECT_BUY.intro}
              </p>
            </ArchReveal>
          </div>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DLC_DIRECT_BUY.points.map((point) => (
              <StaggerItem
                key={point.index}
                className="p-7 bg-[#0B241B]/70 border border-[#C0A573]/35 hover:border-[#C0A573] transition-colors duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className="font-serif text-4xl text-[#C0A573] font-medium tabular-nums">
                    {point.index}
                  </span>
                  <div className="mt-4 mb-4 h-[1px] w-10 bg-[#C0A573]/60" />
                  <h3 className="font-serif text-2xl font-medium text-[#FBF9F5]">{point.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#F7F3ED]/80">{point.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <ArchReveal delay={0.18} className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#C0A573]/25 pt-8">
            <p className="text-xs sm:text-sm text-[#D9C398] tracking-[0.06em]">
              Active direct purchase zones: Malviya Nagar • Pratap Nagar • Jagatpura
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#C0A573] text-[#0B241B] text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-[#D9C398] transition-colors"
            >
              Request DLC Valuation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ArchReveal>
        </div>
      </section>

      {/* ==================== 5. 4-STEP PROCESS ==================== */}
      <section className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <ArchReveal className="text-center max-w-2xl mx-auto mb-16">
          <SectionEyebrow centered>17 Years of Refined Process</SectionEyebrow>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-medium text-[#133227]">
            Four Calm Steps to Closure
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] text-[#53625B] leading-relaxed">
            Built on seventeen years of Jaipur market experience across sales and past rental
            advisory — focused today purely on stress-free resale flat transactions.
          </p>
        </ArchReveal>

        <StaggerGroup className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="pointer-events-none hidden lg:block absolute top-8 left-12 right-12 h-[1px] bg-gradient-to-r from-[#C0A573]/25 via-[#C0A573] to-[#C0A573]/25" />
          {ADVISORY_STEPS.map((item) => (
            <StaggerItem key={item.step} className="relative pt-2 text-left">
              <div className="relative z-10 inline-flex items-center justify-center h-14 w-14 bg-[#F7F3ED] border border-[#C0A573] text-[#133227] font-serif text-2xl font-semibold tabular-nums shadow-sm">
                {item.step}
              </div>
              <h3 className="mt-5 font-serif text-2xl font-medium text-[#133227]">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#53625B]">{item.desc}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* ==================== 6. VERIFICATION CHECKLIST SPLIT ==================== */}
      <section className="bg-[#FFFFFF] border-y border-[#E3DBCD] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <ArchReveal className="lg:col-span-6 relative">
            <div className="arch-frame overflow-hidden border border-[#E3DBCD] shadow-editorial">
              <img
                src={ADVISORY_IMAGE}
                alt="Renovated Jaipur resale flat interior inspected by Chaar Deewar Homes"
                loading="lazy"
                className="w-full h-[380px] sm:h-[480px] object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-6 -right-6 bg-[#133227] text-[#FBF9F5] p-6 border border-[#C0A573]/70 shadow-floating max-w-[260px]">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#D9C398]">17+ Years</p>
              <p className="mt-2 font-serif text-2xl leading-snug">
                6-Point Inspection Before Every Resale Deal
              </p>
            </div>
          </ArchReveal>

          <ArchReveal delay={0.12} className="lg:col-span-6 lg:pl-6">
            <SectionEyebrow>Before We Recommend</SectionEyebrow>
            <h2 className="mt-4 font-serif text-4xl sm:text-[44px] leading-[1.1] font-medium text-[#133227]">
              What Every Resale Flat Passes Through
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#53625B]">
              In resale real estate, peace of mind comes from what you verify before paying a
              token. Here is the quiet groundwork our Jaipur team completes on every flat.
            </p>

            <ul className="mt-7 space-y-3.5">
              {VERIFICATION_CHECKLIST.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-[#17231F]">
                  <CheckCircle2 className="w-[18px] h-[18px] text-[#1B4436] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#133227] border-b border-[#C0A573] pb-1 hover:text-[#9C7E4B] transition-colors"
              >
                Read About Our 17-Year Story
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </ArchReveal>
        </div>
      </section>

      {/* ==================== 7. ONLY 3 ACTIVE JAIPUR LOCALITIES ==================== */}
      <section className="py-20 sm:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <ArchReveal>
            <SectionEyebrow>Current Service Range</SectionEyebrow>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium text-[#133227]">
              Three Localities. Deep Mastery.
            </h2>
          </ArchReveal>
          <ArchReveal delay={0.1} className="max-w-md md:text-right">
            <p className="text-sm leading-relaxed text-[#53625B]">
              We work strictly within Malviya Nagar, Pratap Nagar, and Jagatpura — ensuring sharp
              local pricing and faster closures.
            </p>
          </ArchReveal>
        </div>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {JAIPUR_NEIGHBORHOODS.map((area, idx) => (
            <StaggerItem key={area.name}>
              <button
                type="button"
                onClick={() => navigate(`/properties?neighborhood=${encodeURIComponent(area.name)}`)}
                className="group w-full h-full text-left p-8 bg-[#FBF9F5] border border-[#E3DBCD] hover:border-[#C0A573] hover:bg-[#FFFFFF] transition-all duration-300 shadow-soft hover:shadow-editorial flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9C7E4B]">
                      {area.tag}
                    </p>
                    <span className="font-serif text-2xl text-[#C0A573] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-3xl sm:text-4xl font-medium text-[#133227] group-hover:text-[#1B4436]">
                      {area.name}
                    </h3>
                    <ArrowUpRight className="w-5 h-5 text-[#C0A573] group-hover:text-[#133227] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 mt-1.5" />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#53625B]">{area.summary}</p>
                </div>
                <p className="mt-7 pt-4 border-t border-[#E3DBCD] text-[11px] uppercase tracking-[0.16em] text-[#133227]/80 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#C0A573]" />
                  {area.corridor}
                </p>
              </button>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* ==================== 8. STAR-BASED CLIENT REVIEWS ==================== */}
      <ReviewsSection />

      {/* ==================== 9. TRUST PILLARS & SERVICES ==================== */}
      <section className="bg-[#ECE5DA]/50 border-b border-[#E3DBCD] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <ArchReveal className="text-center max-w-2xl mx-auto mb-14">
            <SectionEyebrow centered>Resale Specialization</SectionEyebrow>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-medium text-[#133227]">
              Focused Support From Start to Keys
            </h2>
          </ArchReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {ADVISORY_SERVICES.map((svc, idx) => (
              <ArchReveal
                key={svc.title}
                delay={idx * 0.08}
                className="p-7 bg-[#FBF9F5] border border-[#E3DBCD] border-t-2 border-t-[#133227] hover:border-t-[#C0A573] transition-colors shadow-sm"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9C7E4B] tabular-nums">
                  0{idx + 1}
                </p>
                <h3 className="mt-3 font-serif text-2xl font-medium text-[#133227]">{svc.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#53625B]">{svc.desc}</p>
              </ArchReveal>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRUST_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="p-5 bg-[#FFFFFF] border border-[#E3DBCD] flex items-start gap-3"
              >
                <span className="font-serif text-2xl text-[#C0A573] font-semibold tabular-nums shrink-0">
                  {pillar.index}
                </span>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#133227]">
                    {pillar.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#53625B]">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 10. FREQUENTLY ASKED QUESTIONS ==================== */}
      <section className="py-20 sm:py-28 max-w-4xl mx-auto px-4 sm:px-6 lg:px-10">
        <ArchReveal className="text-center mb-12">
          <SectionEyebrow centered>Clarity First</SectionEyebrow>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-medium text-[#133227]">
            Frequently Asked Questions
          </h2>
        </ArchReveal>

        <div className="divide-y divide-[#E3DBCD] border-y border-[#E3DBCD] bg-[#FBF9F5]/80">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q} className="px-5 sm:px-8">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-6 flex items-center justify-between gap-4 text-left"
                >
                  <span className="font-serif text-xl sm:text-2xl font-medium text-[#133227]">
                    {faq.q}
                  </span>
                  <span className="shrink-0 h-8 w-8 flex items-center justify-center border border-[#C0A573]/70 text-[#133227]">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: LUXURY_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-sm sm:text-[15px] leading-relaxed text-[#53625B] max-w-3xl">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
