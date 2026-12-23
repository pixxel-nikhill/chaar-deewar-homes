import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, CheckCircle2, ArrowRight, Eye, Scale, FileCheck2 } from 'lucide-react';
import {
  ADVISORY_IMAGE,
  DLC_DIRECT_BUY,
  TRUST_PILLARS,
  VERIFICATION_CHECKLIST,
  ADVISORY_SERVICES,
} from '../lib/constants.js';
import {
  ArchReveal,
  GoldLineDraw,
  SectionEyebrow,
  StaggerGroup,
  StaggerItem,
} from '../components/MotionPrimitives.jsx';

export default function AboutPage() {
  return (
    <div className="bg-[#F7F3ED] paper-texture">
      {/* Hero */}
      <section className="bg-[#133227] text-[#FBF9F5] py-20 sm:py-24 border-b border-[#C0A573]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionEyebrow light>17 Years of Jaipur Experience</SectionEyebrow>
          <h1 className="mt-4 font-serif text-4xl sm:text-6xl font-medium leading-[1.05] max-w-4xl">
            Quiet Diligence. Written Commitments.
          </h1>
          <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-[#F7F3ED]/80">
            With 17 years of hands-on Jaipur real estate experience spanning sales and past rental
            advisory, Chaar Deewar Homes today focuses exclusively on resale flats and direct
            DLC-rate flat purchases across Malviya Nagar, Pratap Nagar, and Jagatpura.
          </p>
        </div>
      </section>

      {/* Story Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <ArchReveal className="lg:col-span-6">
          <SectionEyebrow>Our Focus Today</SectionEyebrow>
          <h2 className="mt-4 font-serif text-4xl sm:text-[44px] font-medium text-[#133227] leading-[1.1]">
            Exclusively Resale Flats &amp; Direct Purchase
          </h2>
          <GoldLineDraw className="mt-5 w-28" />
          <div className="mt-6 space-y-4 text-[15px] leading-[1.8] text-[#4D5C55]">
            <p>
              Seventeen years in Jaipur taught us how resale societies behave — which buildings age
              well, what realistic DLC-linked values look like, and how delayed registries drain
              both buyers and sellers.
            </p>
            <p>
              By concentrating strictly on three localities — <strong>Malviya Nagar</strong>,{' '}
              <strong>Pratap Nagar</strong>, and <strong>Jagatpura</strong> — we give every flat
              personal ground attention instead of chasing mass volume.
            </p>
            <p>{DLC_DIRECT_BUY.intro}</p>
          </div>
        </ArchReveal>

        <ArchReveal delay={0.12} className="lg:col-span-6">
          <div className="arch-frame border border-[#E3DBCD] shadow-editorial overflow-hidden">
            <img
              src={ADVISORY_IMAGE}
              alt="Chaar Deewar Homes Jaipur resale residence"
              className="w-full h-[380px] sm:h-[460px] object-cover"
            />
          </div>
        </ArchReveal>
      </section>

      {/* Direct DLC Purchase Box (Exact User Copy) */}
      <section className="bg-[#FFFFFF] border-y border-[#E3DBCD] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <ArchReveal className="max-w-3xl mb-12">
            <SectionEyebrow>Direct Flat Purchase</SectionEyebrow>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-medium text-[#133227] leading-[1.1]">
              {DLC_DIRECT_BUY.intro}
            </h2>
          </ArchReveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DLC_DIRECT_BUY.points.map((point) => (
              <StaggerItem
                key={point.index}
                className="p-7 bg-[#FBF9F5] border border-[#E3DBCD] border-t-2 border-t-[#133227] space-y-3"
              >
                <span className="font-serif text-3xl text-[#C0A573] font-semibold tabular-nums">
                  {point.index}
                </span>
                <h3 className="font-serif text-2xl font-medium text-[#133227]">{point.title}</h3>
                <p className="text-sm leading-relaxed text-[#53625B]">{point.desc}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Three Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {[
            {
              icon: Eye,
              title: 'Full Ground Honesty',
              desc: 'We share both the strengths and practical realities of every flat — sunlight, approach road, society upkeep, and future resale demand.',
            },
            {
              icon: Scale,
              title: 'DLC & Fair Market Clarity',
              desc: 'Grounded pricing tied to real local benchmarks so sellers know exact value and buyers step into a sound family home.',
            },
            {
              icon: FileCheck2,
              title: 'Written Legal Agreement',
              desc: 'Everything promised goes directly into a signed legal agreement, ensuring registry closure within 10 days once documents are clear.',
            },
          ].map(({ icon: Icon, title, desc }) => (
            <ArchReveal key={title} className="p-8 bg-[#FFFFFF] border border-[#E3DBCD] shadow-soft space-y-4">
              <span className="inline-flex h-12 w-12 items-center justify-center bg-[#133227] text-[#D9C398]">
                <Icon className="w-5 h-5" />
              </span>
              <h3 className="font-serif text-2xl font-medium text-[#133227]">{title}</h3>
              <p className="text-sm leading-relaxed text-[#53625B]">{desc}</p>
            </ArchReveal>
          ))}
        </div>
      </section>

      {/* 4 Trust Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TRUST_PILLARS.map((pillar) => (
            <ArchReveal
              key={pillar.index}
              className="p-8 bg-[#FFFFFF] border border-[#E3DBCD] shadow-soft flex gap-5"
            >
              <span className="font-serif text-4xl text-[#C0A573] font-medium shrink-0 tabular-nums">
                {pillar.index}
              </span>
              <div>
                <h3 className="font-serif text-2xl font-medium text-[#133227]">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#53625B]">{pillar.desc}</p>
              </div>
            </ArchReveal>
          ))}
        </div>
      </section>

      {/* Checklist + Services */}
      <section className="bg-[#133227] text-[#FBF9F5] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6">
            <SectionEyebrow light>Due Diligence</SectionEyebrow>
            <h2 className="mt-3 font-serif text-4xl font-medium">
              Our 6-Point Resale Verification Standard
            </h2>
            <ul className="mt-7 space-y-4">
              {VERIFICATION_CHECKLIST.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#F7F3ED]/90">
                  <CheckCircle2 className="w-[18px] h-[18px] text-[#D9C398] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ADVISORY_SERVICES.map((svc) => (
              <div
                key={svc.title}
                className="p-6 bg-[#0B241B]/75 border border-[#C0A573]/30 space-y-2"
              >
                <ShieldCheck className="w-4 h-4 text-[#D9C398]" />
                <h3 className="font-serif text-xl font-medium">{svc.title}</h3>
                <p className="text-xs leading-relaxed text-[#F7F3ED]/75">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 py-20 text-center">
        <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#133227]">
          Explore Verified Resale Flats
        </h2>
        <p className="mt-3 text-sm sm:text-[15px] text-[#53625B] max-w-xl mx-auto">
          Serving Malviya Nagar, Pratap Nagar, and Jagatpura with written transparency and 17 years
          of local insight.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#133227] text-[#FBF9F5] text-[11px] font-semibold uppercase tracking-[0.2em]"
          >
            View Resale Portfolio
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#C0A573] text-[#133227] text-[11px] font-semibold uppercase tracking-[0.2em] hover:bg-[#133227] hover:text-[#FBF9F5] transition-colors"
          >
            Sell at DLC Rate
          </Link>
        </div>
      </section>
    </div>
  );
}
