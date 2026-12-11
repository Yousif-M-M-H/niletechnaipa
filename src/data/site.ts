/**
 * Single source of truth for company facts and contact details.
 * Every value here comes from the client's mockups or the ARIPO IP-agent directory.
 * Open content questions are tracked outside this repository.
 */

import type { ImageMetadata } from 'astro';
import aripoLogo from '../assets/memberships/aripo.png';
import appimafLogo from '../assets/memberships/appimaf.png';
import aeppiLogo from '../assets/memberships/aeppi.png';

export const SITE_URL = 'https://niletechnaipa.com';

export const COMPANY = {
  name: 'Niletechna',
  founded: 1965,
  founder: 'Mr. Mustafa Mohamedain',
  secondGenerationSince: 1990,
  city: 'Khartoum',
  country: 'Sudan',
} as const;

export interface PhoneNumber {
  readonly display: string;
  readonly tel: string;
}

export const CONTACT = {
  // Confirmed by the client.
  email: 'info@niletechnaipa.com',
  // The only number, confirmed by the client as the main line (2026-12-10).
  phones: [{ display: '+249 912 302 763', tel: '+249912302763' }] as readonly PhoneNumber[],
  // Postal address as listed in the ARIPO IP-agent directory.
  address: ['P.O. Box 1292', 'Khartoum 11111', 'Sudan'] as readonly string[],
  // Company page, confirmed by the client.
  linkedin: 'https://www.linkedin.com/company/niletechna-ip-agents/',
} as const;

export interface NavItem {
  readonly href: string;
  readonly label: string;
}

