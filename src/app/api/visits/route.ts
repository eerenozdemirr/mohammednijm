import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Visit from '@/models/Visit';

export const dynamic = 'force-dynamic';

const VISIT_KEY = 'site';
const VISITOR_COOKIE = 'mohammed_nijim_visitor';
const ONE_YEAR = 60 * 60 * 24 * 365;

async function getVisitDocument() {
  await connectDB();

  return (Visit as any).findOneAndUpdate(
    { key: VISIT_KEY },
    {
      $setOnInsert: {
        key: VISIT_KEY,
        count: 0
      }
    },
    {
      upsert: true,
      new: true
    }
  );
}

export async function GET() {
  try {
    const visit = await getVisitDocument();

    return NextResponse.json(
      { count: visit.count },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    console.error('Visit count get error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch visit count' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const existingVisitor = request.cookies.get(VISITOR_COOKIE)?.value;
    const shouldIncrement = !existingVisitor;

    await connectDB();

    const visit = shouldIncrement
      ? await (Visit as any).findOneAndUpdate(
          { key: VISIT_KEY },
          {
            $inc: { count: 1 },
            $set: { updatedAt: new Date() },
            $setOnInsert: { key: VISIT_KEY }
          },
          {
            upsert: true,
            new: true
          }
        )
      : await getVisitDocument();

    const response = NextResponse.json(
      {
        count: visit.count,
        incremented: shouldIncrement
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );

    if (shouldIncrement) {
      response.cookies.set({
        name: VISITOR_COOKIE,
        value: crypto.randomUUID(),
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        maxAge: ONE_YEAR,
        path: '/'
      });
    }

    return response;
  } catch (error) {
    console.error('Visit count update error:', error);
    return NextResponse.json(
      { error: 'Failed to update visit count' },
      { status: 500 }
    );
  }
}
