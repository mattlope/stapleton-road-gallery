import { NextResponse } from "next/server";
import { z } from "zod/v4";
import { sendDonationConfirmation } from "@/lib/email";

const donateSchema = z.object({
  amount: z.number().min(1),
  frequency: z.enum(["one-time", "monthly"]),
  email: z.string().email().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = donateSchema.parse(body);

    // TODO: Create Stripe PaymentIntent or Subscription
    // const { stripe } = await import("@/lib/stripe");
    // const intent = await stripe.paymentIntents.create({ amount: data.amount * 100, currency: "usd" });

    if (process.env.RESEND_API_KEY && data.email) {
      await sendDonationConfirmation({
        email: data.email,
        amount: data.amount,
      });
    }

    return NextResponse.json({
      message: "Donation endpoint ready",
      // clientSecret: intent.client_secret, // Uncomment when Stripe is configured
    });
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid donation data", details: err.issues },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Failed to process donation" },
      { status: 500 }
    );
  }
}
