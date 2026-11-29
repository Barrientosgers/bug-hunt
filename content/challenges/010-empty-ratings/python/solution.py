# ratings.py: the star rating shown on a restaurant card.
# `ratings` is a list of numbers from 1 to 5. With no ratings the average is None.


def average_rating(ratings):
    if not ratings:
        return None
    return round(sum(ratings) / len(ratings), 1)


def rating_label(ratings):
    average = average_rating(ratings)
    if average is None:
        return "No reviews yet"
    return f"{average} stars"
