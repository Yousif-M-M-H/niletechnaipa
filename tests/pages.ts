export const PAGES = [{ path: '/', h1: 'Intellectual property agents in Sudan since 1965' }] as const;

/** Sections of the one-page site, in order, with their nav label and heading. */
export const SECTIONS = [
  { id: 'services', label: 'Services', heading: 'What we register and protect in Sudan' },
  { id: 'about', label: 'About', heading: 'A family practice since 1965' },
  { id: 'contact', label: 'Contact', heading: 'Talk to us about your trade mark, patent or design.' },
] as const;

/** Pages from the old multi-page site that must no longer exist. */
export const REMOVED_PATHS = ['/about/', '/services/', '/contact/'] as const;

export const BREAKPOINTS = [
  { name: 'mobile', width: 360, height: 780 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'laptop', width: 1024, height: 768 },
  { name: 'desktop', width: 1440, height: 900 },
] as const;
