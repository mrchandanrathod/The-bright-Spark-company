import { MARQUEE_FEATURES } from '../data/studioData';

function MarqueeIcon({ id }: { id: (typeof MARQUEE_FEATURES)[number]['id'] }) {
  switch (id) {
    case 'responsive':
      return (
        <svg
          className="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8M12 17v4" />
        </svg>
      );
    case 'seo':
      return (
        <svg
          className="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3M11 8v6M8 11h6" />
        </svg>
      );
    case 'customizable':
      return (
        <svg
          className="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1M7.7 16.3l-2.1 2.1" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case 'interactive':
      return (
        <svg
          className="w-4 h-4"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m13 2-9 12h7l-1 8 9-12h-7l1-8z" />
        </svg>
      );
  }
}

function MarqueeHalf({ ariaHidden }: { ariaHidden?: boolean }) {
  const repeated = [...MARQUEE_FEATURES, ...MARQUEE_FEATURES];
  return (
    <div className="flex items-center shrink-0" aria-hidden={ariaHidden}>
      {repeated.map((feature, index) => (
        <div
          key={`${feature.id}-${index}`}
          className="inline-flex items-center gap-3 pr-10 md:pr-14 shrink-0"
        >
          <span className="w-8 h-8 rounded-full bg-primary/15 border border-primary/35 text-primary flex items-center justify-center shrink-0">
            <MarqueeIcon id={feature.id} />
          </span>
          <span className="font-body text-label-lg font-semibold tracking-wide text-pure-white whitespace-nowrap">
            {feature.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export function FeatureMarquee() {
  return (
    <section
      aria-label="Studio Features"
      className="tbs-marquee relative overflow-hidden border-y border-pure-white/15 bg-surface/95 backdrop-blur-xl py-4"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-28 z-10 bg-gradient-to-r from-surface to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-28 z-10 bg-gradient-to-l from-surface to-transparent" />
      <div className="tbs-marquee-track">
        <MarqueeHalf />
        <MarqueeHalf ariaHidden />
      </div>
    </section>
  );
}
