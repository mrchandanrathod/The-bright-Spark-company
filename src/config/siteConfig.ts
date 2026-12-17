export interface SocialLinkConfig {
  id: 'instagram' | 'linkedin' | 'youtube' | 'x' | 'facebook';
  label: string;
  url: string;
}

const env = import.meta.env ?? {};

function normalizeExternalUrl(raw?: string): string {
  const trimmed = (raw ?? '').trim();
  if (!trimmed) {
    return '';
  }
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export const siteConfig = {
  brandName: 'THE BRIGHT SPARK',
  tagline: 'Ideas Into Digital Impact.',
  locationLabel: 'Premium Digital Studio · India & Global',
  email: 'thebrightspark.official@gmail.com',
  phoneDisplay: '+91 73833 21457',
  phoneHref: 'tel:+917383321457',
  whatsappDigits: '917383321457',
  whatsappBaseUrl: 'https://wa.me/917383321457',
  heroImageUrl: '/src/assets/images/hero_studio_1797257947538.jpg',
  logoUrl: '/assets/aistudio/the_bright_spark_unified_the_bubble_logo_571a7bf3.jpeg',
  founderCertificateUrl: '/assets/founder-certificate.png',
  founderCertificateAlt: 'Founder Certificate — AI Tools & Claude Workshop (be10X)',
  socialLinks: [
    {
      id: 'instagram',
      label: 'Instagram',
      url: normalizeExternalUrl(env.VITE_SOCIAL_INSTAGRAM),
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: normalizeExternalUrl(env.VITE_SOCIAL_LINKEDIN),
    },
    {
      id: 'youtube',
      label: 'YouTube',
      url: normalizeExternalUrl(env.VITE_SOCIAL_YOUTUBE),
    },
    {
      id: 'x',
      label: 'X',
      url: normalizeExternalUrl(env.VITE_SOCIAL_X),
    },
    {
      id: 'facebook',
      label: 'Facebook',
      url: normalizeExternalUrl(env.VITE_SOCIAL_FACEBOOK),
    },
  ] as SocialLinkConfig[],
} as const;
