import connectDB from '@/lib/mongodb';
import SiteSettings from '@/models/SiteSettings';
import PhotoFile from '@/models/PhotoFile';
import {
  DEFAULT_PHOTO_URL,
  DEFAULT_SETTINGS,
  FONT_OPTIONS,
  SETTINGS_KEYS,
  SiteSettingsData,
} from '@/lib/settings-defaults';

// Bu alanlar boş bırakılabilir (boşsa sitede gizlenir), varsayılana dönmez
const OPTIONAL_KEYS = ['linkedin', 'twitter', 'instagram', 'email', 'researchSubtitle'];

// DB'deki boş olmayan değerler varsayılanların üzerine yazar
export async function getSettings(): Promise<SiteSettingsData> {
  const result: SiteSettingsData = { ...DEFAULT_SETTINGS, photoUrl: DEFAULT_PHOTO_URL };

  try {
    await connectDB();
    const [doc, photo]: any[] = await Promise.all([
      (SiteSettings as any).findOne().lean(),
      (PhotoFile as any).findOne().select('updatedAt').lean(),
    ]);

    if (doc) {
      for (const key of SETTINGS_KEYS) {
        if (typeof doc[key] !== 'string') continue;
        const value = doc[key].trim();
        if (value || OPTIONAL_KEYS.includes(key)) result[key] = value;
      }
    }
    if (!FONT_OPTIONS.some((font) => font.id === result.fontFamily)) {
      result.fontFamily = DEFAULT_SETTINGS.fontFamily;
    }
    // ?v= değeri yeni foto yüklenince tarayıcı/WhatsApp önbelleğini kırar
    if (photo) result.photoUrl = `/api/photo?v=${new Date(photo.updatedAt).getTime()}`;
  } catch (error) {
    console.error('Settings load error:', error);
  }

  return result;
}
