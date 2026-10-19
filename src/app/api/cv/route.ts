import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import CvFile from '@/models/CvFile';
import { isAdmin } from '@/lib/adminAuth';
import { getSettings } from '@/lib/settings';

export const dynamic = 'force-dynamic';

// Vercel function body limiti 4.5MB
const MAX_SIZE = 4 * 1024 * 1024;
const FALLBACK_PDF = '/Mohammed%20Nijim.pdf';

function toFileName(siteName: string) {
  const slug = siteName.trim().replace(/[^\p{L}\p{N}]+/gu, '_').replace(/^_|_$/g, '');
  return `${slug || 'CV'}_CV.pdf`.replace(/[^\x20-\x7E]/g, '_');
}

// GET - CV'yi PDF olarak sun. ?download=1 indirtir, ?meta=1 sadece bilgi döner
export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = request.nextUrl;

    if (searchParams.get('meta')) {
      const doc: any = await (CvFile as any).findOne().select('fileName size updatedAt').lean();
      return NextResponse.json(
        doc ? { uploaded: true, fileName: doc.fileName, size: doc.size, updatedAt: doc.updatedAt } : { uploaded: false }
      );
    }

    const doc: any = await (CvFile as any).findOne();
    if (!doc) {
      // Henüz yükleme yapılmadıysa eski statik dosyaya düş
      return NextResponse.redirect(new URL(FALLBACK_PDF, request.url), 307);
    }

    const { siteName } = await getSettings();
    const disposition = searchParams.get('download') ? 'attachment' : 'inline';

    return new NextResponse(new Uint8Array(doc.data), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Length': String(doc.data.length),
        'Content-Disposition': `${disposition}; filename="${toFileName(siteName)}"`,
        'Cache-Control': 'no-cache',
      },
    });
  } catch (error) {
    console.error('CV get error:', error);
    return NextResponse.redirect(new URL(FALLBACK_PDF, request.url), 307);
  }
}

// POST - Yeni CV yükle (sadece admin)
export async function POST(request: NextRequest) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }
    if (file.size > MAX_SIZE) {
      return NextResponse.json({ error: 'File is too large (max 4 MB)' }, { status: 413 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    if (buffer.subarray(0, 5).toString('latin1') !== '%PDF-') {
      return NextResponse.json({ error: 'Only PDF files are allowed' }, { status: 400 });
    }

    await connectDB();
    const doc: any = await (CvFile as any).findOneAndUpdate(
      {},
      { $set: { data: buffer, fileName: file.name, size: buffer.length } },
      { upsert: true, new: true }
    );

    return NextResponse.json({ uploaded: true, fileName: doc.fileName, size: doc.size, updatedAt: doc.updatedAt });
  } catch (error) {
    console.error('CV upload error:', error);
    return NextResponse.json({ error: 'Failed to upload CV' }, { status: 500 });
  }
}
