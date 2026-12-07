import React from 'react';
import {
  BRAND_CONTACT,
  PRODUCT_CATEGORIES,
  ProductCategory,
} from '../data/products';

interface FooterProps {
  onSelectCategory: (category: ProductCategory) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory }) => {
  const categoryLinks = PRODUCT_CATEGORIES.filter((c) => c !== 'All');

  const handleCategoryClick = (category: ProductCategory) => {
    onSelectCategory(category);
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0D2B3B] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="inline-flex items-center gap-3 rounded-lg bg-white px-3 py-2"
            >
              <img
                src={BRAND_CONTACT.logoPath}
                alt="Mooverrub Logo"
                referrerPolicy="no-referrer"
                className="h-8 w-auto object-contain"
              />
              <span className="font-display text-lg font-bold tracking-tight text-[#0D2B3B]">
                Mooverrub
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
              Mooverrub manufactures and supplies industrial-grade rubber flooring,
              gym mats, EPDM rolls, interlocking tiles, cow mats, drainage mats, and
              entrance solutions engineered for long-term performance.
            </p>

            <p className="mt-4 text-xs font-semibold tracking-wide text-[#7CE1EA]">
              All-Over India Delivery Available
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <a href="#home" className="transition-colors hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#why-choose-us"
                  className="transition-colors hover:text-white"
                >
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#products" className="transition-colors hover:text-white">
                  Products
                </a>
              </li>
              <li>
                <a href="#inquiry" className="transition-colors hover:text-white">
                  Request a Quote
                </a>
              </li>
              <li>
                <a
                  href="#contact-info"
                  className="transition-colors hover:text-white"
                >
                  Contact Information
                </a>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Product Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              <li>
                <button
                  type="button"
                  onClick={() => handleCategoryClick('All')}
                  className="text-left transition-colors hover:text-white cursor-pointer"
                >
                  All 11 Flooring Products
                </button>
              </li>
              {categoryLinks.map((category) => (
                <li key={category}>
                  <button
                    type="button"
                    onClick={() => handleCategoryClick(category)}
                    className="text-left transition-colors hover:text-white cursor-pointer"
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              Direct Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li>
                <span className="block text-xs text-white/55">Email</span>
                <a
                  href={`mailto:${BRAND_CONTACT.email}`}
                  className="font-medium text-white transition-colors hover:text-[#7CE1EA]"
                >
                  {BRAND_CONTACT.email}
                </a>
              </li>
              <li>
                <span className="block text-xs text-white/55">
                  Phone &amp; WhatsApp Connected
                </span>
                <a
                  href={BRAND_CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono font-medium text-white tabular-nums transition-colors hover:text-[#7CE1EA]"
                >
                  {BRAND_CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <span className="block text-xs text-white/55">Instagram</span>
                <a
                  href={BRAND_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-white transition-colors hover:text-[#7CE1EA]"
                >
                  @mooverrub
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Delivery Notice */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/15 pt-8 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Mooverrub. All rights reserved.</p>
          <p>
            Rubber Manufacturing &amp; Flooring Supply · All-Over India Delivery
          </p>
        </div>
      </div>
    </footer>
  );
};