/** Sections of the single-page site. */
export const NAV: readonly NavItem[] = [
  { href: '/#services', label: 'Services' },
  { href: '/#about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
];

export interface RequirementGroup {
  /** Omitted when a service has a single list. */
  readonly title?: string;
  readonly items: readonly string[];
  readonly remarks?: readonly string[];
}

export interface Service {
  readonly id: string;
  readonly name: string;
  /** One factual line describing the service. */
  readonly summary: string;
  /** Documents a client must supply. */
  readonly requirements: readonly RequirementGroup[];
}

const POA = 'Power of attorney (signed and sealed or stamped).';
const LEGALISED_TRANSLATION =
  'if not in Arabic or English, a true translation must be provided, duly legalised up to the Sudanese Consulate';

/*
 * Requirement lists are taken from the trademarks, patents and industrial designs
 * pages of Niletechna's own earlier website (niletechna.com, archived 2006).
 * Wording is lightly edited for consistency only; no requirements were added.
 */
export const SERVICES: readonly Service[] = [
  {
    id: 'trade-marks',
    name: 'Trade marks',
    summary:
      'Applications, renewals, assignments, changes of name or address, licensing and searches.',
    requirements: [
      {
        title: 'Application',
        items: [
          POA,
          '15 prints of the mark.',
          'Lists of goods in Arabic (if available) and English, with the classes pertaining to them. The international classification is adopted.',
          `Certified extract from the Commercial Register or certificate of registration of the applicant; ${LEGALISED_TRANSLATION}.`,
          'The meaning of the word mark, if any, or a description of it.',
        ],
        remarks: [
          'Applications are filed in Arabic, accompanied by an English text.',
          'The Registrar sometimes asks for a certified copy of the corresponding home registration.',
        ],
      },
      {
        title: 'Renewal',
        items: [POA, 'Registration number and class of goods.', 'Date of expiry of the registration.'],
      },
      {
        title: 'Assignment',
        items: [
          'Legal forms Nos. T.M. 11 and T.M. 12.',
          'Power of attorney (signed and sealed or stamped) on behalf of the assignor.',
          'Power of attorney (signed and sealed or stamped) on behalf of the assignee.',
          'The relevant certificate of registration, for endorsement.',
          'Certified extract from the Commercial Register or certificate of registration of the assignee, with a certified Arabic or English translation, duly legalised up to the Sudanese Consulate.',
          'Certified copy of the deed of assignment in English or Arabic, duly legalised up to the Sudanese Consulate.',
        ],
        remarks: [
          'The application and all of the above must be lodged with the Registrar within six months from the date of the instrument.',
        ],
      },
      {
        title: 'Change of name of registrant or merger',
        items: [
          POA,
          `Certified copy of the certificate of change of name or merger; ${LEGALISED_TRANSLATION}.`,
          'Certificate of registration of the trade mark, for endorsement.',
        ],
      },
      {
        title: 'Change of address',
        items: [
          POA,
          `Certified copy of the certificate of change of address; ${LEGALISED_TRANSLATION}.`,
          'Certificate of registration of the trade mark, for endorsement.',
        ],
      },
      {
        title: 'Licensing',
        items: [
          POA,
          '15 prints of the mark.',
          'Certified copy of the licence contract and legalised certificate of incorporation of the licensee, in Arabic and English.',
          'Lists of the goods involved.',
        ],
      },
      {
        title: 'Search',
        items: ['Four prints of the mark.', 'Kinds of goods and the classes pertaining to them.'],
      },
    ],
  },
  {
    id: 'patents',
    name: 'Patents',
    summary:
      'Patent applications filed directly in Sudan, and national filings based on an international (PCT) application.',
    requirements: [
      {
        title: 'Direct filing',
        items: [
          'Three copies of the complete specification, claims and abstract.',
          POA,
          `Certificate of incorporation of the applicant; ${LEGALISED_TRANSLATION}.`,
          'Title of the invention and abstract in Arabic.',
          'Certified copy of the priority document in Arabic or English, if any.',
        ],
      },
      {
        title: 'Based on a PCT application',
        items: [
          POA,
          'Three copies of the specification, claims and abstract.',
          'Copy of the International Preliminary Examination Report and copy of the International Search Report.',
          'Copy of the PCT publication.',
          'Abstract in Arabic.',
          'Three sets of formal drawings, if any.',
          'Any additional documents, if any.',
        ],
      },
    ],
  },
  {
    id: 'industrial-designs',
    name: 'Industrial designs',
    summary: 'Registration of the shape and appearance of a product.',
    requirements: [
      {
        items: [
          POA,
          'Specification, claims and abstract, in Arabic or English.',
          'Abstract in Arabic.',
          `Certificate of incorporation of the applicant; ${LEGALISED_TRANSLATION}.`,
          'Formal drawings, with the drawing scale.',
          'Coloured photographs of the design.',
        ],
      },
    ],
  },
];

export interface Membership {
  readonly short: string;
  readonly full: string;
  readonly statement: string;
  /** Official logo, taken from the organization's own website. */
  readonly logo: ImageMetadata;
}

/*
 * Logo sources: aripo.org (current site header), appimaf.org (official site,
 * via the Internet Archive because it is offline), aeppi.net (home page).
 */
export const MEMBERSHIPS: readonly Membership[] = [
  {
    short: 'ARIPO',
    full: 'African Regional Intellectual Property Organization',
    statement: 'The first Sudanese IP agent registered with ARIPO.',
    logo: aripoLogo,
  },
  {
    short: 'APPIMAF',
    full: 'Association for the Protection of Industrial Property in the Arab World',
    statement: 'A member of APPIMAF.',
    logo: appimafLogo,
  },
  {
    short: 'AEPPI',
    full: 'Association Égyptienne pour la Protection de la Propriété Industrielle',
    statement: 'An active attendee of AEPPI.',
    logo: aeppiLogo,
  },
];

// Figures from the homepage mockup, confirmed by the client.
export const FIGURES = [
  { value: '60+', label: 'years in practice' },
  { value: '3,000+', label: 'representations' },
  { value: '26,000+', label: 'actions performed' },
] as const;

export const COPY = {
  intro:
    'Niletechna is one of the leading intellectual property agents in Sudan. With a wide range of services and a tariff of charges that is beyond competition, we represent direct clients and business associates from all over the globe.',
  history1:
    'Niletechna was founded in Sudan in 1965 by Mr. Mustafa Mohamedain, and quickly proved its expertise as one of the pioneering IP offices in Sudan.',
  history2:
    'After more than five decades of experience, Niletechna is now a modern IP office. It has been led by the second generation of Mr. Mustafa Mohamedain’s family since 1990, keeping his legacy alive by managing the office with the professional expertise and efficiency established by its founder.',
} as const;

export const yearsInPractice = (now: Date = new Date()): number =>
  now.getFullYear() - COMPANY.founded;
