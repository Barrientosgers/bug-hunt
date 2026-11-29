test('no choice uses the default 15% tip', () => {
  expect(tipCents(2000)).toBe(300);
});

test('a 20% tip', () => {
  expect(tipCents(2000, 20)).toBe(400);
});

test('a tip of 0% means no tip', () => {
  expect(tipCents(2000, 0)).toBe(0);
});

test('the total with a 0% tip is just the subtotal', () => {
  expect(totalWithTipCents(2000, 0)).toBe(2000);
});

test('the total with the default tip', () => {
  expect(totalWithTipCents(2000)).toBe(2300);
});

test.bonus('a negative tip counts as no tip', () => {
  expect(tipCents(2000, -10)).toBe(0);
});
