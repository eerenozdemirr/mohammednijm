import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import SiteSettings from '@/models/SiteSettings';
import { isAdmin } from '@/lib/adminAuth';
import { getSettings, SETTINGS_KEYS } from '@/lib/settings';

export const dynamic = 'force-dynamic';

// GET - Site ayarlarını getir (herkese açık)
export async function GET() {
  return NextResponse.json(await getSettings());
}

function isHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

// PUT - Site ayarlarını güncelle (sadece admin)
export async function PUT(request: NextRequest) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const update: Record<string, string> = {};

    for (const key of SETTINGS_KEYS) {
      if (typeof body[key] !== 'string') continue;
      const value = body[key].trim();
      if (value.length > 300) {
        return NextResponse.json({ error: `${key} is too long` }, { status: 400 });
      }
      if (key === 'siteName' && !value) {
        return NextResponse.json({ error: 'Name cannot be empty' }, { status: 400 });
      }
      if (['linkedin', 'twitter', 'instagram'].includes(key) && value && !isHttpUrl(value)) {
        return NextResponse.json({ error: `${key} must be a valid http(s) link` }, { status: 400 });
      }
      if (key === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        return NextResponse.json({ error: 'Email is not valid' }, { status: 400 });
      }
      update[key] = value;
    }

    await connectDB();
    await (SiteSettings as any).findOneAndUpdate({}, { $set: update }, { upsert: true });

    return NextResponse.json(await getSettings());
  } catch (error) {
    console.error('Settings update error:', error);
    return NextResponse.json({ error: 'Failed to update settings' }, { status: 500 });
  }
}
