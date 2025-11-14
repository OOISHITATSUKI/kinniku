import { FOOD_PRESETS } from '@/lib/domain/diet';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    return NextResponse.json(FOOD_PRESETS, { status: 200 });
  } catch (error) {
    console.error('Error fetching food presets:', error);
    return NextResponse.json(
      { error: 'Failed to fetch food presets' },
      { status: 500 }
    );
  }
}
