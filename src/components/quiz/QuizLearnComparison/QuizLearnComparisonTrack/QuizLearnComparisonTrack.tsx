import type { CSSProperties } from "react";

import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { QUIZ_LEARN_WALK_CLASS_NAME } from "@/constants/quiz-landing";

import type { QuizLearnComparisonTrackProps } from "./QuizLearnComparisonTrack.types";

// One axis of the comparison's illustration: a white track with the people
// on it, each walking to where it stands now. The first one is drawn on top.
export const QuizLearnComparisonTrack = ({
  people,
  positions,
}: QuizLearnComparisonTrackProps) => (
  <div className="relative mx-6 h-5 rounded-full bg-white md:mx-8 md:h-6">
    {people.map((person, index) => (
      <span
        key={person.id}
        data-position={positions[index]}
        className={`absolute top-1/2 left-(--marker-left) -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-gi-ash ${QUIZ_LEARN_WALK_CLASS_NAME} ${index === 0 ? "z-10" : ""}`}
        style={{ "--marker-left": `${positions[index]}%` } as CSSProperties}
      >
        <OrientationAvatar
          imageUrl={person.imageUrl}
          avatar={person.avatar}
          color={person.color}
          size="large"
        />
      </span>
    ))}
  </div>
);
