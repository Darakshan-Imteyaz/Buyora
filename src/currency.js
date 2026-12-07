// Product APIs return prices in US dollars. Convert them to Indian rupees for display.
const USD_TO_INR = 88;

export function formatPrice(usd) {
  const inr = Math.round(Number(usd) * USD_TO_INR);
  return "₹" + inr.toLocaleString("en-IN");
}
