export function priceText(price) {
  if (price === null) return "Price unknown";
  return `Around LKR ${price.toLocaleString("en-US")} per person`;
}
