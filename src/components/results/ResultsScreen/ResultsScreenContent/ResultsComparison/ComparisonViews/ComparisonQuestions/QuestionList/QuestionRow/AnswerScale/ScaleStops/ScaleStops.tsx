import { PersonAvatar } from "@/components/results/PersonAvatar/PersonAvatar";

import type { ScaleStopsProps } from "./ScaleStops.types";
import { toSpanStyle } from "./utils/toSpanStyle";

// The four stops of a scale: the icons of the people above the stop of their
// answer, side by side, then the line with the band over an orientation's
// answers and the gap in red, then the answer of each stop. On a phone a
// stop is narrower than its longest word: the answers are set smaller, and
// a word still too long is hyphenated rather than cut at any letter.
export const ScaleStops = ({
  drawing: { stops, gap, band },
  people,
}: ScaleStopsProps) => (
  <div className="flex min-w-0 flex-col gap-1">
    <div className="grid grid-cols-4">
      {stops.map(({ position, people: chosenBy }) => (
        <span
          key={position}
          className="flex min-h-5 justify-center -space-x-1.5"
        >
          {chosenBy.map((person) => (
            <PersonAvatar
              key={people[person].id}
              person={people[person]}
              size="tiny"
            />
          ))}
        </span>
      ))}
    </div>
    <div className="relative h-3">
      {band && (
        <span
          data-testid="answer-scale-band"
          className="absolute inset-y-0 rounded-full bg-gi-dark-ash"
          style={toSpanStyle(band)}
        />
      )}
      <span className="absolute inset-x-[12.5%] top-1/2 h-0.5 -translate-y-1/2 bg-gi-dark-ash" />
      {gap && (
        <span
          data-testid="answer-scale-gap"
          className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-gi-red"
          style={toSpanStyle(gap)}
        />
      )}
    </div>
    <div className="grid grid-cols-4 gap-1">
      {stops.map(({ position, answer }) => (
        <span
          key={position}
          className="min-w-0 text-center text-[0.625rem] leading-3 wrap-break-word hyphens-auto text-gi-light-primary @md:text-xs @md:leading-4"
        >
          {answer?.text}
        </span>
      ))}
    </div>
  </div>
);
