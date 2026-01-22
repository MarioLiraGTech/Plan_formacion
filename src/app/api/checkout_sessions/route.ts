import { NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { stripe } from '../../../lib/stripe';

export async function POST() {
    try {
        const headersList = await headers();
        const origin = headersList.get('origin');

        if (!origin) {
            return new NextResponse("Origin missing", { status: 400 });
        }

        const session = await stripe.checkout.sessions.create({
            line_items: [
                {
                    price: 'price_1Ss4fQKA458a2raPX93qgrsx',
                    quantity: 1,
                },
            ],
            mode: 'payment',
            success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${origin}/todolist`,
        });

        if (!session.url) {
            return new NextResponse("Error creating session", { status: 500 });
        }

        return NextResponse.json({ url: session.url });
    } catch (err: any) {
        console.error("Stripe error:", err);
        return NextResponse.json(
            { error: err.message },
            { status: err.statusCode || 500 }
        );
    }
}
