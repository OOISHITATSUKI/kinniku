import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { uid, text, imageUrl } = await request.json();

    if (!uid || !text) {
      return NextResponse.json(
        { error: 'uid and text are required' },
        { status: 400 }
      );
    }

    const lineAccessToken = process.env.LINE_CHANNEL_ACCESS_TOKEN;

    if (!lineAccessToken) {
      console.warn('LINE_CHANNEL_ACCESS_TOKEN not configured');
    }

    console.log(`[MOCK] Sending LINE notification to ${uid}: ${text}`);

    return NextResponse.json(
      {
        success: true,
        message: 'Notification sent successfully',
        uid,
        text,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error sending notification:', error);
    return NextResponse.json(
      { error: 'Failed to send notification' },
      { status: 500 }
    );
  }
}
