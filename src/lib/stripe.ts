import Stripe from "stripe";

// Server-side Stripe instance
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-02-25.clover",
});

// TODO: Implement payment functions
export async function createDonationIntent(
  amount: number,
  recurring: boolean
) {
  // Will create Stripe PaymentIntent or Subscription
  return null;
}
