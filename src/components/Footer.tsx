import { siteConfig, type SocialLinkConfig } from '../config/siteConfig';
import { SERVICES_DATA, type ServiceItem } from '../data/studioData';
import type { SectionId } from './Navbar';

interface FooterProps {
  onNavigate: (section: SectionId) => void;
  onSelectService: (service: ServiceItem) => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
  onUnconfiguredSocial: (social: SocialLinkConfig) => void;
}

function SocialSvg({ id }: { id: SocialLinkConfig['id'] }) {
  switch (id) {
    case 'instagram':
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
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case 'linkedin':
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
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case 'youtube':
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
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
        </svg>
      );
    case 'x':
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
          <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
          <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
        </svg>
      );
    case 'facebook':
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
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
  }
}

const FOOTER_NAV: Array<{ id: SectionId; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Our Work' },
  { id: 'about', label: 'About Us' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({
  onNavigate,
  onSelectService,
  onOpenPrivacy,
  onOpenTerms,
  onUnconfiguredSocial,
}: FooterProps) {
  return (
    <footer className="border-t border-pure-white/15 py-16 px-6 sm:px-12 pb-28 sm:pb-24 bg-pure-black/70 backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-pure-white/15">
        <div className="space-y-3">
          <div className="inline-flex items-center justify-center w-[220px] h-[72px] rounded-xl overflow-hidden bg-[#1a1918] border border-pure-white/15 shadow-sm">
            <img
              src={siteConfig.logoUrl}
              alt={siteConfig.brandName}
              className="w-full h-full object-cover object-center scale-105"
            />
          </div>
          <p className="font-headline text-label-lg tracking-widest uppercase text-pure-white">
            {siteConfig.brandName}
          </p>
          <p className="font-body text-body-md text-on-surface-variant">{siteConfig.tagline}</p>
          <p className="font-mono text-label-sm text-primary">{siteConfig.locationLabel}</p>
        </div>

        <div>
          <p className="font-mono text-label-sm uppercase tracking-widest text-primary mb-4">
            Navigation
          </p>
          <ul className="space-y-2.5 font-body text-body-md text-on-surface-variant">
            {FOOTER_NAV.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  className="hover:text-pure-white transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-label-sm uppercase tracking-widest text-primary mb-4">
            Services
          </p>
          <ul className="space-y-2.5 font-body text-body-md text-on-surface-variant">
            {SERVICES_DATA.map((service) => (
              <li key={service.id}>
                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  className="hover:text-pure-white transition-colors text-left cursor-pointer"
                >
                  {service.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 md:text-right flex flex-col md:items-end">
          <p className="font-mono text-label-sm uppercase tracking-widest text-primary mb-1">
            Contact
          </p>
          <div className="space-y-1.5 font-body text-body-md text-on-surface-variant">
            <p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="hover:text-pure-white transition-colors break-all sm:break-normal"
              >
                {siteConfig.email}
              </a>
            </p>
            <p className="tabular-nums">
              <a href={siteConfig.phoneHref} className="hover:text-pure-white transition-colors">
                {siteConfig.phoneDisplay}
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row justify-between items-center gap-6 font-mono text-label-sm text-on-surface-variant">
        <div className="flex items-center gap-2.5">
          {siteConfig.socialLinks.map((social) =>
            social.url ? (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-10 h-10 rounded-full bg-pure-white/5 border border-pure-white/15 text-pure-white hover:border-primary hover:text-primary transition-colors flex items-center justify-center"
              >
                <SocialSvg id={social.id} />
              </a>
            ) : (
              <button
                key={social.id}
                type="button"
                aria-label={`${social.label} link info`}
                onClick={() => onUnconfiguredSocial(social)}
                className="w-10 h-10 rounded-full bg-pure-white/5 border border-pure-white/15 text-pure-white hover:border-primary hover:text-primary transition-colors flex items-center justify-center cursor-pointer"
              >
                <SocialSvg id={social.id} />
              </button>
            ),
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center sm:justify-end gap-4 sm:gap-6">
          <span>© 2026 {siteConfig.brandName}. All rights reserved.</span>
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="hover:text-pure-white transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={onOpenTerms}
            className="hover:text-pure-white transition-colors cursor-pointer"
          >
            Terms &amp; Conditions
          </button>
        </div>
      </div>
    </footer>
  );
}
