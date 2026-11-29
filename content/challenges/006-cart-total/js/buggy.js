// cart.js: adds up the cart at checkout. All money is in cents.
// An item looks like { name: "Burger", priceCents: 950, quantity: 1 }.

function cartTotalCents(items) {
  let total = 0;
  for (let i = 1; i < items.length; i++) {
    total += items[i].priceCents * items[i].quantity;
  }
  return total;
}
