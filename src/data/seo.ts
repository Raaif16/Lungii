// src/data/seo.ts
export const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  'name': 'Lungi',
  'description': 'Heritage-inspired traditional Indian lungis reimagined for modern wear.',
  'url': 'https://lungi.com',
  'logo': 'https://lungi.com/logo.jpg',
  'email': 'hello@lungi.co',
  'contactPoint': {
    '@type': 'ContactPoint',
    'contactType': 'Customer Service',
    'email': 'hello@lungi.co',
  },
  'sameAs': [
    'https://twitter.com/lungi',
    'https://instagram.com/lungi',
    'https://linkedin.com/company/lungi',
  ],
};

export const OG_IMAGE_URL = import.meta.env.VITE_OG_IMAGE_URL || 'https://lungi.com/og-image.jpg';
