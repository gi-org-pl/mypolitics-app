import { QuizOptionPicture } from "@/components/shared/QuizOptionPicture/QuizOptionPicture";

import type { QuizFinderIllustrationProps } from "./QuizFinderIllustration.types";

// What a question asks about, shown by the pictures of its answers: their
// discs side by side, each over the edge of the one before it with a white
// ring between them, as the orientations of a quiz stack on its tile. For
// the eye only - the question and its answers say it in words.
export const QuizFinderIllustration = ({
  icons,
}: QuizFinderIllustrationProps) => (
  <span aria-hidden="true" className="flex shrink-0 items-center">
    {icons.map((icon, index) => (
      <span
        // The pictures of one question never change order.
        key={index}
        className="-ml-2.5 flex size-10 shrink-0 rounded-full bg-background p-0.5 first:ml-0 md:-ml-3 md:size-12"
      >
        <QuizOptionPicture icon={icon} />
      </span>
    ))}
  </span>
);
