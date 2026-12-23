// A ring opening outwards once from around a portrait, at the moment what
// it shows becomes complete: a full match, or an earned trait.
// Where nothing may move it is never seen.
export const RingBurst = () => (
  <span
    data-testid="ring-burst"
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 scale-130 rounded-full border-4 border-gi-green opacity-0 transition-[opacity,scale] duration-700 ease-out motion-reduce:transition-none starting:scale-100 starting:opacity-100"
  />
);
