import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { OrientationAvatar } from "@/components/shared/OrientationAvatar/OrientationAvatar";
import { MY_QUIZ_NO_COLORS } from "@/constants/my-quizzes";

import type { MyQuizThumbnailProps } from "./MyQuizThumbnail.types";

// The picture of a phone's row: the quiz's own background with its first
// orientation in the middle, in full colour. A quiz without orientations
// shows the first letter of its title, and one without a title a question
// mark. Decoration: the title beside it says it all.
export const MyQuizThumbnail = ({
  quizId,
  title,
  preview,
}: MyQuizThumbnailProps) => {
  const [first] = preview?.orientations ?? [];

  return (
    <span
      aria-hidden="true"
      className="relative size-16 shrink-0 overflow-hidden rounded-[14px] bg-mp-dark-teal"
    >
      <QuizBackground
        slug={quizId}
        colors={preview?.colors ?? MY_QUIZ_NO_COLORS}
        mode="dark"
      />
      <span className="relative flex size-full items-center justify-center font-(family-name:--font-family-poppins) text-2xl leading-none font-bold text-white">
        {first ? (
          <OrientationAvatar
            imageUrl={first.imageUrl}
            avatar={first.avatar}
            color={first.color}
            size="thumbnail"
          />
        ) : (
          Array.from(title ?? "?")[0]
        )}
      </span>
    </span>
  );
};
