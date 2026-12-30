import { useLingui } from "@lingui/react/macro";
import { useMemo } from "react";

import { QuizThumbnail } from "@/components/shared/QuizThumbnail/QuizThumbnail";
import { getCatalogueOrientations } from "@/utils/quiz-catalogue/getCatalogueOrientations";

import { OfficialMark } from "../../../OfficialMark/OfficialMark";
import { AdminQuizEditorLink } from "../AdminQuizEditorLink/AdminQuizEditorLink";
import { AdminQuizFacts } from "../AdminQuizFacts/AdminQuizFacts";
import type { AdminQuizHeadlineProps } from "./AdminQuizHeadline.types";

// What the quiz is: the picture, the title, the facts, and the way to the
// editor in the corner. The title is always in words: a logo that stands in
// for it on the public pages can be white, and need not say the title. It is
// never cut: a quiz is published by someone who read all of it. On a
// phone the facts take a row of their own under the title, so they keep the
// whole width.
export const AdminQuizHeadline = ({
  survey,
  slugs,
  status,
  isPublic,
  type,
  versions,
}: AdminQuizHeadlineProps) => {
  const { t } = useLingui();
  const title = survey.name ?? t`Quiz bez tytułu`;
  const orientations = useMemo(
    () => getCatalogueOrientations(survey.orientations),
    [survey],
  );

  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 p-4 md:grid-rows-[auto_auto] md:gap-x-4 md:gap-y-2 md:p-5">
      <span className="flex self-start md:row-span-2 md:self-center">
        <QuizThumbnail
          slug={slugs[0] ?? survey.id}
          name={title}
          colors={survey.orientations.flatMap(({ color }) => color ?? [])}
          orientations={orientations}
        />
      </span>
      <div className="flex min-w-0 items-start gap-1.5 md:self-end">
        <h2 className="min-w-0 font-(family-name:--font-family-poppins) text-base leading-5.5 font-bold wrap-break-word md:text-xl md:leading-6.5">
          {title}
        </h2>
        {type === "OFFICIAL" && <OfficialMark />}
      </div>
      <div className="self-start md:row-span-2 md:self-center">
        <AdminQuizEditorLink surveyId={survey.id} />
      </div>
      <div className="col-span-3 md:col-span-1 md:col-start-2 md:self-start">
        <AdminQuizFacts
          survey={survey}
          slugs={slugs}
          status={status}
          isPublic={isPublic}
          versions={versions}
        />
      </div>
    </div>
  );
};
