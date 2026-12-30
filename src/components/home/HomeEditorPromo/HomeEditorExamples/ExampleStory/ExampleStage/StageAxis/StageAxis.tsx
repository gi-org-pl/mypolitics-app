import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { UniversalAxis } from "@/components/shared/UniversalAxis/UniversalAxis";

import type { ExampleStageProps } from "../ExampleStage.types";

// The two sides of an axis under their pictures, over the axis itself: the
// people come to stand between, each over their place on it.
export const StageAxis = ({
  stage,
  orientations,
}: Omit<ExampleStageProps<"axis">, "hasResults">) => {
  const start = orientations.find(({ id }) => id === stage.startId);
  const end = orientations.find(({ id }) => id === stage.endId);

  if (!start || !end) return null;

  return (
    <div className="flex size-full flex-col justify-between">
      <div className="flex justify-between">
        {[start, end].map(({ id, name, color, imageUrl }) => (
          <span
            key={id}
            className="flex flex-col items-center gap-1 text-base leading-5 font-bold text-gi-primary"
          >
            <span className="flex size-14 md:size-18">
              <OrientationAvatar
                color={color}
                imageUrl={imageUrl}
                size="fill"
              />
            </span>
            {name}
          </span>
        ))}
      </div>
      <UniversalAxis
        start={{ orientation: start, value: 50 }}
        end={{ orientation: end, value: 50 }}
        marker={false}
        showValues={false}
        hasDetails={false}
      />
    </div>
  );
};
