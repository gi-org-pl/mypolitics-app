// The ring opening outwards once, at the moment a result becomes a match.
// Where nothing may move it is never seen.
export const MatchBurst = () => (
  <span
    data-testid="match-burst"
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 scale-130 rounded-full border-4 border-gi-green opacity-0 transition-[opacity,scale] duration-700 ease-out motion-reduce:transition-none starting:scale-100 starting:opacity-100"
  />
);
