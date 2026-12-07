const USD_TO_INR = 88;

export function formatPrice(usd) {
  const inr = Math.round(Number(usd) * USD_TO_INR);
  return "₹" + inr.toLocaleString("en-IN");
}
