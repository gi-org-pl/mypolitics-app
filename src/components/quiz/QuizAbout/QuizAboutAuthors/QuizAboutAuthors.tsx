import { useLingui } from "@lingui/react/macro";

import { QuizAuthorRow } from "@/components/shared/QuizAuthorRow/QuizAuthorRow";

import type { QuizAboutAuthorsProps } from "./QuizAboutAuthors.types";

// Who made the quiz: small rows, one under another on a phone, side by side
// from the tablet up while they fit, and in one column again where they stand
// beside the description.
export const QuizAboutAuthors = ({
  authors,
  isBesideText,
}: QuizAboutAuthorsProps) => {
  const { t } = useLingui();

  return (
    <ul
      aria-label={t`Kto stworzył ten quiz`}
      className={`flex min-w-0 flex-col gap-x-10 gap-y-4 md:flex-row md:flex-wrap ${isBesideText ? "lg:w-90 lg:shrink-0 lg:flex-col lg:flex-nowrap" : ""}`}
    >
      {authors.map((author) => (
        <QuizAuthorRow key={author.id} author={author} />
      ))}
    </ul>
  );
};
