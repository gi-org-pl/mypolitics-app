interface EffectArrowProps {
  angle: number; // degrees clockwise from the right
}

// Where an answer moved the result on a map. The words beside it say the
// same, so it is hidden from a screen reader.
export const EffectArrow = ({ angle }: EffectArrowProps) => (
  <svg
    aria-hidden="true"
    data-testid="effect-arrow"
    viewBox="0 0 14 14"
    className="size-3.5 shrink-0"
    style={{ rotate: `${angle}deg` }}
  >
    <path
      d="M1.5 7H12M8.5 3.5 12 7l-3.5 3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
