import { Trans } from "@lingui/react/macro";

import { toParagraphs } from "@/utils/rich-text/toParagraphs";

import { AdminQuizAxis } from "./AdminQuizAxis/AdminQuizAxis";
import type { AdminQuizOutlineProps } from "./AdminQuizOutline.types";
import { AdminQuizQuestion } from "./AdminQuizQuestion/AdminQuizQuestion";

// The quiz as a taker meets it, to read before a decision: its description,
// the questions in their order with their answers, and the axes the result
// is drawn on with the orientations at their ends.
export const AdminQuizOutline = ({
  survey,
  description,
}: AdminQuizOutlineProps) => (
  <div className="flex flex-col gap-6">
    {description && (
      <p className="text-base leading-6 wrap-break-word whitespace-pre-line">
        {toParagraphs(description).join("\n\n")}
      </p>
    )}
    <section className="flex flex-col gap-3">
      <h3 className="text-lg leading-6 font-bold">
        <Trans>Pytania ({survey.questions.length})</Trans>
      </h3>
      <ol className="flex flex-col gap-3">
        {survey.questions.map((question, index) => (
          <AdminQuizQuestion
            key={question.id}
            number={index + 1}
            question={question}
          />
        ))}
      </ol>
    </section>
    {survey.axes.length > 0 && (
      <section className="flex flex-col gap-3">
        <h3 className="text-lg leading-6 font-bold">
          <Trans>Osie ({survey.axes.length})</Trans>
        </h3>
        <ul className="flex flex-col gap-3">
          {survey.axes.map((axis) => (
            <AdminQuizAxis
              key={axis.id}
              axis={axis}
              orientations={survey.orientations}
            />
          ))}
        </ul>
      </section>
    )}
  </div>
);
