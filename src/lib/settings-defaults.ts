export interface EditableSettings {
  siteName: string;
  siteDescription: string;
  fontFamily: string;
  email: string;
  linkedin: string;
  twitter: string;
  instagram: string;
  navAbout: string;
  navResearch: string;
  navCv: string;
  navContact: string;
  researchFocusTitle: string;
  researchTitle: string;
  researchSubtitle: string;
  contactTitle: string;
  cvTitle: string;
  cvDownloadText: string;
}

export interface SiteSettingsData extends EditableSettings {
  photoUrl: string;
}

export const DEFAULT_PHOTO_URL = '/mohammed.jpeg';
// Paylaşım önizlemesi için küçültülmüş varsayılan foto (WhatsApp ~300KB üstünü göstermeyebilir)
export const DEFAULT_SHARE_IMAGE_URL = '/share-default.jpg';

export const DEFAULT_SETTINGS: EditableSettings = {
  siteName: 'MOHAMMED NIJIM',
  siteDescription:
    'Personal website of Mohammed Nijim, sociologist. Research on genocide, settler colonialism, political violence, and the political economy of Palestine-Israel.',
  fontFamily: 'cardo',
  email: 'mohammednijim@cmail.carleton.ca',
  linkedin: 'https://www.linkedin.com/in/mohammed-nijim-543b99bb/',
  twitter: 'https://x.com/MohammedNijim8',
  instagram: 'https://www.instagram.com/halabi_star/',
  navAbout: 'About',
  navResearch: 'Research',
  navCv: 'CV',
  navContact: 'Contact',
  researchFocusTitle: 'Research Focus',
  researchTitle: 'Research',
  researchSubtitle: 'My research areas and studies',
  contactTitle: 'Contact',
  cvTitle: 'CV',
  cvDownloadText: 'Download CV',
};

export const SETTINGS_KEYS = Object.keys(DEFAULT_SETTINGS) as (keyof EditableSettings)[];

// Siteye eklenmiş fontlar. css: body'ye --site-font olarak verilir (Google fontları layout.tsx'te tanımlı)
export const FONT_OPTIONS: { id: string; label: string; css: string }[] = [
  { id: 'cardo', label: 'Cardo (current)', css: "'Cardo', serif" },
  { id: 'playfair', label: 'Playfair Display', css: 'var(--font-playfair), serif' },
  { id: 'lora', label: 'Lora', css: 'var(--font-lora), serif' },
  { id: 'garamond', label: 'EB Garamond', css: 'var(--font-garamond), serif' },
  { id: 'merriweather', label: 'Merriweather', css: 'var(--font-merriweather), serif' },
  { id: 'baskerville', label: 'Libre Baskerville', css: 'var(--font-baskerville), serif' },
  { id: 'inter', label: 'Inter (sans-serif)', css: 'var(--font-inter), sans-serif' },
  { id: 'sourcesans', label: 'Source Sans 3 (sans-serif)', css: 'var(--font-sourcesans), sans-serif' },
];

export const getFontCss = (id: string) =>
  (FONT_OPTIONS.find((font) => font.id === id) || FONT_OPTIONS[0]).css;
