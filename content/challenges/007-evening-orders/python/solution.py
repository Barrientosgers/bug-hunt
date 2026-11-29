# report.py: groups orders into days for the daily sales report.
# Orders carry a UTC timestamp like "2026-03-05T02:30:00Z". The kitchen is in
# Chicago, which is 6 hours behind UTC, so the report must use the kitchen's day.
from datetime import datetime, timedelta

KITCHEN_UTC_OFFSET_HOURS = -6


def order_day(placed_at):
    try:
        placed = datetime.fromisoformat(placed_at.replace("Z", "+00:00"))
    except ValueError:
        return None  # not a real timestamp
    kitchen = placed + timedelta(hours=KITCHEN_UTC_OFFSET_HOURS)
    return kitchen.date().isoformat()  # "YYYY-MM-DD"


def orders_on_day(orders, day):
    return [order for order in orders if order_day(order["placed_at"]) == day]
