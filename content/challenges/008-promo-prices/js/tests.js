function makeMenu() {
  return [
    { name: 'Burger', priceCents: 1000 },
    { name: 'Fries', priceCents: 450 },
  ];
}

function prices(menu) {
  return menu.map((item) => item.priceCents);
}

test('a 10% promo lowers every price', () => {
  expect(prices(applyPromo(makeMenu(), 10))).toEqual([900, 405]);
});

test('the items keep their names', () => {
  expect(applyPromo(makeMenu(), 10).map((item) => item.name)).toEqual([
    'Burger',
    'Fries',
  ]);
});

test('applying a promo does not change the original menu', () => {
  const menu = makeMenu();
  applyPromo(menu, 10);
  expect(prices(menu)).toEqual([1000, 450]);
});

test('the same promo gives the same prices every time', () => {
  const menu = makeMenu();
  applyPromo(menu, 10);
  expect(prices(applyPromo(menu, 10))).toEqual([900, 405]);
});

test('a 0% promo changes nothing', () => {
  expect(prices(applyPromo(makeMenu(), 0))).toEqual([1000, 450]);
});

test.bonus('a promo over 100% never gives a negative price', () => {
  expect(prices(applyPromo(makeMenu(), 110))).toEqual([0, 0]);
});
