// promos.js: applies a promo to a restaurant's menu at checkout.
// A menu is a list of items like { name: "Burger", priceCents: 1000 }.

function applyPromo(menu, percentOff) {
  const percent = Math.min(Math.max(percentOff, 0), 100);
  return menu.map((item) => ({
    ...item,
    priceCents: Math.floor((item.priceCents * (100 - percent)) / 100),
  }));
}
