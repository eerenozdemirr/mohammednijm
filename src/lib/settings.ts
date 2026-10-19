import connectDB from '@/lib/mongodb';
import SiteSettings from '@/models/SiteSettings';
import { DEFAULT_SETTINGS, SETTINGS_KEYS, SiteSettingsData } from '@/lib/settings-defaults';

export { DEFAULT_SETTINGS, SETTINGS_KEYS } from '@/lib/settings-defaults';
export type { SiteSettingsData } from '@/lib/settings-defaults';

// DB'deki boş olmayan değerler varsayılanların üzerine yazar
export async function getSettings(): Promise<SiteSettingsData> {
  try {
    await connectDB();
    const doc: any = await (SiteSettings as any).findOne().lean();
    const result = { ...DEFAULT_SETTINGS };
    if (doc) {
      for (const key of SETTINGS_KEYS) {
        if (typeof doc[key] === 'string' && doc[key].trim()) result[key] = doc[key].trim();
      }
    }
    return result;
  } catch (error) {
    console.error('Settings load error:', error);
    return { ...DEFAULT_SETTINGS };
  }
}
