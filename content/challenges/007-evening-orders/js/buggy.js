// report.js: groups orders into days for the daily sales report.
// Orders carry a UTC timestamp like "2026-03-05T02:30:00Z". The kitchen is in
// Chicago, which is 6 hours behind UTC, so the report must use the kitchen's day.

const KITCHEN_UTC_OFFSET_HOURS = -6;

function orderDay(placedAt) {
  return new Date(placedAt).toISOString().slice(0, 10); // "YYYY-MM-DD"
}

function ordersOnDay(orders, day) {
  return orders.filter((order) => orderDay(order.placedAt) === day);
}
