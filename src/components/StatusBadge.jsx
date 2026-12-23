import React from 'react';

function getBadgeStyle(status = '') {
  const s = status.toLowerCase();
  if (s.includes('sold') || s.includes('rented')) {
    return 'bg-[#463631] text-[#F7F3ED] border-[#6A524A]';
  }
  if (s.includes('offer') || s.includes('reserved') || s.includes('pending')) {
    return 'bg-[#8F6526] text-[#FBF9F5] border-[#C0A573]';
  }
  if (s.includes('rent')) {
    return 'bg-[#FBF9F5] text-[#133227] border-[#C0A573]';
  }
  if (s.includes('featured') || s.includes('exclusive') || s.includes('signature')) {
    return 'bg-[#133227] text-[#F3EBD9] border-[#C0A573]/70';
  }
  if (s.includes('new') || s.includes('ready') || s.includes('renovated')) {
    return 'bg-[#1B4436] text-[#FBF9F5] border-[#C0A573]/60';
  }
  return 'bg-[#133227] text-[#FBF9F5] border-[#133227]';
}

export default function StatusBadge({ status, className = '' }) {
  if (!status) return null;
  const s = status.toLowerCase();
  const showDot = !s.includes('sold') && !s.includes('rented');

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] border backdrop-blur-sm shadow-sm ${getBadgeStyle(
        status
      )} ${className}`}
    >
      {showDot && (
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            s.includes('rent') ? 'bg-[#133227]' : 'bg-[#D9C398]'
          }`}
        />
      )}
      {status}
    </span>
  );
}
