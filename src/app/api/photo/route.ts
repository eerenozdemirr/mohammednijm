import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import PhotoFile from '@/models/PhotoFile';
import { isAdmin } from '@/lib/adminAuth';
import { DEFAULT_PHOTO_URL } from '@/lib/settings-defaults';

export const dynamic = 'force-dynamic';

// Vercel function body limiti 4.5MB
const MAX_SIZE = 4 * 1024 * 1024;

// Dosya içeriğine bakarak tür tespiti (SVG bilerek yok)
function detectType(buf: Buffer) {
  if (buf.length > 12) {
    if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
    if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'image/png';
    if (buf.subarray(0, 4).toString('latin1') === 'RIFF' && buf.subarray(8, 12).toString('latin1') === 'WEBP') return 'image/webp';
  }
  return null;
}

// GET - Yüklenen fotoğrafı sun, yoksa varsayılana yönlendir
export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const doc: any = await (PhotoFile as any).findOne();
    if (!doc) return NextResponse.redirect(new URL(DEFAULT_PHOTO_URL, request.url), 307);

    return new NextResponse(new Uint8Array(doc.data), {
      headers: {
        'Content-Type': doc.contentType,
        'Content-Length': String(doc.data.length),
        'Cache-Control': 'public, max-age=300',
      },
    });
  } catch (error) {
    console.error('Photo get error:', error);
    return NextResponse.redirect(new URL(DEFAULT_PHOTO_URL, request.url), 307);
  }
}

// POST - Yeni fotoğraf yükle (sadece admin)
export async function POST(request: NextRequest) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const file = (await request.formData()).get('file');
    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }
    if (file.size > MAX_SIZE) {
      return NextResponse.json({ error: 'File is too large (max 4 MB)' }, { status: 413 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const contentType = detectType(buffer);
    if (!contentType) {
      return NextResponse.json({ error: 'Only JPG, PNG or WebP images are allowed' }, { status: 400 });
    }

    await connectDB();
    await (PhotoFile as any).findOneAndUpdate(
      {},
      { $set: { data: buffer, contentType, size: buffer.length } },
      { upsert: true }
    );

    return NextResponse.json({ uploaded: true });
  } catch (error) {
    console.error('Photo upload error:', error);
    return NextResponse.json({ error: 'Failed to upload photo' }, { status: 500 });
  }
}

// DELETE - Yüklenen fotoğrafı sil, varsayılana dön (sadece admin)
export async function DELETE(request: NextRequest) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    await connectDB();
    await (PhotoFile as any).deleteMany({});
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Photo delete error:', error);
    return NextResponse.json({ error: 'Failed to remove photo' }, { status: 500 });
  }
}
