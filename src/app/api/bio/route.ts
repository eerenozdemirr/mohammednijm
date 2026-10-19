import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Bio from '@/models/Bio';
import { isAdmin } from '@/lib/adminAuth';

// GET - Bio verilerini getir
export async function GET() {
  try {
    await connectDB();
    
    let bio: any = await (Bio as any).findOne();
    
    // Eğer bio yoksa, boş bir obje döndür
    if (!bio) {
      return NextResponse.json({
        content: '',
        researchFocus: '',
        updatedAt: new Date()
      });
    }
    
    return NextResponse.json(bio);
  } catch (error) {
    console.error('Bio get error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch bio' },
      { status: 500 }
    );
  }
}

// PUT - Bio verilerini güncelle
export async function PUT(request: NextRequest) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { content, researchFocus } = await request.json();
    
    if (!content && !researchFocus) {
      return NextResponse.json(
        { error: 'Content or researchFocus is required' },
        { status: 400 }
      );
    }
    
    await connectDB();
    
    let bio: any = await (Bio as any).findOne();
    
    if (!bio) {
      bio = await (Bio as any).create({ content, researchFocus });
    } else {
      if (content) bio.content = content;
      if (researchFocus) bio.researchFocus = researchFocus;
      bio.updatedAt = new Date();
      await bio.save();
    }
    
    return NextResponse.json(bio);
  } catch (error) {
    console.error('Bio update error:', error);
    return NextResponse.json(
      { error: 'Failed to update bio' },
      { status: 500 }
    );
  }
} 