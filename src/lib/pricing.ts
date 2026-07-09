export function getFormattedPrice() {
  const amount = Number(process.env.STRIPE_PRICE_AMOUNT ?? 199900);
  const currency = (process.env.STRIPE_PRICE_CURRENCY ?? "usd").toUpperCase();

  const formatter = new Intl.NumberFormat("az-AZ", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  });

  return formatter.format(amount / 100);
}
