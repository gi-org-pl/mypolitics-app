import { toParagraphs } from "@/utils/rich-text/toParagraphs";
import { bindShortWords } from "@/utils/text/bindShortWords";

import type { QuizAboutDescriptionProps } from "./QuizAboutDescription.types";

// What the quiz is, whole, as its author wrote it: running text in one size.
export const QuizAboutDescription = ({ text }: QuizAboutDescriptionProps) => (
  <div className="flex max-w-180 min-w-0 flex-col gap-4">
    {toParagraphs(text).map((paragraph) => (
      <p
        key={paragraph}
        className="text-base leading-5.5 text-pretty text-gi-dark-gray md:text-lg md:leading-6.5"
      >
        {bindShortWords(paragraph)}
      </p>
    ))}
  </div>
);
