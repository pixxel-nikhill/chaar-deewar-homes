import React, { useState } from 'react';
import { CheckCircle2, Send, Loader2 } from 'lucide-react';
import { apiJson } from '../lib/api.js';

export default function InquiryForm({
  propertyId = null,
  propertyName = 'General Advisory',
  defaultType = 'Site Visit',
  compact = false,
}) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    inquiryType: defaultType,
    preferredTime: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setSubmitting(true);

    try {
      const res = await apiJson('/api/inquiries', 'POST', {
        ...form,
        propertyId,
        propertyName,
      });
      setSuccessMsg(
        res.message || 'Thank you! Our Jaipur advisory team will contact you shortly.'
      );
      setForm({
        name: '',
        phone: '',
        email: '',
        inquiryType: defaultType,
        preferredTime: '',
        message: '',
      });
    } catch (err) {
      setErrorMsg(err.message || 'Unable to submit right now. Please call or WhatsApp us.');
    } finally {
      setSubmitting(false);
    }
  };

  if (successMsg) {
    return (
      <div className="p-6 bg-[#E7EFEA] border border-[#1B4436]/25 text-center space-y-3">
        <CheckCircle2 className="w-8 h-8 text-[#133227] mx-auto" />
        <h4 className="font-serif text-2xl font-medium text-[#133227]">Request Received</h4>
        <p className="text-sm text-[#53625B] leading-relaxed">{successMsg}</p>
        <button
          type="button"
          onClick={() => setSuccessMsg('')}
          className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#133227] border-b border-[#C0A573] pb-0.5"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className={compact ? 'space-y-3.5' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
        <div>
          <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53625B] mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
            className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E3DBCD] focus:border-[#133227] focus:outline-none text-sm text-[#17231F] placeholder:text-[#7A8780]"
          />
        </div>
        <div>
          <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53625B] mb-1.5">
            Phone / WhatsApp *
          </label>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98XXX XXXXX"
            className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E3DBCD] focus:border-[#133227] focus:outline-none text-sm text-[#17231F] placeholder:text-[#7A8780] tabular-nums"
          />
        </div>
      </div>

      <div className={compact ? 'space-y-3.5' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
        <div>
          <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53625B] mb-1.5">
            Inquiry Purpose
          </label>
          <select
            value={form.inquiryType}
            onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
            className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E3DBCD] focus:border-[#133227] focus:outline-none text-sm text-[#17231F]"
          >
            <option value="Site Visit">Schedule Site Visit</option>
            <option value="Buy Resale Flat">Buy Resale Flat</option>
            <option value="Sell at DLC Rate">Sell My Flat at DLC Rate</option>
            <option value="Consultation">General Advice</option>
          </select>
        </div>
        <div>
          <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53625B] mb-1.5">
            Preferred Time (Optional)
          </label>
          <input
            type="text"
            value={form.preferredTime}
            onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
            placeholder="e.g., Tomorrow 11 AM"
            className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E3DBCD] focus:border-[#133227] focus:outline-none text-sm text-[#17231F] placeholder:text-[#7A8780]"
          />
        </div>
      </div>

      {!compact && (
        <div>
          <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53625B] mb-1.5">
            Email (Optional)
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E3DBCD] focus:border-[#133227] focus:outline-none text-sm text-[#17231F] placeholder:text-[#7A8780]"
          />
        </div>
      )}

      <div>
        <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#53625B] mb-1.5">
          Message
        </label>
        <textarea
          rows={compact ? 3 : 4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder={
            propertyName !== 'General Advisory'
              ? `Ask about ${propertyName}, pricing, paperwork, or visit slots...`
              : 'Tell us whether you want to buy a resale flat or sell directly at the DLC rate in Malviya Nagar, Pratap Nagar, or Jagatpura...'
          }
          className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#E3DBCD] focus:border-[#133227] focus:outline-none text-sm text-[#17231F] placeholder:text-[#7A8780] resize-none"
        />
      </div>

      {errorMsg && (
        <p className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#133227] text-[#FBF9F5] text-[11px] font-semibold uppercase tracking-[0.2em] hover:bg-[#1B4436] disabled:opacity-60 transition-colors border border-[#133227] hover:border-[#C0A573]"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending Request...
          </>
        ) : (
          <>
            <Send className="w-3.5 h-3.5" />
            Request Advisor Callback
          </>
        )}
      </button>
    </form>
  );
}
