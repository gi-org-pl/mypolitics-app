import type { FundingSignsProps } from "./FundingSigns.types";

// The three signs of a programme's full set, always in one row and at one
// height, with even gaps: across a phone, where they get smaller together, and
// 56 px tall once there is room. Decorative: the funding sentence next to them
// says the same.
export const FundingSigns = ({ signs }: FundingSignsProps) => (
  <ul className="flex w-full max-w-117 shrink-0 items-center justify-between">
    {signs.map((sign) => (
      <li key={sign} className="shrink-0">
        <img
          src={sign}
          alt=""
          height={56}
          className="h-[min(11.2vw,--spacing(14))] w-auto"
        />
      </li>
    ))}
  </ul>
);
