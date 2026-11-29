def test_one_rating_is_its_own_average():
    assert average_rating([4]) == 4


def test_the_average_of_several_ratings():
    assert average_rating([5, 4, 3]) == 4


def test_no_ratings_gives_none():
    assert average_rating([]) is None


def test_the_label_for_a_restaurant_nobody_reviewed():
    assert rating_label([]) == "No reviews yet"


def test_the_label_for_a_restaurant_with_ratings():
    assert rating_label([5, 4]) == "4.5 stars"


def test_bonus_the_average_is_rounded_to_one_decimal_place():
    assert average_rating([5, 4, 4]) == 4.3
