export interface SiteSettingsData {
  siteName: string;
  email: string;
  linkedin: string;
  twitter: string;
  instagram: string;
}

export const DEFAULT_SETTINGS: SiteSettingsData = {
  siteName: 'MOHAMMED NIJIM',
  email: 'mohammednijim@cmail.carleton.ca',
  linkedin: 'https://www.linkedin.com/in/mohammed-nijim-543b99bb/',
  twitter: 'https://x.com/MohammedNijim8',
  instagram: 'https://www.instagram.com/halabi_star/',
};

export const SETTINGS_KEYS = Object.keys(DEFAULT_SETTINGS) as (keyof SiteSettingsData)[];
