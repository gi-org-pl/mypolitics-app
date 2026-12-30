import {
  QUIZ_ABOUT_DESCRIPTION_CLASS_NAME,
  QUIZ_ABOUT_PARAGRAPH_CLASS_NAME,
} from "@/constants/quiz-landing-layout";
import { toParagraphs } from "@/utils/rich-text/toParagraphs";
import { bindShortWords } from "@/utils/text/bindShortWords";

import type { QuizAboutDescriptionProps } from "./QuizAboutDescription.types";

// What the quiz is, whole, as its author wrote it: running text in one size.
export const QuizAboutDescription = ({ text }: QuizAboutDescriptionProps) => (
  <div className={QUIZ_ABOUT_DESCRIPTION_CLASS_NAME}>
    {toParagraphs(text).map((paragraph) => (
      <p
        key={paragraph}
        className={`text-pretty text-gi-dark-gray ${QUIZ_ABOUT_PARAGRAPH_CLASS_NAME}`}
      >
        {bindShortWords(paragraph)}
      </p>
    ))}
  </div>
);
