import { NextRequest, NextResponse } from 'next/server';
import { isAdmin } from '@/lib/adminAuth';
import mongoose from 'mongoose';

// Research Schema
const researchSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  order: { type: Number, default: 0 },
}, { timestamps: true });

// Model oluştur (eğer yoksa)
const Research = mongoose.models.Research || mongoose.model('Research', researchSchema);

// GET - Research items'ları getir
export async function GET() {
  try {
    await mongoose.connect(process.env.MONGODB_URI!);
    
    const researchItems = await (Research as any).find({})
      .sort({ order: 1, createdAt: 1 });
    
    return NextResponse.json(researchItems);
  } catch (error) {
    console.error('Error fetching research items:', error);
    return NextResponse.json(
      { error: 'Research items yüklenirken hata oluştu' },
      { status: 500 }
    );
  }
}

// POST - Yeni research item ekle
export async function POST(request: NextRequest) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI!);
    
    const body = await request.json();
    const { title, content, order } = body;
    
    if (!title || !content) {
      return NextResponse.json(
        { error: 'Title ve content gerekli' },
        { status: 400 }
      );
    }
    
    const newResearch = new (Research as any)({
      title,
      content,
      order: order || 0,
    });
    
    await newResearch.save();
    
    return NextResponse.json(newResearch);
  } catch (error) {
    console.error('Error creating research item:', error);
    return NextResponse.json(
      { error: 'Research item oluşturulurken hata oluştu' },
      { status: 500 }
    );
  }
}

// PUT - Research item güncelle veya bulk order güncelle
export async function PUT(request: NextRequest) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI!);
    
    const body = await request.json();
    
    // Bulk order update için array kontrolü
    if (Array.isArray(body)) {
      // Bulk order update
      const updates = body.map(item => ({
        updateOne: {
          filter: { _id: item._id },
          update: { order: item.order }
        }
      }));
      
      await (Research as any).bulkWrite(updates);
      
      // Güncellenmiş listeyi döndür
      const updatedItems = await (Research as any).find({})
        .sort({ order: 1, createdAt: 1 });
      
      return NextResponse.json(updatedItems);
    }
    
    // Tek item güncelleme
    const { _id, title, content, order } = body;
    
    if (!_id) {
      return NextResponse.json(
        { error: 'ID gerekli' },
        { status: 400 }
      );
    }
    
    const updatedResearch = await (Research as any).findByIdAndUpdate(
      _id,
      { title, content, order },
      { new: true }
    );
    
    if (!updatedResearch) {
      return NextResponse.json(
        { error: 'Research item bulunamadı' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(updatedResearch);
  } catch (error) {
    console.error('Error updating research item:', error);
    return NextResponse.json(
      { error: 'Research item güncellenirken hata oluştu' },
      { status: 500 }
    );
  }
}

// DELETE - Research item sil
export async function DELETE(request: NextRequest) {
  if (!isAdmin(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI!);
    
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json(
        { error: 'ID gerekli' },
        { status: 400 }
      );
    }
    
    const deletedResearch = await (Research as any).findByIdAndDelete(id);
    
    if (!deletedResearch) {
      return NextResponse.json(
        { error: 'Research item bulunamadı' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ message: 'Research item silindi' });
  } catch (error) {
    console.error('Error deleting research item:', error);
    return NextResponse.json(
      { error: 'Research item silinirken hata oluştu' },
      { status: 500 }
    );
  }
} 