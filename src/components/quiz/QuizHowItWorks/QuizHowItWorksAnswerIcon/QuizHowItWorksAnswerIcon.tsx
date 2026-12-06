// The answers: three bars, one picked with a green disc. Drawn in the illustration language -
// chunky rounded bars and discs on a rounded ash square - and hidden from
// assistive technology: the step's words say what it is.
export const QuizHowItWorksAnswerIcon = () => (
  <svg viewBox="0 0 96 96" aria-hidden="true" className="size-full">
    <rect width="96" height="96" rx="32" className="fill-gi-ash" />
    <rect
      x="22"
      y="26"
      width="52"
      height="12"
      rx="6"
      className="fill-gi-light-primary"
    />
    <rect
      x="22"
      y="44"
      width="36"
      height="12"
      rx="6"
      className="fill-gi-dark-ash"
    />
    <rect
      x="22"
      y="62"
      width="44"
      height="12"
      rx="6"
      className="fill-gi-dark-ash"
    />
    <circle cx="70" cy="50" r="10" className="fill-mp-green" />
  </svg>
);
