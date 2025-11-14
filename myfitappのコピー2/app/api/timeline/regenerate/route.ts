import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { userId } = await request.json();

    if (!userId) {
      return NextResponse.json(
        { error: 'userId is required' },
        { status: 400 }
      );
    }

    const mockImageUrl = '/mock-progress-image.jpg';

    return NextResponse.json(
      {
        success: true,
        message: 'Timeline image regenerated successfully',
        imageUrl: mockImageUrl,
        generatedAt: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error regenerating timeline:', error);
    return NextResponse.json(
      { error: 'Failed to regenerate timeline' },
      { status: 500 }
    );
  }
}
