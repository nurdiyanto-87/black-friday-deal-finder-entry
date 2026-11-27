// Deal verdicts: the discount math and the honest "is it really a deal?"
// signal. Every number shown on the site comes from these functions, so a
// discount can never disagree with its two prices.

// Discount percent, rounded to a whole number.
export function percentOff(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

// Dollars saved.
export function dollarsSaved(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

// Verdict rank for sorting: the best verdicts first.
export const VERDICT_RANK = { "new-low": 4, strong: 3, routine: 2, inflated: 1 };

// Short label shown on the card badge.
export const VERDICT_LABEL = {
  "new-low": "New low",
  strong: "Strong deal",
  routine: "Routine sale",
  inflated: "Inflated list",
};

// One-line plain-English meaning of each verdict, shown on the detail page.
export const VERDICT_MEANING = {
  "new-low":
    "The lowest price this season in the sources we checked — buy it now if you want it.",
  strong:
    "A genuine cut well below the usual price, confirmed at more than one place.",
  routine:
    "A real cut, but small or seen before. Worth it if you already wanted it; not a reason to rush.",
  inflated:
    "The sale price is real, but the crossed-out list price is rarely charged, so the headline discount overstates the saving.",
};
