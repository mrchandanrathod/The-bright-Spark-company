import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle, Loader2, ExternalLink } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { submitInquiryToFirestore } from '../utils/inquiryFirestore';
import {
  BUDGET_OPTIONS,
  INQUIRY_FIELD_LIMITS,
  SERVICE_OPTIONS,
  buildInquiryPayload,
  buildWhatsAppUrl,
  createInquiryFingerprint,
  isDuplicateWithinCooldown,
  validateInquiryForm,
  type InquiryField,
  type InquiryFormData,
  type InquiryValidationErrors,
  type SubmissionRecord,
} from '../utils/inquiryValidation';

interface ContactSectionProps {
  selectedService: string;
  selectedBudget: string;
  selectionVersion: number;
  nameInputRef: React.RefObject<HTMLInputElement | null>;
}

interface SubmitBanner {
  type: 'success' | 'error' | 'warning';
  title: string;
  detail: string;
  timestamp?: string;
}

export function ContactSection({
  selectedService,
  selectedBudget,
  selectionVersion,
  nameInputRef,
}: ContactSectionProps) {
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    phone: '',
    email: '',
    service: SERVICE_OPTIONS[0],
    budget: BUDGET_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [banner, setBanner] = useState<SubmitBanner | null>(null);
  const lastSubmissionRef = useRef<SubmissionRecord | null>(null);

  useEffect(() => {
    if (selectionVersion === 0) {
      return;
    }
    setFormData((prev) => ({
      ...prev,
      service: selectedService || prev.service,
      budget: selectedBudget || prev.budget,
    }));
  }, [selectedService, selectedBudget, selectionVersion]);

  const handleFieldChange = (field: InquiryField, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (banner) {
      setBanner(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) {
      return;
    }

    const validationErrors = validateInquiryForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setBanner({
        type: 'error',
        title: 'Please check the highlighted fields',
        detail: 'All fields are required before submitting your project inquiry.',
      });
      return;
    }

    const fingerprint = createInquiryFingerprint(formData);
    if (isDuplicateWithinCooldown(fingerprint, lastSubmissionRef.current)) {
      setBanner({
        type: 'warning',
        title: 'Duplicate submission prevented',
        detail:
          'You already submitted this exact inquiry moments ago. Please wait a minute or update your details.',
      });
      return;
    }

    setErrors({});
    setBanner(null);
    setIsSubmitting(true);

    try {
      const payload = buildInquiryPayload(formData);
      const result = await submitInquiryToFirestore(payload);

      if (result.ok) {
        lastSubmissionRef.current = {
          fingerprint,
          timestampMs: Date.now(),
        };
        setBanner({
          type: 'success',
          title: 'Project Inquiry Sent',
          detail: result.message,
          timestamp: result.submittedAt,
        });
        setFormData({
          name: '',
          phone: '',
          email: '',
          service: SERVICE_OPTIONS[0],
          budget: BUDGET_OPTIONS[0],
          message: '',
        });
      } else if (result.status === 'duplicate') {
        lastSubmissionRef.current = {
          fingerprint,
          timestampMs: Date.now(),
        };
        setBanner({
          type: 'warning',
          title: 'Already Received',
          detail: result.message,
        });
      } else {
        setBanner({
          type: 'error',
          title: 'Submission Failed',
          detail: result.message,
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const contextualWhatsAppUrl = buildWhatsAppUrl(siteConfig.whatsappBaseUrl, {
    service: formData.service,
    budget: formData.budget,
    note: formData.message.trim() || undefined,
  });

  return (
    <section id="contact" className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-6">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white">
            Contact
          </h2>
          <div className="space-y-4">
            <a
              href={contextualWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-xl bg-pure-white/5 backdrop-blur-xl border border-primary/40 flex items-center justify-between gap-4 hover:border-primary transition-colors"
            >
              <div>
                <p className="font-mono text-label-sm text-primary">WHATSAPP</p>
                <p className="font-headline text-headline-sm text-pure-white tabular-nums">
                  {siteConfig.phoneDisplay}
                </p>
              </div>
              <span className="material-symbols-outlined text-primary shrink-0" aria-hidden="true">
                chat
              </span>
            </a>

            <a
              href={siteConfig.phoneHref}
              className="p-5 rounded-xl bg-pure-white/5 backdrop-blur-xl border border-pure-white/15 flex items-center justify-between gap-4 hover:border-primary transition-colors"
            >
              <div>
                <p className="font-mono text-label-sm text-primary">CALL STUDIO</p>
                <p className="font-headline text-headline-sm text-pure-white tabular-nums">
                  {siteConfig.phoneDisplay}
                </p>
              </div>
              <span className="material-symbols-outlined text-primary shrink-0" aria-hidden="true">
                call
              </span>
            </a>

            <a
              href={`mailto:${siteConfig.email}`}
              className="p-5 rounded-xl bg-pure-white/5 backdrop-blur-xl border border-pure-white/15 flex items-center justify-between gap-4 hover:border-primary transition-colors"
            >
              <div className="min-w-0">
                <p className="font-mono text-label-sm text-primary">EMAIL</p>
                <p className="font-body text-body-md text-pure-white break-all sm:break-normal">
                  {siteConfig.email}
                </p>
              </div>
              <span className="material-symbols-outlined text-primary shrink-0" aria-hidden="true">
                mail
              </span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 rounded-xl bg-pure-white/5 backdrop-blur-2xl border border-pure-white/15 shadow-2xl">
          <h3 className="font-headline text-headline-sm text-pure-white mb-6">
            Project Inquiry Form
          </h3>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="home-name" className="block font-mono text-label-sm text-primary mb-2">
                  NAME
                </label>
                <input
                  ref={nameInputRef}
                  id="home-name"
                  name="name"
                  type="text"
                  required
                  maxLength={INQUIRY_FIELD_LIMITS.name}
                  autoComplete="name"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'home-name-error' : undefined}
                  className={`w-full rounded-lg bg-surface-container-low/80 border text-pure-white px-4 py-3 text-body-md focus:border-primary focus:outline-none focus:ring-0 transition-colors ${
                    errors.name ? 'border-rose-400/80' : 'border-pure-white/15'
                  }`}
                />
                {errors.name && (
                  <p id="home-name-error" role="alert" className="mt-1.5 text-xs text-rose-300">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="home-phone" className="block font-mono text-label-sm text-primary mb-2">
                  PHONE
                </label>
                <input
                  id="home-phone"
                  name="phone"
                  type="tel"
                  required
                  maxLength={INQUIRY_FIELD_LIMITS.phone}
                  autoComplete="tel"
                  placeholder="+91 00000 00000"
                  value={formData.phone}
                  onChange={(e) => handleFieldChange('phone', e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'home-phone-error' : undefined}
                  className={`w-full rounded-lg bg-surface-container-low/80 border text-pure-white px-4 py-3 text-body-md focus:border-primary focus:outline-none focus:ring-0 transition-colors ${
                    errors.phone ? 'border-rose-400/80' : 'border-pure-white/15'
                  }`}
                />
                {errors.phone && (
                  <p id="home-phone-error" role="alert" className="mt-1.5 text-xs text-rose-300">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="home-email" className="block font-mono text-label-sm text-primary mb-2">
                  EMAIL
                </label>
                <input
                  id="home-email"
                  name="email"
                  type="email"
                  required
                  maxLength={INQUIRY_FIELD_LIMITS.email}
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={formData.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'home-email-error' : undefined}
                  className={`w-full rounded-lg bg-surface-container-low/80 border text-pure-white px-4 py-3 text-body-md focus:border-primary focus:outline-none focus:ring-0 transition-colors ${
                    errors.email ? 'border-rose-400/80' : 'border-pure-white/15'
                  }`}
                />
                {errors.email && (
                  <p id="home-email-error" role="alert" className="mt-1.5 text-xs text-rose-300">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="home-service"
                  className="block font-mono text-label-sm text-primary mb-2"
                >
                  SERVICE
                </label>
                <select
                  id="home-service"
                  name="service"
                  required
                  value={formData.service}
                  onChange={(e) => handleFieldChange('service', e.target.value)}
                  aria-invalid={Boolean(errors.service)}
                  className="w-full rounded-lg bg-surface-container-low/80 border border-pure-white/15 text-pure-white px-4 py-3 text-body-md focus:border-primary focus:outline-none focus:ring-0"
                >
                  {SERVICE_OPTIONS.map((service) => (
                    <option key={service} value={service} className="bg-surface-container-low">
                      {service}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="home-budget" className="block font-mono text-label-sm text-primary mb-2">
                BUDGET (INR)
              </label>
              <select
                id="home-budget"
                name="budget"
                required
                value={formData.budget}
                onChange={(e) => handleFieldChange('budget', e.target.value)}
                aria-invalid={Boolean(errors.budget)}
                className="w-full rounded-lg bg-surface-container-low/80 border border-pure-white/15 text-pure-white px-4 py-3 text-body-md focus:border-primary focus:outline-none focus:ring-0"
              >
                {BUDGET_OPTIONS.map((budget) => (
                  <option key={budget} value={budget} className="bg-surface-container-low">
                    {budget}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="home-message" className="block font-mono text-label-sm text-primary mb-2">
                MESSAGE
              </label>
              <textarea
                id="home-message"
                name="message"
                rows={4}
                required
                maxLength={INQUIRY_FIELD_LIMITS.message}
                placeholder="Tell us about your business goals and timeline..."
                value={formData.message}
                onChange={(e) => handleFieldChange('message', e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'home-message-error' : undefined}
                className={`w-full rounded-lg bg-surface-container-low/80 border text-pure-white px-4 py-3 text-body-md focus:border-primary focus:outline-none focus:ring-0 transition-colors ${
                  errors.message ? 'border-rose-400/80' : 'border-pure-white/15'
                }`}
              />
              {errors.message && (
                <p id="home-message-error" role="alert" className="mt-1.5 text-xs text-rose-300">
                  {errors.message}
                </p>
              )}
            </div>

            {banner && (
              <div
                role="status"
                aria-live="polite"
                className={`p-4 rounded-lg border flex items-start gap-3 ${
                  banner.type === 'success'
                    ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-100'
                    : banner.type === 'warning'
                      ? 'bg-amber-500/15 border-amber-400/40 text-amber-100'
                      : 'bg-rose-500/15 border-rose-400/40 text-rose-100'
                }`}
              >
                {banner.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1.5 text-sm">
                  <p className="font-semibold">{banner.title}</p>
                  <p className="opacity-90 leading-relaxed">{banner.detail}</p>
                  {banner.timestamp && (
                    <p className="font-mono text-xs opacity-80">
                      Recorded at: {banner.timestamp}
                    </p>
                  )}
                  {banner.type === 'error' && (
                    <div className="pt-1">
                      <a
                        href={contextualWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-primary underline underline-offset-4 hover:text-pure-white"
                      >
                        Send via WhatsApp Instead <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-full bg-primary text-on-primary font-semibold text-label-lg hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed transition-opacity flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending Project Inquiry...</span>
                </>
              ) : (
                <span>Send Project Inquiry</span>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
