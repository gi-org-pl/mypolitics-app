// A card's one link is its title, stretched over the whole card (as on the
// cards of the author's list), so the link is named by the quiz alone and
// the rest of the card - the description, the facts - is read as text
// around it, which keeps the name and the visible label of the link the
// same (WCAG 2.5.3). The card is `relative isolate`; the stretched area
// stands above the card's pictures, so a click anywhere opens the quiz.
export const CARD_LINK_CLASS_NAME =
  "outline-none after:absolute after:inset-0 after:z-10 after:content-['']";

// The card draws the focus of its link as its own outline.
export const CARD_FOCUS_CLASS_NAME =
  "has-[[data-quiz-card-link]:focus-visible]:outline-2 has-[[data-quiz-card-link]:focus-visible]:outline-offset-2 has-[[data-quiz-card-link]:focus-visible]:outline-solid has-[[data-quiz-card-link]:focus-visible]:outline-gi-primary";
