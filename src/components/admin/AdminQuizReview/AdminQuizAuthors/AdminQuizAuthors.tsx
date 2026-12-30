import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { QuizAuthorRow } from "@/components/shared/QuizAuthorRow/QuizAuthorRow";

import type { AdminQuizAuthorsProps } from "./AdminQuizAuthors.types";

// Everyone the page of the quiz names as its author, as it names them. They
// are only shown: the API sets them when a quiz is made and never after.
export const AdminQuizAuthors = ({ authors }: AdminQuizAuthorsProps) => {
  const { t } = useLingui();
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-3">
      <h3 id={headingId} className="text-lg leading-6 font-bold">
        {t`Autorzy`}
      </h3>
      {authors.length === 0 ? (
        <p className="text-gi-dark-gray">{t`Brak autorów`}</p>
      ) : (
        <ul aria-labelledby={headingId} className="flex flex-col gap-4">
          {authors.map((author) => (
            <QuizAuthorRow key={author.id} author={author} />
          ))}
        </ul>
      )}
    </section>
  );
};
