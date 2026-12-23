import React from 'react';
import { Phone, MessageCircle, MapPin, Clock, Mail, ShieldCheck } from 'lucide-react';
import { useSite } from '../context/SiteContext.jsx';
import { buildWhatsAppUrl } from '../lib/constants.js';
import { ArchReveal, SectionEyebrow } from '../components/MotionPrimitives.jsx';
import InquiryForm from '../components/InquiryForm.jsx';

export default function ContactPage() {
  const { settings } = useSite();
  const numbers = (settings.contactNumbers || []).slice(0, 3);

  return (
    <div className="bg-[#F7F3ED] paper-texture pb-20">
      <section className="bg-[#133227] text-[#FBF9F5] py-16 sm:py-20 border-b border-[#C0A573]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <SectionEyebrow light>Jaipur Advisory Desk</SectionEyebrow>
          <h1 className="mt-4 font-serif text-4xl sm:text-6xl font-medium leading-[1.06]">
            Get in Touch
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-[15px] text-[#F7F3ED]/80 leading-relaxed">
            Reach our Jaipur resale flat team directly on any of the 3 lines below — for buying a
            verified resale flat or selling directly at the DLC rate in Malviya Nagar, Pratap
            Nagar, or Jagatpura.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 -mt-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {numbers.map((item, idx) => (
            <ArchReveal
              key={`${item.phone}-${idx}`}
              delay={idx * 0.08}
              className="bg-[#FFFFFF] border border-[#C0A573]/55 shadow-editorial p-7 flex flex-col justify-between"
            >
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9C7E4B]">
                  {item.label}
                </p>
                <p className="mt-2 font-serif text-3xl font-semibold text-[#133227] tabular-nums">
                  {item.displayPhone}
                </p>
                <p className="mt-1 text-xs text-[#53625B]">{item.role}</p>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <a
                  href={`tel:${String(item.phone).replace(/\s+/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 py-2.5 bg-[#133227] text-[#FBF9F5] text-[11px] font-semibold uppercase tracking-[0.16em] hover:bg-[#1B4436] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D9C398]" />
                  Call
                </a>
                <a
                  href={buildWhatsAppUrl(item.whatsapp || item.phone)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-2.5 bg-[#1D7A4C] text-white text-[11px] font-semibold uppercase tracking-[0.16em] hover:bg-[#17643E] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
              </div>
            </ArchReveal>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <ArchReveal className="lg:col-span-7 bg-[#FFFFFF] border border-[#E3DBCD] p-7 sm:p-10 shadow-soft">
          <SectionEyebrow>Send a Brief</SectionEyebrow>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#133227]">
            Request a Private Consultation
          </h2>
          <p className="mt-2 mb-6 text-sm text-[#53625B]">
            Looking to buy a resale flat or sell your flat directly at the DLC rate in Malviya
            Nagar, Pratap Nagar, or Jagatpura? Share your brief below.
          </p>
          <InquiryForm defaultType="Consultation" />
        </ArchReveal>

        <ArchReveal delay={0.12} className="lg:col-span-5 space-y-6">
          <div className="bg-[#133227] text-[#FBF9F5] p-8 border border-[#C0A573]/45 space-y-6">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#D9C398]">
                Office &amp; Hours
              </p>
              <h3 className="mt-2 font-serif text-3xl font-medium">Visit Our Jaipur Desk</h3>
            </div>

            <div className="space-y-4 text-sm text-[#F7F3ED]/85">
              <p className="flex items-start gap-3">
                <MapPin className="w-[18px] h-[18px] text-[#D9C398] shrink-0 mt-0.5" />
                <span>{settings.officeAddress}</span>
              </p>
              <p className="flex items-start gap-3">
                <Clock className="w-[18px] h-[18px] text-[#D9C398] shrink-0 mt-0.5" />
                <span>{settings.officeHours}</span>
              </p>
              <p className="flex items-start gap-3">
                <Mail className="w-[18px] h-[18px] text-[#D9C398] shrink-0 mt-0.5" />
                <a href={`mailto:${settings.email}`} className="hover:text-[#D9C398]">
                  {settings.email}
                </a>
              </p>
            </div>
          </div>

          <div className="p-6 bg-[#FFFFFF] border border-[#E3DBCD] shadow-soft flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#1B4436] shrink-0 mt-0.5" />
            <div>
              <h4 className="font-serif text-xl font-medium text-[#133227]">
                Zero Spam Promise
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-[#53625B]">
                Your phone number is never shared with third-party portals or broker networks. You
                hear solely from Chaar Deewar Homes advisors.
              </p>
            </div>
          </div>
        </ArchReveal>
      </section>
    </div>
  );
}
