import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SectionEyebrow } from '../components/MotionPrimitives.jsx';

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] bg-[#F7F3ED] paper-texture flex flex-col items-center justify-center text-center px-4 py-20">
      <SectionEyebrow centered>Page Not Found</SectionEyebrow>
      <h1 className="mt-4 font-serif text-7xl font-medium text-[#133227]">404</h1>
      <p className="mt-3 text-sm text-[#53625B] max-w-md">
        The address you requested could not be found. Return to Chaar Deewar Homes to explore our
        curated Jaipur residences.
      </p>
      <Link
        to="/"
        className="mt-7 inline-flex items-center gap-2 px-6 py-3 bg-[#133227] text-[#FBF9F5] text-[11px] font-semibold uppercase tracking-[0.2em]"
      >
        <ArrowLeft className="w-4 h-4" />
        Return Home
      </Link>
    </div>
  );
}
