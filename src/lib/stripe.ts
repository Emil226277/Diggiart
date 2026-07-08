import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "sk_test_placeholder", {
  apiVersion: "2024-04-10",
});

export function getPriceAmount() {
  return Number(process.env.STRIPE_PRICE_AMOUNT ?? 199900);
}

export function getPriceCurrency() {
  return process.env.STRIPE_PRICE_CURRENCY ?? "try";
}
