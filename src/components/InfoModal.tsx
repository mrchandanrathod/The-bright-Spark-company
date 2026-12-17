import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { siteConfig, type SocialLinkConfig } from '../config/siteConfig';
import {
  PRICING_CATEGORIES,
  type PortfolioPlaceholderItem,
  type PricingCategory,
  type ServiceItem,
} from '../data/studioData';
import type { BudgetOption, ServiceOption } from '../utils/inquiryValidation';

export type ActiveModalState =
  | { kind: 'service'; service: ServiceItem }
  | { kind: 'project'; project: PortfolioPlaceholderItem }
  | { kind: 'pricing'; initialCategoryId?: string }
  | { kind: 'story' }
  | { kind: 'certificate' }
  | { kind: 'privacy' }
  | { kind: 'terms' }
  | { kind: 'social'; social: SocialLinkConfig }
  | null;

interface InfoModalProps {
  modal: ActiveModalState;
  onClose: () => void;
  onChooseServiceAndBudget: (service: ServiceOption, budget?: BudgetOption) => void;
}

export function InfoModal({ modal, onClose, onChooseServiceAndBudget }: InfoModalProps) {
  const [activePricingId, setActivePricingId] = useState<string>(PRICING_CATEGORIES[0].id);

  useEffect(() => {
    if (modal?.kind === 'pricing') {
      setActivePricingId(modal.initialCategoryId ?? PRICING_CATEGORIES[0].id);
    }
  }, [modal]);

  useEffect(() => {
    if (!modal) {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [modal, onClose]);

  if (!modal) {
    return null;
  }

  const activePricingCategory: PricingCategory =
    PRICING_CATEGORIES.find((cat) => cat.id === activePricingId) ?? PRICING_CATEGORIES[0];

  const handleAction = (service: ServiceOption, budget?: BudgetOption) => {
    onClose();
    onChooseServiceAndBudget(service, budget);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-pure-black/75 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-xl bg-surface-container-low/95 backdrop-blur-2xl border border-pure-white/20 shadow-2xl p-6 sm:p-8 text-on-surface"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-10 h-10 rounded-full bg-pure-white/10 border border-pure-white/15 text-pure-white hover:border-primary hover:text-primary transition-colors flex items-center justify-center cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {modal.kind === 'service' && (
          <div className="space-y-6 pr-8">
            <div className="space-y-2">
              <p className="font-mono text-label-sm uppercase tracking-widest text-primary">
                Service Overview
              </p>
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white">
                {modal.service.title}
              </h3>
              <p className="font-body text-body-lg text-on-surface-variant">
                {modal.service.summary}
              </p>
            </div>

            <div className="p-5 rounded-lg bg-pure-white/5 border border-pure-white/15 space-y-3">
              <p className="font-mono text-label-sm uppercase tracking-widest text-primary">
                What Is Included · {modal.service.startingPrice}
              </p>
              <ul className="space-y-2.5">
                {modal.service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 font-body text-body-md text-pure-white/90">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  handleAction(modal.service.title, modal.service.recommendedBudget)
                }
                className="px-7 py-3 rounded-full bg-primary text-on-primary font-semibold text-label-lg hover:opacity-90 transition-opacity cursor-pointer"
              >
                Start {modal.service.title} Inquiry
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 rounded-full border border-pure-white/25 text-pure-white text-label-lg hover:border-primary transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {modal.kind === 'project' && (
          <div className="space-y-6 pr-8">
            <div className="space-y-2">
              <p className="font-mono text-label-sm uppercase tracking-widest text-primary">
                {modal.project.category} · {modal.project.slotLabel}
              </p>
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white">
                {modal.project.title}
              </h3>
            </div>

            <div className="p-6 rounded-lg bg-surface/70 border border-dashed border-pure-white/25 space-y-3">
              <p className="font-mono text-label-sm text-primary uppercase tracking-wider">
                Placeholder Showcase Status
              </p>
              <p className="font-body text-body-md text-on-surface-variant">
                {modal.project.placeholderNotice}
              </p>
              <p className="font-body text-body-md text-pure-white/90">
                {modal.project.scopeSummary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  handleAction(modal.project.category, modal.project.recommendedBudget)
                }
                className="px-7 py-3 rounded-full bg-primary text-on-primary font-semibold text-label-lg hover:opacity-90 transition-opacity cursor-pointer"
              >
                Request a Similar {modal.project.category} Project
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 rounded-full border border-pure-white/25 text-pure-white text-label-lg hover:border-primary transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {modal.kind === 'pricing' && (
          <div className="space-y-6">
            <div className="pr-10 space-y-2">
              <p className="font-mono text-label-sm uppercase tracking-widest text-primary">
                Transparent INR Packages
              </p>
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white">
                Pricing &amp; Packages
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Select a service category and tier to pre-fill your Project Inquiry Form.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {PRICING_CATEGORIES.map((category) => {
                const isSelected = category.id === activePricingCategory.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActivePricingId(category.id)}
                    className={`px-4 py-2 rounded-full text-label-lg font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-primary text-on-primary'
                        : 'bg-pure-white/5 border border-pure-white/15 text-on-surface-variant hover:text-pure-white hover:border-primary/40'
                    }`}
                  >
                    {category.service}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 tabular-nums">
              {activePricingCategory.tiers.map((tier) => (
                <div
                  key={tier.name}
                  className={`p-6 rounded-xl border flex flex-col justify-between gap-5 ${
                    tier.recommended
                      ? 'bg-pure-white/10 border-primary/50'
                      : 'bg-pure-white/5 border-pure-white/15'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-label-sm uppercase tracking-widest text-primary">
                        {tier.name}
                      </span>
                      {tier.recommended && (
                        <span className="font-mono text-[11px] uppercase px-2.5 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/40">
                          Recommended
                        </span>
                      )}
                    </div>
                    <p className="font-headline text-headline-sm text-pure-white">{tier.price}</p>
                    <p className="font-body text-body-md text-on-surface-variant">{tier.idealFor}</p>
                    <ul className="space-y-2 pt-1">
                      {tier.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm text-pure-white/90"
                        >
                          <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAction(activePricingCategory.service, tier.budgetOption)}
                    className={`w-full py-2.5 rounded-full font-semibold text-label-lg transition-all cursor-pointer ${
                      tier.recommended
                        ? 'bg-primary text-on-primary hover:opacity-90'
                        : 'border border-pure-white/25 text-pure-white hover:border-primary'
                    }`}
                  >
                    Choose {tier.name}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {modal.kind === 'story' && (
          <div className="space-y-5 pr-8">
            <p className="font-mono text-label-sm uppercase tracking-widest text-primary">
              About {siteConfig.brandName}
            </p>
            <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white">
              {siteConfig.tagline}
            </h3>
            <div className="space-y-4 font-body text-body-md text-on-surface-variant leading-relaxed">
              <p>
                {siteConfig.brandName} is an India &amp; international digital studio dedicated to
                helping startups, local enterprises, and established businesses launch clear,
                conversion-ready digital products.
              </p>
              <p>
                Every engagement focuses on four core disciplines: Website Development, Website
                Redesign, CRM Development, and Ad Video Creation—engineered with responsive craft,
                clean typography, and reliable client workflows.
              </p>
              <p>
                Have a project timeline or custom requirement in mind? Reach us directly on WhatsApp
                at{' '}
                <a href={siteConfig.whatsappBaseUrl} target="_blank" rel="noopener noreferrer" className="text-primary underline">
                  {siteConfig.phoneDisplay}
                </a>{' '}
                or via{' '}
                <a href={`mailto:${siteConfig.email}`} className="text-primary underline">
                  {siteConfig.email}
                </a>
                .
              </p>
            </div>
          </div>
        )}

        {modal.kind === 'certificate' && (
          <div className="space-y-4 pr-8">
            <p className="font-mono text-label-sm uppercase tracking-widest text-primary">
              Verified Document
            </p>
            <h3 className="font-headline text-headline-sm text-pure-white">
              Founder Certificate
            </h3>
            <div className="rounded-lg overflow-hidden border border-pure-white/20 bg-pure-white">
              <img
                src={siteConfig.founderCertificateUrl}
                alt={siteConfig.founderCertificateAlt}
                className="w-full h-auto block object-contain"
              />
            </div>
          </div>
        )}

        {modal.kind === 'privacy' && (
          <div className="space-y-4 pr-8">
            <p className="font-mono text-label-sm uppercase tracking-widest text-primary">
              Legal &amp; Data Handling
            </p>
            <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white">
              Privacy Policy
            </h3>
            <div className="space-y-3 font-body text-body-md text-on-surface-variant leading-relaxed">
              <p>
                {siteConfig.brandName} collects only the information you voluntarily submit through
                our Project Inquiry Form: your name, phone number, email address, required service,
                estimated budget, and project details.
              </p>
              <p>
                Submitted inquiries are recorded solely to evaluate your project request, prepare a
                tailored quotation, and communicate with you via email or WhatsApp. We never sell or
                rent client contact data to third parties.
              </p>
              <p>
                To request updates or deletion of an inquiry you submitted, contact{' '}
                <a href={`mailto:${siteConfig.email}`} className="text-primary underline">
                  {siteConfig.email}
                </a>
                .
              </p>
            </div>
          </div>
        )}

        {modal.kind === 'terms' && (
          <div className="space-y-4 pr-8">
            <p className="font-mono text-label-sm uppercase tracking-widest text-primary">
              Studio Engagement
            </p>
            <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white">
              Terms &amp; Conditions
            </h3>
            <div className="space-y-3 font-body text-body-md text-on-surface-variant leading-relaxed">
              <p>
                Listed INR package prices serve as transparent starting baselines. Final project
                timelines, deliverables, and milestone schedules are confirmed in a written proposal
                after discussing your exact scope.
              </p>
              <p>
                All brand trademarks, copy, and visual assets supplied by clients remain the
                property of their respective owners. Custom code and deliverables transfer according
                to the agreed project contract upon completion.
              </p>
              <p>
                Questions regarding project terms can be directed to{' '}
                <a href={`mailto:${siteConfig.email}`} className="text-primary underline">
                  {siteConfig.email}
                </a>{' '}
                or{' '}
                <a href={siteConfig.phoneHref} className="text-primary underline">
                  {siteConfig.phoneDisplay}
                </a>
                .
              </p>
            </div>
          </div>
        )}

        {modal.kind === 'social' && (
          <div className="space-y-4 pr-8">
            <p className="font-mono text-label-sm uppercase tracking-widest text-primary">
              Social Channel
            </p>
            <h3 className="font-headline text-headline-sm text-pure-white">
              {modal.social.label} Link Not Yet Connected
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Our {modal.social.label} profile URL is not yet configured in this deployment. Reach
              our studio directly via WhatsApp, email, or the Project Inquiry Form.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={siteConfig.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-semibold text-label-lg hover:opacity-90 transition-opacity"
              >
                Message on WhatsApp
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="px-6 py-2.5 rounded-full border border-pure-white/25 text-pure-white font-semibold text-label-lg hover:border-primary transition-colors"
              >
                Send Email
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
