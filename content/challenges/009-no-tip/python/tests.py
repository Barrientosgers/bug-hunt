def test_no_choice_uses_the_default_15_percent_tip():
    assert tip_cents(2000) == 300


def test_a_20_percent_tip():
    assert tip_cents(2000, 20) == 400


def test_a_tip_of_0_percent_means_no_tip():
    assert tip_cents(2000, 0) == 0


def test_the_total_with_a_0_percent_tip_is_just_the_subtotal():
    assert total_with_tip_cents(2000, 0) == 2000


def test_the_total_with_the_default_tip():
    assert total_with_tip_cents(2000) == 2300


def test_bonus_a_negative_tip_counts_as_no_tip():
    assert tip_cents(2000, -10) == 0
