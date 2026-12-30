import { type CSSProperties, useMemo } from "react";

import { AvatarRenderer } from "@/components/shared/AvatarRenderer/AvatarRenderer";
import { AMBIENT_PACE_CLASS_NAME, MOVE_CLASS_NAME } from "@/constants/motion";

import {
  PERSON_DELAY_MS,
  UNKNOWN_COLOR,
  UNKNOWN_SYMBOL,
} from "./ExamplePerson.constants";
import type { ExamplePersonProps } from "./ExamplePerson.types";
import { getCrowdPlace } from "./utils/getCrowdPlace";

// One person of the group, in the crowd or at their place in the result. The
// answers turn the grey figure into that of their orientation: its colour
// and its symbol.
export const ExamplePerson = ({
  person,
  orientation,
  index,
  hasAnswered,
  isInPlace,
}: ExamplePersonProps) => {
  const { figure, left, top } = person;
  const symbol = orientation?.icon ?? UNKNOWN_SYMBOL;
  const unknown = useMemo(
    () => ({ ...figure, style: "01" as const, symbol: UNKNOWN_SYMBOL }),
    [figure],
  );
  const known = useMemo(
    () => ({ ...figure, style: "01" as const, symbol }),
    [figure, symbol],
  );
  const place = isInPlace
    ? {
        left: `calc(var(--stage-left) + var(--stage) * ${left})`,
        top: `calc(var(--stage) * ${top})`,
      }
    : { left: "var(--crowd-left)", top: "var(--crowd-top)" };

  return (
    <span
      aria-hidden="true"
      data-testid="home-editor-person"
      className={`absolute z-10 flex size-11 -translate-1/2 rounded-full bg-white p-0.5 shadow-md [--crowd-left:var(--row-left)] [--crowd-top:var(--row-top)] md:size-15 md:[--crowd-left:var(--block-left)] md:[--crowd-top:var(--block-top)] ${AMBIENT_PACE_CLASS_NAME} ${MOVE_CLASS_NAME}`}
      style={
        {
          ...getCrowdPlace(index),
          ...place,
          transitionDelay: `${index * PERSON_DELAY_MS}ms`,
        } as CSSProperties
      }
    >
      <span className="relative flex size-full">
        <AvatarRenderer config={unknown} color={UNKNOWN_COLOR} size="fill" />
        <span
          className={`absolute inset-0 flex transition-opacity duration-300 ease-out motion-reduce:transition-none ${hasAnswered ? "" : "opacity-0"}`}
          style={{ transitionDelay: `${index * PERSON_DELAY_MS}ms` }}
        >
          <AvatarRenderer
            config={known}
            color={orientation?.color}
            size="fill"
          />
        </span>
      </span>
    </span>
  );
};
