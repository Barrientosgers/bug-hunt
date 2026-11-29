def ids(orders):
    return [order["id"] for order in orders]


def test_a_morning_order_belongs_to_the_same_day():
    assert order_day("2026-03-05T15:00:00Z") == "2026-03-05"


def test_the_first_minute_of_the_kitchen_day():
    assert order_day("2026-03-05T06:00:00Z") == "2026-03-05"


def test_an_evening_order_belongs_to_the_kitchen_day_not_the_utc_day():
    assert order_day("2026-03-06T02:30:00Z") == "2026-03-05"


def test_the_last_minute_of_the_kitchen_day():
    assert order_day("2026-03-06T05:59:00Z") == "2026-03-05"


def test_the_report_for_a_day_includes_its_late_night_orders():
    orders = [
        {"id": "A", "placed_at": "2026-03-05T15:00:00Z"},
        {"id": "B", "placed_at": "2026-03-06T02:30:00Z"},
        {"id": "C", "placed_at": "2026-03-06T20:00:00Z"},
    ]
    assert ids(orders_on_day(orders, "2026-03-05")) == ["A", "B"]


def test_bonus_a_bad_timestamp_gives_none_instead_of_crashing():
    assert order_day("not a time") is None
