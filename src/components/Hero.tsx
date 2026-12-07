import React, { useState } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { BRAND_CONTACT } from '../data/products';

interface HeroProps {
  onExploreProducts: () => void;
  onGetQuote: () => void;
}

const KEY_METRICS = [
  {
    value: '11 Flooring Lines',
    detail: 'Gym, commercial, livestock, drainage & kids surfaces',
  },
  {
    value: '6mm – 30mm',
    detail: 'Precision thickness options for every impact load',
  },
  {
    value: 'Custom Cut Sizes',
    detail: 'Tailored dimensions and continuous roll lengths',
  },
  {
    value: 'All-Over India',
    detail: 'Direct manufacturing dispatch & nationwide logistics',
  },
];

export const Hero: React.FC<HeroProps> = ({ onExploreProducts, onGetQuote }) => {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <section
      id="home"
      className="border-b border-[#DDE5E9] bg-white pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Value proposition & CTAs */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#0E7A84] uppercase">
                Mooverrub Rubber Manufacturing &amp; Flooring
              </p>

              <h1
                className="mt-4 max-w-2xl font-display font-bold tracking-tight text-[#0D2B3B]"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.6rem)',
                  lineHeight: 1.08,
                  textWrap: 'balance',
                }}
              >
                Engineered rubber flooring built for heavy impact.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#334E5E] sm:text-lg">
                Mooverrub supplies high-density gym mats, EPDM rolls, interlocking tiles,
                livestock cow mats, drainage mats, and entrance systems across India.
                Built for commercial gyms, industrial facilities, farms, and modern spaces.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onExploreProducts}
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-lg bg-[#133C50] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0D2B3B] active:translate-y-px whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AA3AE]"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onGetQuote}
                  className="inline-flex min-h-12 items-center justify-center rounded-lg border border-[#133C50]/25 bg-white px-6 py-3 text-sm font-semibold text-[#133C50] transition-colors duration-150 hover:border-[#133C50] hover:bg-[#F7F9FA] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1AA3AE]"
                >
                  Get a Quote
                </button>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#DDE5E9] pt-5 text-sm text-[#4A6572]">
              <span>Direct Manufacturer Supply</span>
              <span aria-hidden="true">·</span>
              <span>Custom Sizing &amp; Thickness</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#0D2B3B]">All-Over India Delivery</span>
            </div>
          </div>

          {/* Right column: High-impact commercial gym flooring visual */}
          <div className="relative min-h-[280px] overflow-hidden rounded-xl border border-[#DDE5E9] bg-[#0D2B3B] sm:min-h-[360px] lg:col-span-6 lg:h-full">
            {!heroImgError ? (
              <img
                src={BRAND_CONTACT.heroImagePath}
                alt="Commercial fitness facility fitted with Mooverrub high-density black rubber flooring"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-[#0D2B3B] via-[#133C50] to-[#286688] p-8 text-center text-white">
                <ShieldCheck className="h-12 w-12 text-[#1AA3AE]" />
                <p className="mt-4 font-display text-xl font-semibold">
                  Mooverrub Commercial Flooring Systems
                </p>
                <p className="mt-2 max-w-sm text-sm text-white/80">
                  High-density rubber slabs, EPDM rolls, interlocking tiles, and drainage mats.
                </p>
              </div>
            )}

            {/* Measured bottom contrast scrim */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D2B3B]/90 via-[#0D2B3B]/45 to-transparent p-5 sm:p-6"
            >
              <p className="text-xs font-medium tracking-wide text-[#7CE1EA]">
                Commercial Strength &amp; Functional Zones
              </p>
              <p className="mt-1 text-sm font-medium text-white">
                High-density shock absorption, barbell protection, and slip-resistant grip.
              </p>
            </div>
          </div>
        </div>

        {/* Full-width 4-column specification strip below hero split */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-[#DDE5E9] rounded-xl border border-[#DDE5E9] bg-[#F7F9FA] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {KEY_METRICS.map((item) => (
            <div key={item.value} className="p-5 sm:p-6">
              <p className="font-display text-lg font-bold tracking-tight text-[#0D2B3B] tabular-nums">
                {item.value}
              </p>
              <p className="mt-1.5 text-sm leading-snug text-[#4A6572]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
