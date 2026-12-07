import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BRAND_CONTACT } from '../data/products';

export const WhatsAppFloat: React.FC = () => {
  return (
    <a
      href={`${BRAND_CONTACT.whatsappUrl}?text=${encodeURIComponent(
        'Hello Mooverrub, I would like to inquire about your rubber flooring products.'
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with Mooverrub on WhatsApp (${BRAND_CONTACT.phoneDisplay})`}
      className="fixed right-4 bottom-4 z-40 inline-flex h-12 items-center gap-2 rounded-xl border border-white/20 bg-[#133C50] px-4 text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#0E7A84] sm:right-6 sm:bottom-6 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AA3AE]"
    >
      <MessageCircle className="h-5 w-5 text-[#7CE1EA]" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
};
