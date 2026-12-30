import { QuizOptionPicture } from "@/components/shared/QuizOptionPicture/QuizOptionPicture";

import { PROMPT_ICON_CLASS_NAME } from "../../../QuizFinder.constants";
import type { QuizFinderIllustrationProps } from "./QuizFinderIllustration.types";

// What a question asks about, shown by the pictures of its answers: their
// discs side by side, each over the edge of the one before it with a white
// ring between them, as the orientations of a quiz stack on its tile. In a
// row too narrow for that they move closer together, each at its full size,
// and leave the words beside them their room. For the eye only - the
// question and its answers say it in words.
export const QuizFinderIllustration = ({
  icons,
}: QuizFinderIllustrationProps) => (
  <span aria-hidden="true" className="flex min-w-0 items-center">
    {icons.map((icon, index) => (
      <span
        // The pictures of one question never change order.
        key={index}
        className={PROMPT_ICON_CLASS_NAME}
      >
        <span className="flex size-9 rounded-full bg-background p-0.5 md:size-12">
          <QuizOptionPicture icon={icon} />
        </span>
      </span>
    ))}
  </span>
);
