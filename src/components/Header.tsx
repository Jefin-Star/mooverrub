import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_CONTACT } from '../data/products';

interface HeaderProps {
  onRequestQuote: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'Products', href: '#products' },
  { label: 'Inquiry', href: '#inquiry' },
  { label: 'Contact', href: '#contact-info' },
];

export const Header: React.FC<HeaderProps> = ({ onRequestQuote }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DDE5E9] bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:px-8">
        {/* Zone 1: Clean unaltered Mooverrub logo + brand wordmark */}
        <a
          href="#home"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1AA3AE]"
          aria-label="Mooverrub Home"
        >
          <img
            src={BRAND_CONTACT.logoPath}
            alt="Mooverrub Logo"
            referrerPolicy="no-referrer"
            className="h-9 w-auto object-contain sm:h-10"
          />
          <span className="font-display text-lg font-bold tracking-tight text-[#0D2B3B] sm:text-xl">
            Mooverrub
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-sm font-medium text-[#334E5E] transition-colors duration-150 hover:text-[#0D2B3B] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-[#1AA3AE] after:transition-transform after:duration-150 hover:after:scale-x-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1AA3AE]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary quick-action CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRequestQuote}
            className="hidden rounded-lg bg-[#133C50] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0D2B3B] active:translate-y-px sm:inline-flex whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AA3AE]"
          >
            Request a Quote
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#DDE5E9] text-[#0D2B3B] transition-colors hover:bg-[#F7F9FA] md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AA3AE]"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#DDE5E9] bg-white px-4 py-4 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="flex min-h-11 items-center rounded-lg px-3 py-2 text-base font-medium text-[#0D2B3B] transition-colors hover:bg-[#F7F9FA]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onRequestQuote();
              }}
              className="mt-2 flex min-h-11 w-full items-center justify-center rounded-lg bg-[#133C50] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0D2B3B] cursor-pointer"
            >
              Request a Quote
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
