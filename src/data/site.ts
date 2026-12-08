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

export interface Product {
  id: string;
  name: string;
  url: string;
  privacyUrl: string;
  privacyLabel: string;
  status: string;
  headline: string;
  description: string;
  usage: string;
  ctaText: string;
  features: string[];
  disclaimer: string;
}

export const permitNav: Product = {
  id: 'permitnav',
  name: 'PermitNav',
  url: 'https://permitnav.pixel-evolve.com/',
  privacyUrl: 'https://permitnav.pixel-evolve.com/privacy',
  privacyLabel: 'PermitNav privacy notice',
  status: 'Public Beta',
  headline: 'Swedish immigration answers, backed by sources.',
  description:
    'PermitNav is a free AI-powered tool for exploring Swedish work and residence permit rules. It helps you find relevant legislation, court rulings and Migrationsverket guidance, including the rules that applied on a date you choose.',
  usage: 'Free to use · Up to 30 questions per day',
  ctaText: 'Explore PermitNav',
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

export const k4Converter: Product = {
  id: 'k4-converter',
  name: 'IB to K4 Converter',
  url: 'https://k4.pixel-evolve.com/',
  privacyUrl: 'https://k4.pixel-evolve.com/privacy',
  privacyLabel: "converter's privacy notice",
  status: 'Available',
  headline: 'Interactive Brokers trades, turned into K4 numbers in SEK.',
  description:
    'Upload your Interactive Brokers activity statement and get the figures for the Swedish K4 form in SEK, calculated with Riksbank exchange rates and the average cost method (genomsnittsmetoden), with an Excel file that documents every step.',
  usage: 'Free preview · 29 SEK per download, no subscription',
  ctaText: 'Open the converter',
  features: [
    'K4 totals in SEK from an Interactive Brokers activity statement (CSV)',
    'Riksbank exchange rate for each transaction date',
    'Stocks and options, using the average cost method',
    'Flags positions it cannot calculate instead of guessing',
    'Statements processed in memory and never stored',
    'In English or Swedish',
  ],
  disclaimer:
    'The converter helps you prepare the K4 form. It does not file your taxes or give tax advice, and is not affiliated with Skatteverket.',
};

export const products: Product[] = [permitNav, k4Converter];
