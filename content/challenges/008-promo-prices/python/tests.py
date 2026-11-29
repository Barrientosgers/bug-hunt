def make_menu():
    return [
        {"name": "Burger", "price_cents": 1000},
        {"name": "Fries", "price_cents": 450},
    ]


def prices(menu):
    return [item["price_cents"] for item in menu]


def test_a_10_percent_promo_lowers_every_price():
    assert prices(apply_promo(make_menu(), 10)) == [900, 405]


def test_the_items_keep_their_names():
    assert [item["name"] for item in apply_promo(make_menu(), 10)] == ["Burger", "Fries"]


def test_applying_a_promo_does_not_change_the_original_menu():
    menu = make_menu()
    apply_promo(menu, 10)
    assert prices(menu) == [1000, 450]


def test_the_same_promo_gives_the_same_prices_every_time():
    menu = make_menu()
    apply_promo(menu, 10)
    assert prices(apply_promo(menu, 10)) == [900, 405]


def test_a_0_percent_promo_changes_nothing():
    assert prices(apply_promo(make_menu(), 0)) == [1000, 450]


def test_bonus_a_promo_over_100_percent_never_gives_a_negative_price():
    assert prices(apply_promo(make_menu(), 110)) == [0, 0]
