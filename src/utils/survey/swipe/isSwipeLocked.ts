// Whether the questionnaire takes no press now: an answer is being
// acknowledged, or its content changes.
export const isSwipeLocked = (card: HTMLElement): boolean =>
  card.querySelector('[data-locked="true"]') !== null;
