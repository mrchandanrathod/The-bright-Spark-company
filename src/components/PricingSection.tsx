import { PRICING_CATEGORIES, type PricingCategory } from '../data/studioData';

interface PricingSectionProps {
  onOpenAllPackages: () => void;
  onRequestCustomQuote: () => void;
  onSelectCategory: (category: PricingCategory) => void;
}

export function PricingSection({
  onOpenAllPackages,
  onRequestCustomQuote,
  onSelectCategory,
}: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20 space-y-10 tabular-nums"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white">
            Pricing
          </h2>
          <p className="font-body text-body-md text-on-surface-variant mt-2 max-w-2xl">
            Clear INR packages across Website Development, Redesign, CRM &amp; Ad Video Creation.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenAllPackages}
            className="px-6 py-3 rounded-full bg-primary text-on-primary font-semibold text-label-lg hover:opacity-90 transition-opacity cursor-pointer"
          >
            See Pricing &amp; Packages
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onRequestCustomQuote();
            }}
            className="px-6 py-3 rounded-full border border-pure-white/25 text-pure-white font-semibold text-label-lg hover:border-primary transition-colors"
          >
            Request Custom Quote
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PRICING_CATEGORIES.map((category) => {
          if (category.highlighted) {
            return (
              <div
                key={category.id}
                className="p-7 rounded-xl bg-pure-white/10 backdrop-blur-2xl border border-primary/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  {category.badge && (
                    <span className="inline-block font-mono text-label-sm uppercase tracking-widest px-3 py-1 rounded-full bg-primary/15 text-primary border border-primary/40 font-semibold">
                      {category.badge}
                    </span>
                  )}
                  <h3 className="font-headline text-headline-sm text-pure-white">
                    {category.service}
                  </h3>
                  <p className="font-headline text-headline-lg-mobile lg:text-[32px] lg:leading-[38px] xl:text-[36px] xl:leading-[42px] whitespace-nowrap text-primary">
                    {category.startingPrice}
                  </p>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {category.summary}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectCategory(category)}
                  className="text-center py-2.5 rounded-full bg-primary text-on-primary font-semibold text-label-lg hover:opacity-90 transition-opacity cursor-pointer"
                >
                  {category.ctaLabel}
                </button>
              </div>
            );
          }

          return (
            <div
              key={category.id}
              className="p-7 rounded-xl bg-pure-white/5 backdrop-blur-xl border border-pure-white/15 hover:-translate-y-1 hover:border-primary/50 transition-all duration-300 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <h3 className="font-headline text-headline-sm text-pure-white">
                  {category.service}
                </h3>
                <p className="font-headline text-headline-lg-mobile lg:text-[32px] lg:leading-[38px] xl:text-[36px] xl:leading-[42px] whitespace-nowrap text-pure-white">
                  {category.startingPrice}
                </p>
                <p className="font-body text-body-md text-on-surface-variant">
                  {category.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectCategory(category)}
                className="text-center py-2.5 rounded-full border border-pure-white/25 text-pure-white font-semibold text-label-lg hover:border-primary transition-colors cursor-pointer"
              >
                {category.ctaLabel}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
