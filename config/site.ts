/**
 * Single source of truth for every private or deployment-specific value.
 *
 * Values wrapped in {{ }} are placeholders. A production build (`npm run build`)
 * fails while any placeholder remains; see `scripts/check-placeholders.ts`.
 * Use `npm run build:preview` to build a staging copy with placeholders.
 */
export const site = {
  url: 'https://martinavila.eu',
  legalName: 'Charly Martin-Avila',
  tradingName: 'Martin Avila Technologies',
  status: 'Sole trader',
  city: 'Dublin',
  country: 'Ireland',
  countryCode: 'IE',
  businessAddress: 'Ardcairn House, 18 Grangegorman Lower\nDublin 7, D07 KH34',
  vatNumber: 'IE0565922VB',
  hosting: {
    // LetsHost (letshost.ie), operated by this legal entity; registered office.
    name: 'Team Blue Internet Services IE Limited (LetsHost)',
    address: 'Deltona House, Six Cross Roads Business Park\nWaterford, X91 TX8Y, Ireland',
  },
  linkedin: 'https://linkedin.com/in/napoknot21',
  github: 'https://github.com/napoknot21',
  // The form's receiving address lives in the Formspree dashboard.
  formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID ?? '',

  // Values still to be provided. Empty means the related block is not rendered,
  // so the production build stays clean while they are missing.
  // TODO(Charly): public contact address, shown as a mailto: link on /contact and in the footer.
  email: '',
  // TODO(Charly): booking page (Cal.com, Calendly…) for the free 30-minute discovery call.
  // Shown next to "Start a project" in the hero and on /contact.
  bookingUrl: '',
  // TODO(Charly): only logos you have written permission to show, files in public/logos/,
  // e.g. { name: 'Heroics Capital', src: '/logos/heroics-capital.svg' }.
  clientLogos: [] as { name: string; src: string }[],
} as const;

export type Site = typeof site;
