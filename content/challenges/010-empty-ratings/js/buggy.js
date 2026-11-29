// ratings.js: the star rating shown on a restaurant card.
// `ratings` is a list of numbers from 1 to 5. With no ratings the average is null.

function averageRating(ratings) {
  const sum = ratings.reduce((total, rating) => total + rating, 0);
  return sum / ratings.length;
}

function ratingLabel(ratings) {
  const average = averageRating(ratings);
  if (average === null) {
    return 'No reviews yet';
  }
  return `${average} stars`;
}
