// Shared company and product facts, used by the header, footer, pages and metadata.
// Keep these factual: they appear verbatim on the public site.

export const company = {
  legalName: 'PixelEvolve AB',
  orgNumber: '559493-7418',
  url: 'https://pixel-evolve.com',
  location: 'Stockholm, Sweden',
  contactEmail: 'hello@pixel-evolve.com',
  privacyEmail: 'privacy@pixel-evolve.com',
  tagline: 'Building practical software and AI-powered products.',
  description:
    'PixelEvolve AB is an independent software company in Stockholm, working on modern software engineering, applied AI and useful digital products.',
};

export const permitNav = {
  name: 'PermitNav',
  url: 'https://permitnav.pixel-evolve.com/',
  privacyUrl: 'https://permitnav.pixel-evolve.com/privacy',
  status: 'Public Beta',
  headline: 'Swedish immigration answers, backed by sources.',
  description:
    'PermitNav is a free AI-powered tool for exploring Swedish work and residence permit rules. It helps you find relevant legislation, court rulings and Migrationsverket guidance, including the rules that applied on a date you choose.',
  usage: 'Free to use · Up to 30 questions per day',
  features: [
    'Answers grounded in Swedish legislation, court rulings and Migrationsverket guidance',
    'Citations you can open and check',
    'Date-aware research, including historical rules',
    'Ask in English or Swedish',
    'Says so when the sources do not support a definite answer',
  ],
  disclaimer:
    'PermitNav provides legal information, not legal advice or representation, and is not affiliated with Migrationsverket. Decisions on permits are made by the Swedish authorities.',
};

export const k4Converter = {
  name: 'IB to K4 Converter',
  url: 'https://k4.pixel-evolve.com/',
  privacyUrl: 'https://k4.pixel-evolve.com/privacy',
  headline: 'Interactive Brokers trades, turned into K4 numbers in SEK.',
  description:
    'Upload an Interactive Brokers activity statement and get the figures for the Swedish K4 form in SEK, calculated with Riksbank exchange rates and the average cost method (genomsnittsmetoden), with an Excel file documenting every step.',
  pricing: 'Free preview · 29 SEK per download, no subscription',
  features: [
    'Stocks and options traded on Interactive Brokers',
    'Riksbank exchange rates for each transaction date',
    'Flags positions it cannot calculate instead of guessing',
    'Uploaded statements are processed in memory, not stored',
  ],
  disclaimer:
    'The converter helps you prepare the K4 form. It does not file your taxes or give tax advice.',
};
