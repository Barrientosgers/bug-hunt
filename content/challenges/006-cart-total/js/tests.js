const burger = { name: 'Burger', priceCents: 950, quantity: 1 };
const fries = { name: 'Fries', priceCents: 300, quantity: 2 };
const shake = { name: 'Shake', priceCents: 450, quantity: 1 };

test('an empty cart totals zero', () => {
  expect(cartTotalCents([])).toBe(0);
});

test('a cart with one item is charged for it', () => {
  expect(cartTotalCents([burger])).toBe(950);
});

test('the first item counts toward the total', () => {
  expect(cartTotalCents([burger, shake])).toBe(1400);
});

test('quantity multiplies the price', () => {
  expect(cartTotalCents([fries])).toBe(600);
});

test('the ticket cart totals $20.00', () => {
  expect(cartTotalCents([burger, fries, shake])).toBe(2000);
});

test.bonus('an item with no quantity counts as 1', () => {
  expect(cartTotalCents([burger, { name: 'Soda', priceCents: 200 }])).toBe(1150);
});
