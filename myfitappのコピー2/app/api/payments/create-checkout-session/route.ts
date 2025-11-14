import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { uid, plan } = await request.json();

    if (!uid || !plan) {
      return NextResponse.json(
        { error: 'uid and plan are required' },
        { status: 400 }
      );
    }

    const prices: Record<string, number> = {
      pro: 980,
      premium: 2980,
    };

    const amount = prices[plan];
    if (!amount) {
      return NextResponse.json(
        { error: 'Invalid plan' },
        { status: 400 }
      );
    }

    console.log(`[MOCK] Creating Stripe checkout for ${uid}: ${plan} plan`);

    return NextResponse.json(
      {
        url: `${process.env.PAYMENT_SUCCESS_URL}?plan=${plan}&amount=${amount}`,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error creating checkout session:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
