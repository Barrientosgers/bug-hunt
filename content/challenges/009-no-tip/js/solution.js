// tips.js: works out the tip at checkout. All money is in cents.
// `tipPercent` is what the customer picked. If they did not pick one, it is undefined.

const DEFAULT_TIP_PERCENT = 15;

function tipCents(subtotalCents, tipPercent) {
  const percent = Math.max(tipPercent ?? DEFAULT_TIP_PERCENT, 0);
  return Math.floor((subtotalCents * percent) / 100);
}

function totalWithTipCents(subtotalCents, tipPercent) {
  return subtotalCents + tipCents(subtotalCents, tipPercent);
}
