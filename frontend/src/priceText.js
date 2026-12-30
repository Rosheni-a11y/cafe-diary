export function rupees(amount) {
  return `LKR ${amount.toLocaleString("en-US")}`;
}

export function priceText(price) {
  return price === null ? "Price unknown" : rupees(price);
}
