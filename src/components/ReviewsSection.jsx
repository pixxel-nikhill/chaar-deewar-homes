import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, CheckCircle2, Loader2, PenLine, X } from 'lucide-react';
import { apiGet, apiJson } from '../lib/api.js';
import { FALLBACK_REVIEWS, JAIPUR_NEIGHBORHOODS } from '../lib/constants.js';
import { ArchReveal, SectionEyebrow, StaggerGroup, StaggerItem, LUXURY_EASE } from './MotionPrimitives.jsx';

function StarRow({ value, size = 'sm' }) {
  const cls = size === 'lg' ? 'w-5 h-5' : 'w-4 h-4';
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${cls} ${
            star <= Math.round(value)
              ? 'fill-[#C0A573] text-[#C0A573]'
              : 'fill-transparent text-[#D6CEC0]'
          }`}
        />
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const [reviews, setReviews] = useState(FALLBACK_REVIEWS);
  const [stats, setStats] = useState({
    average: 5.0,
    count: FALLBACK_REVIEWS.length,
    distribution: { 5: FALLBACK_REVIEWS.length, 4: 0, 3: 0, 2: 0, 1: 0 },
  });
  const [formOpen, setFormOpen] = useState(false);
  const [hoverRating, setHoverRating] = useState(0);
  const [form, setForm] = useState({
    name: '',
    locality: 'Malviya Nagar',
    rating: 5,
    title: '',
    comment: '',
    transactionType: 'Sold at DLC Rate',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await apiGet('/api/reviews');
        if (!active) return;
        if (Array.isArray(res?.reviews) && res.reviews.length > 0) {
          setReviews(res.reviews);
        }
        if (res?.stats && res.stats.count > 0) {
          setStats(res.stats);
        }
      } catch {
        // Keep starter reviews cleanly if API unreachable
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);
    try {
      const res = await apiJson('/api/reviews', 'POST', form);
      if (res?.review) {
        setReviews((prev) => [res.review, ...prev]);
      }
      if (res?.stats) {
        setStats(res.stats);
      }
      setSuccess(res?.message || 'Thank you for rating Chaar Deewar Homes!');
      setForm({
        name: '',
        locality: 'Malviya Nagar',
        rating: 5,
        title: '',
        comment: '',
        transactionType: 'Sold at DLC Rate',
      });
      setTimeout(() => {
        setFormOpen(false);
      }, 1800);
    } catch (err) {
      setError(err.message || 'Unable to submit review right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-20 sm:py-28 bg-[#FFFFFF] border-y border-[#E3DBCD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top Rating Summary Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
          <ArchReveal className="lg:col-span-6">
            <SectionEyebrow>Client Reviews</SectionEyebrow>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-medium text-[#133227] leading-[1.08]">
              Rated by Families Across{' '}
              <span className="italic font-normal text-[#1B4436]">Jaipur</span>
            </h2>
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#53625B] max-w-lg">
              Honest feedback from homeowners who sold directly at the DLC rate and families who
              bought verified resale flats with Chaar Deewar Homes.
            </p>
          </ArchReveal>

          {/* Overall Score Plate */}
          <ArchReveal delay={0.1} className="lg:col-span-6">
            <div className="p-6 sm:p-7 bg-[#F7F3ED] border border-[#C0A573]/55 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="text-center pr-5 border-r border-[#E3DBCD]">
                  <p className="font-serif text-5xl font-semibold text-[#133227] tabular-nums leading-none">
                    {Number(stats.average || 0).toFixed(1)}
                  </p>
                  <div className="mt-2">
                    <StarRow value={stats.average || 5} />
                  </div>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#53625B] tabular-nums">
                    {stats.count} {stats.count === 1 ? 'Review' : 'Reviews'}
                  </p>
                </div>

                {/* Star Breakdown Bars */}
                <div className="space-y-1.5 w-40 sm:w-44">
                  {[5, 4, 3, 2, 1].map((star) => {
                    const count = stats.distribution?.[star] || 0;
                    const pct = stats.count > 0 ? Math.round((count / stats.count) * 100) : 0;
                    return (
                      <div key={star} className="flex items-center gap-2 text-[11px] text-[#53625B]">
                        <span className="w-5 tabular-nums font-medium">{star}★</span>
                        <div className="flex-1 h-1.5 bg-[#E3DBCD] overflow-hidden">
                          <div
                            className="h-full bg-[#C0A573] transition-all duration-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="w-5 text-right tabular-nums text-[10px]">{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setFormOpen((v) => !v);
                  setSuccess('');
                  setError('');
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#133227] text-[#FBF9F5] text-[11px] font-semibold uppercase tracking-[0.18em] hover:bg-[#1B4436] transition-colors shrink-0"
              >
                {formOpen ? <X className="w-3.5 h-3.5" /> : <PenLine className="w-3.5 h-3.5 text-[#D9C398]" />}
                {formOpen ? 'Close Form' : 'Write a Review'}
              </button>
            </div>
          </ArchReveal>
        </div>

        {/* Interactive Star Review Submission Form */}
        <AnimatePresence>
          {formOpen && (
            <motion.form
              initial={{ opacity: 0, y: -12, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -8, height: 0 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              onSubmit={handleSubmit}
              className="overflow-hidden mb-12"
            >
              <div className="p-6 sm:p-8 bg-[#FBF9F5] border border-[#C0A573] shadow-soft space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E3DBCD] pb-4">
                  <div>
                    <h3 className="font-serif text-3xl font-medium text-[#133227]">
                      Share Your Experience
                    </h3>
                    <p className="text-xs text-[#53625B]">
                      Click a star below to rate your experience with Chaar Deewar Homes.
                    </p>
                  </div>

                  {/* Interactive 5-Star Picker */}
                  <div className="flex items-center gap-1.5 bg-[#FFFFFF] px-4 py-2.5 border border-[#E3DBCD]">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const active = star <= (hoverRating || form.rating);
                      return (
                        <button
                          key={star}
                          type="button"
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          onClick={() => setForm({ ...form, rating: star })}
                          aria-label={`Rate ${star} out of 5 stars`}
                          className="p-0.5 transition-transform hover:scale-110"
                        >
                          <Star
                            className={`w-6 h-6 transition-colors ${
                              active
                                ? 'fill-[#C0A573] text-[#C0A573]'
                                : 'fill-transparent text-[#D6CEC0]'
                            }`}
                          />
                        </button>
                      );
                    })}
                    <span className="ml-2 text-xs font-semibold text-[#133227] tabular-nums">
                      {form.rating}.0 / 5
                    </span>
                  </div>
                </div>

                {success ? (
                  <div className="p-5 bg-[#E7EFEA] border border-[#1B4436]/25 flex items-center gap-3 text-sm text-[#133227]">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>{success}</span>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53625B] mb-1.5">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="e.g., Amit Verma"
                          className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E3DBCD] focus:border-[#133227] focus:outline-none text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53625B] mb-1.5">
                          Locality
                        </label>
                        <select
                          value={form.locality}
                          onChange={(e) => setForm({ ...form, locality: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E3DBCD] focus:border-[#133227] focus:outline-none text-sm"
                        >
                          {JAIPUR_NEIGHBORHOODS.map((area) => (
                            <option key={area.name} value={area.name}>
                              {area.name}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53625B] mb-1.5">
                          Experience Type
                        </label>
                        <select
                          value={form.transactionType}
                          onChange={(e) => setForm({ ...form, transactionType: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E3DBCD] focus:border-[#133227] focus:outline-none text-sm"
                        >
                          <option value="Sold at DLC Rate">Sold at DLC Rate</option>
                          <option value="Bought Resale Flat">Bought Resale Flat</option>
                          <option value="Resale Advisory">Resale Advisory</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53625B] mb-1.5">
                        Headline (Optional)
                      </label>
                      <input
                        type="text"
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                        placeholder="e.g., Transparent paperwork and smooth 10-day registry"
                        className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E3DBCD] focus:border-[#133227] focus:outline-none text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53625B] mb-1.5">
                        Your Review *
                      </label>
                      <textarea
                        rows={3}
                        required
                        value={form.comment}
                        onChange={(e) => setForm({ ...form, comment: e.target.value })}
                        placeholder="Share what stood out during your purchase or direct flat sale..."
                        className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E3DBCD] focus:border-[#133227] focus:outline-none text-sm resize-none"
                      />
                    </div>

                    {error && (
                      <p className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2">
                        {error}
                      </p>
                    )}

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center gap-2 px-7 py-3 bg-[#133227] text-[#FBF9F5] text-[11px] font-semibold uppercase tracking-[0.2em] hover:bg-[#1B4436] disabled:opacity-60"
                      >
                        {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                        Submit Review
                      </button>
                    </div>
                  </>
                )}
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Review Cards Grid */}
        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <StaggerItem
              key={rev._id}
              className="p-7 bg-[#FBF9F5] border border-[#E3DBCD] hover:border-[#C0A573] transition-colors flex flex-col justify-between shadow-soft"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <StarRow value={rev.rating} />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9C7E4B]">
                    {rev.transactionType}
                  </span>
                </div>

                {rev.title && (
                  <h3 className="font-serif text-2xl font-medium text-[#133227] leading-snug mb-2">
                    “{rev.title}”
                  </h3>
                )}
                <p className="text-sm leading-relaxed text-[#53625B]">{rev.comment}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E3DBCD] flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-[#133227]">{rev.name}</p>
                  <p className="text-[11px] text-[#7A8780]">{rev.locality}, Jaipur</p>
                </div>
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#1B4436] bg-[#E7EFEA] px-2.5 py-1 border border-[#1B4436]/15">
                  Verified Client
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
