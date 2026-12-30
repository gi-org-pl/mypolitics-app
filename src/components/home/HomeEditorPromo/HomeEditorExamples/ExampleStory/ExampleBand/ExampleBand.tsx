import { useMemo } from "react";

import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import type { Orientation } from "@/types/orientation";

interface ExampleBandProps {
  slug: string;
  title: string; // passed translated
  orientations: Orientation[];
}

// The top of an example quiz: its title on the picture the app generates
// from the quiz's own colours, and from the tablet up the pictures of its
// orientations. The band keeps the height of two lines of the title.
export const ExampleBand = ({
  slug,
  title,
  orientations,
}: ExampleBandProps) => {
  const colors = useMemo(
    () => orientations.flatMap(({ color }) => color ?? []),
    [orientations],
  );

  return (
    <div className="relative flex min-h-20 items-center justify-between gap-6 px-4 py-3 md:min-h-28 md:px-6 md:py-4">
      <QuizBackground slug={slug} colors={colors} mode="dark" />
      <p className="relative min-w-0 text-xl leading-6 font-bold text-pretty text-white md:text-2xl md:leading-7">
        {title}
      </p>
      <div aria-hidden="true" className="relative flex gap-2 not-md:hidden">
        {orientations.map(({ id, color, avatar, imageUrl }) => (
          <OrientationAvatar
            key={id}
            color={color}
            avatar={avatar}
            imageUrl={imageUrl}
            size="band"
          />
        ))}
      </div>
    </div>
  );
};
