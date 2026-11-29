function ids(orders) {
  return orders.map((order) => order.id);
}

test('a morning order belongs to the same day', () => {
  expect(orderDay('2026-03-05T15:00:00Z')).toBe('2026-03-05');
});

test('the first minute of the kitchen day', () => {
  expect(orderDay('2026-03-05T06:00:00Z')).toBe('2026-03-05');
});

test('an evening order belongs to the kitchen day, not the UTC day', () => {
  expect(orderDay('2026-03-06T02:30:00Z')).toBe('2026-03-05');
});

test('the last minute of the kitchen day', () => {
  expect(orderDay('2026-03-06T05:59:00Z')).toBe('2026-03-05');
});

test('the report for a day includes its late-night orders', () => {
  const orders = [
    { id: 'A', placedAt: '2026-03-05T15:00:00Z' },
    { id: 'B', placedAt: '2026-03-06T02:30:00Z' },
    { id: 'C', placedAt: '2026-03-06T20:00:00Z' },
  ];
  expect(ids(ordersOnDay(orders, '2026-03-05'))).toEqual(['A', 'B']);
});

test.bonus('a bad timestamp gives null instead of crashing', () => {
  expect(orderDay('not a time')).toBe(null);
});
