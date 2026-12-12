import React from 'react';

const STRENGTHS = [
  {
    index: '01.',
    title: 'Premium Rubber-Based Materials',
    summary:
      'Engineered from dense, vulcanized rubber compounds for superior impact absorption, heavy barbell load resistance, reliable anti-slip traction, and long-term commercial durability.',
    spec: 'Shock absorption · Slip resistance · High density',
    span: 'lg:col-span-6',
  },
  {
    index: '02.',
    title: 'Variety of Designs',
    summary:
      'A complete surface catalog spanning solid top gym slabs, puzzle mats, 4-side interlocking tiles, continuous EPDM rolls, wooden-grain rubber, amoeba traction, hollow drainage, and scraper door mats.',
    spec: '11 specialized profiles · Indoor & wet-zone ready',
    span: 'lg:col-span-6',
  },
  {
    index: '03.',
    title: 'All-Over India Delivery',
    summary:
      'Dependable nationwide dispatch and freight coordination across every state and industrial hub in India—whether ordering a single stall set or full multi-floor commercial gym rolls.',
    spec: 'Pan-India logistics · Retail & B2B bulk dispatch',
    span: 'lg:col-span-12',
  },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section
      id="why-choose-us"
      className="border-b border-[#DDE5E9] bg-[#F7F9FA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#DDE5E9] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#0E7A84] uppercase">
              Why Choose Us
            </p>
            <h2
              className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0D2B3B] sm:text-3xl lg:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Why Moover Rubber Products?
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#4A6572] sm:text-base">
            Backed by 9 years of trusted experience, we deliver heavy-duty, quality-tested rubber gym mats, cow mats and commercial flooring built for maximum durability, safety, and long-term value.
          </p>
        </div>

        {/* Asymmetric architectural grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {STRENGTHS.map((item) => (
            <article
              key={item.index}
              className={`${item.span} flex flex-col justify-between rounded-xl border border-[#DDE5E9] bg-white p-6 transition-colors duration-150 hover:border-[#286688]/50 sm:p-8`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono text-sm font-medium text-[#0E7A84] tabular-nums">
                    {item.index}
                  </span>
                  <span className="text-xs text-[#5A7382]">{item.spec}</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-[#0D2B3B]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#334E5E] sm:text-base">
                  {item.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
