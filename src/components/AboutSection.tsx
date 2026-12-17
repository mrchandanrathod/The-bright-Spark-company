import { siteConfig } from '../config/siteConfig';

interface AboutSectionProps {
  onOpenStory: () => void;
  onOpenCertificate: () => void;
}

export function AboutSection({ onOpenStory, onOpenCertificate }: AboutSectionProps) {
  return (
    <section id="about" className="max-w-7xl mx-auto px-6 md:px-12 py-16">
      <div className="p-6 sm:p-8 md:p-10 rounded-xl bg-pure-white/5 backdrop-blur-xl border border-pure-white/15 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Founder & Studio Content */}
        <div className="lg:col-span-6 space-y-5">
          <p className="font-mono text-label-sm uppercase tracking-widest text-primary">About Us</p>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white">
            Founder &amp; Studio Leadership
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant">
            {siteConfig.brandName} is an India &amp; international digital studio partnering with
            startups, local enterprises, and established companies with clarity and craft.
          </p>
          <div>
            <button
              type="button"
              onClick={onOpenStory}
              className="inline-block text-label-lg text-primary underline underline-offset-4 hover:text-pure-white transition-colors cursor-pointer"
            >
              Read Full Studio Story →
            </button>
          </div>
        </div>

        {/* Right: Founder Certificate */}
        <div className="lg:col-span-6 p-5 sm:p-6 rounded-xl bg-pure-white/5 border border-pure-white/15 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-headline text-headline-sm text-pure-white">
              Founder Certificate
            </h3>
            <span className="material-symbols-outlined text-primary text-2xl" aria-hidden="true">
              verified
            </span>
          </div>
          <button
            type="button"
            onClick={onOpenCertificate}
            aria-label="Enlarge Founder Certificate"
            className="block w-full rounded-lg overflow-hidden border border-pure-white/20 bg-pure-white hover:border-primary transition-colors cursor-pointer"
          >
            <img
              src={siteConfig.founderCertificateUrl}
              alt={siteConfig.founderCertificateAlt}
              className="w-full h-auto block object-contain"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
