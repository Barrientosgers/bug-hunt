BURGER = {"name": "Burger", "price_cents": 950, "quantity": 1}
FRIES = {"name": "Fries", "price_cents": 300, "quantity": 2}
SHAKE = {"name": "Shake", "price_cents": 450, "quantity": 1}


def test_an_empty_cart_totals_zero():
    assert cart_total_cents([]) == 0


def test_a_cart_with_one_item_is_charged_for_it():
    assert cart_total_cents([BURGER]) == 950


def test_the_first_item_counts_toward_the_total():
    assert cart_total_cents([BURGER, SHAKE]) == 1400


def test_quantity_multiplies_the_price():
    assert cart_total_cents([FRIES]) == 600


def test_the_ticket_cart_totals_20_dollars():
    assert cart_total_cents([BURGER, FRIES, SHAKE]) == 2000


def test_bonus_an_item_with_no_quantity_counts_as_1():
    assert cart_total_cents([BURGER, {"name": "Soda", "price_cents": 200}]) == 1150
