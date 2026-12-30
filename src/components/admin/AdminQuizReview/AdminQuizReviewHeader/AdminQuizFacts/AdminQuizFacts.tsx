import { useLingui } from "@lingui/react/macro";
import { Link } from "react-router";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { PATHS } from "@/constants/paths";
import { toShortDate } from "@/utils/date/toShortDate";
import { useQuizCatalogueFacts } from "@/utils/quiz-catalogue/useQuizCatalogueFacts";

import { AdminQuizAddress } from "../../../AdminQuizAddress/AdminQuizAddress";
import { QuizStatusPill } from "../../../QuizStatusPill/QuizStatusPill";
import { AdminQuizVersions } from "../AdminQuizVersions/AdminQuizVersions";
import { AdminQuizFact } from "./AdminQuizFact/AdminQuizFact";
import type { AdminQuizFactsProps } from "./AdminQuizFacts.types";

// What the head of a quiz tells beside its title: the status, the day it
// was made, the switch between its versions, the address - a link once the quiz is published, and none when
// there is none, as the moves tell it - and the questions. In this order they
// fill two whole rows on a phone.
export const AdminQuizFacts = ({
  survey: { id, questions, createdAt },
  slugs,
  status,
  isPublic,
  versions,
}: AdminQuizFactsProps) => {
  const { t, i18n } = useLingui();
  const [slug] = slugs;
  const day = createdAt && toShortDate(createdAt, i18n.locale);
  const facts = useQuizCatalogueFacts({
    questionCount: questions.length,
  });

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 md:gap-x-4">
      <QuizStatusPill status={status} isPublic={isPublic} />
      {day && (
        <time
          dateTime={createdAt}
          title={t`Dodano ${day}`}
          className="text-sm leading-4.5 font-medium text-gi-dark-gray"
        >
          {day}
        </time>
      )}
      <AdminQuizVersions surveyId={id} versions={versions} />
      {slug !== undefined &&
        (status === "PUBLISHED" ? (
          <Link
            to={PATHS.quiz(slug)}
            className={`rounded-sm underline underline-offset-2 ${FOCUS_CLASS_NAME}`}
          >
            <AdminQuizAddress slugs={slugs} />
          </Link>
        ) : (
          <AdminQuizAddress slugs={slugs} />
        ))}
      <ul className="flex">
        {facts.map((fact) => (
          <AdminQuizFact key={fact.key} fact={fact} />
        ))}
      </ul>
    </div>
  );
};
