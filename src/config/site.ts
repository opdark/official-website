/**
 * Site-wide settings and the facts only Opdark can supply.
 *
 * Anything set to `null` is a gap from the content doc's "Still open" list.
 * While it is null, the site hides it instead of showing a placeholder.
 * Fill a value in here and it appears in both languages.
 */
export const site = {
  domain: 'opdark.com',

  /** Shown on the Contact page and in the footer. */
  email: 'info@opdark.com',
  /** e.g. 'No. 12 Liberation Road' — street only; town and region are below. */
  streetAddress: null as string | null,
  town: 'Takoradi',
  region: 'Western Region',
  country: 'Ghana',
  /** International form, e.g. '+233241234567'. */
  phone: null as string | null,
  /** International form, digits only after +, e.g. '+233241234567'. */
  whatsapp: null as string | null,
  /** "We will reply within N working days" — still to be confirmed. */
  replyWorkingDays: 2,

  /** Registered company name for the copyright line, e.g. 'Opdark Digital World Ltd'. */
  legalName: null as string | null,

  social: {
    linkedin: null as string | null,
    facebook: null as string | null,
    x: null as string | null,
    instagram: null as string | null,
    youtube: null as string | null,
  },

  /**
   * Where forms post. Leave null to open the visitor's email app with the
   * message written out (works on a static host with no backend).
   * Set to a form service URL (Formspree, Web3Forms, Basin…) that accepts
   * JSON POSTs to send directly.
   */
  formEndpoint: null as string | null,

  /** Set true once a lawyer has reviewed the Privacy policy and Terms of use. */
  legalReviewed: false,

  /** Opdark Farms */
  farms: {
    /** Marketplace app name, e.g. 'Opdark Market'. */
    appName: null as string | null,
    /** Store links once live. */
    appLinks: { android: null as string | null, ios: null as string | null, web: null as string | null },
    /** Show the "We process" line only once processing is live or dated. */
    processingLive: false,
  },

  /** Digital World platforms: 'live' or 'soon'. */
  platformStatus: {
    agriErp: 'soon',
    pos: 'soon',
    rentals: 'soon',
    savings: 'soon',
  } as Record<'agriErp' | 'pos' | 'rentals' | 'savings', 'live' | 'soon'>,
};

export type Site = typeof site;
