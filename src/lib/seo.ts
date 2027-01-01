import { brands } from '@/data/brands';
import { SITE_URL, company, legal } from '@/data/site';

export const SEO = {
  title: 'MONVEX – Werbeagentur Bremen für Websites, Social Media & Google Ads',
  description: 'MONVEX ist deine Werbeagentur in Bremen: Logos, Websites, Social Media, Google Ads, SEO, Flyer und Fahrzeugbeschriftung. Kontaktiere uns.',
  keywords: [
    'Werbeagentur',
    'Werbeagentur Bremen',
    'Webdesign',
    'Social Media',
    'Google Ads',
    'SEO',
    'Branding',
    'Logo Design',
    'Flyer',
    'Fahrzeugbeschriftung',
    'MONVEX',
    'Bremen',
  ],
};

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: company.name,
        legalName: company.legalName,
        url: SITE_URL,
        logo: `${SITE_URL}/brand/monvex-mark.svg`,
        slogan: company.tagline,
        foundingDate: company.founded,
        ...(legal.email ? { email: legal.email } : {}),
        ...(legal.phone ? { telephone: `+49${legal.phone.replace(/\s/g, '').replace(/^0/, '')}` } : {}),
        description: SEO.description,
        address: {
          '@type': 'PostalAddress',
          streetAddress: company.address.street,
          postalCode: company.address.zip,
          addressLocality: company.address.city,
          addressCountry: 'DE',
        },
        knowsAbout: SEO.keywords,
        brand: brands.map((b) => ({ '@type': 'Brand', name: b.name, description: b.description })),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: company.name,
        inLanguage: 'de-DE',
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
    ],
  };
}
