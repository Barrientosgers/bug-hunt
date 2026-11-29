// cart.js: adds up the cart at checkout. All money is in cents.
// An item looks like { name: "Burger", priceCents: 950, quantity: 1 }.

function cartTotalCents(items) {
  let total = 0;
  for (const item of items) {
    const quantity = item.quantity ?? 1; // no quantity filled in means 1
    total += item.priceCents * quantity;
  }
  return total;
}
