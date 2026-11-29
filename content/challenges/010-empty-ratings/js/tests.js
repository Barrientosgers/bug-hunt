test('one rating is its own average', () => {
  expect(averageRating([4])).toBe(4);
});

test('the average of several ratings', () => {
  expect(averageRating([5, 4, 3])).toBe(4);
});

test('no ratings gives null', () => {
  expect(averageRating([])).toBe(null);
});

test('the label for a restaurant nobody reviewed', () => {
  expect(ratingLabel([])).toBe('No reviews yet');
});

test('the label for a restaurant with ratings', () => {
  expect(ratingLabel([5, 4])).toBe('4.5 stars');
});

test.bonus('the average is rounded to one decimal place', () => {
  expect(averageRating([5, 4, 4])).toBe(4.3);
});
