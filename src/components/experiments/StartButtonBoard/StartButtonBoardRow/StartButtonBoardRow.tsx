import { StartButtonBoardPanel } from "./StartButtonBoardPanel/StartButtonBoardPanel";
import type { StartButtonBoardRowProps } from "./StartButtonBoardRow.types";

// One concept of the board: its name and what it shows, then both shapes on
// a light page and on the dark teal of the hero.
export const StartButtonBoardRow = ({
  concept,
  name,
  description,
  isMotionReduced,
}: StartButtonBoardRowProps) => (
  <section className="flex flex-col gap-3" aria-label={name}>
    <div className="flex flex-col gap-1">
      <h2 className="text-lg leading-6 font-bold text-gi-primary">{name}</h2>
      <p className="text-sm leading-5 text-gi-dark-gray">{description}</p>
    </div>
    <div className="grid gap-3 md:grid-cols-2">
      <StartButtonBoardPanel
        concept={concept}
        surface="light"
        isMotionReduced={isMotionReduced}
      />
      <StartButtonBoardPanel
        concept={concept}
        surface="dark"
        isMotionReduced={isMotionReduced}
      />
    </div>
  </section>
);
