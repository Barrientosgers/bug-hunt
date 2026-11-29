// promos.js: applies a promo to a restaurant's menu at checkout.
// A menu is a list of items like { name: "Burger", priceCents: 1000 }.

function applyPromo(menu, percentOff) {
  for (const item of menu) {
    item.priceCents = Math.floor((item.priceCents * (100 - percentOff)) / 100);
  }
  return menu;
}
