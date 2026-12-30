import type { CSSProperties } from "react";

import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";

import type { ExampleStageProps } from "../ExampleStage.types";

// The characters a quiz matches people with, each with a field of its colour
// where the matched people come to stand.
export const StageCharacters = ({
  orientations,
}: Pick<ExampleStageProps, "orientations">) => (
  <div className="grid size-full grid-cols-2 grid-rows-2 overflow-hidden rounded-xl">
    {orientations.map(({ id, name, color, avatar }) => (
      <div
        key={id}
        className="flex min-w-0 flex-col items-center gap-0.5 bg-(--side)/10 pt-1.5"
        style={{ "--side": color } as CSSProperties}
      >
        <span className="flex size-10 md:size-15">
          <OrientationAvatar color={color} avatar={avatar} size="fill" />
        </span>
        <span className="text-sm leading-4 font-bold text-gi-primary">
          {name}
        </span>
      </div>
    ))}
  </div>
);
