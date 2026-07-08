export function getFormattedPrice() {
  const amount = Number(process.env.STRIPE_PRICE_AMOUNT ?? 199900);
  const currency = (process.env.STRIPE_PRICE_CURRENCY ?? "try").toUpperCase();

  const formatter = new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  });

  return formatter.format(amount / 100);
}
