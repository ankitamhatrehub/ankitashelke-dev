// Shows the client reviews from data.js.
// makeElement() comes from js/work.js.

function showReviews(reviews) {
  // No reviews: stop here, so the section stays hidden.
  if (reviews.length === 0) return;

  reviews.forEach((review) => {
    const person = makeElement("figcaption", "review-person");
    person.append(makeElement("strong", "", review.name), review.role);

    const card = makeElement("figure", "review");
    card.append(makeElement("blockquote", "", review.text), person);
    document.getElementById("review-list").append(card);
  });

  document.getElementById("reviews").hidden = false;
}

showReviews(site.reviews);
