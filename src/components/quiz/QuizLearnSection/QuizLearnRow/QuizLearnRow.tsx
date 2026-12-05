import { useLearnRowCopy } from "../utils/useLearnRowCopy";
import type { QuizLearnRowProps } from "./QuizLearnRow.types";
import { QuizLearnRowIllustration } from "./QuizLearnRowIllustration/QuizLearnRowIllustration";

// One row of the section: the illustration (540 px wide from the tablet up,
// full width on a phone, first) beside its sentence and a line of
// explanation. Rows alternate their sides from the tablet up.
export const QuizLearnRow = ({
  kind,
  isReversed,
  survey,
  example,
}: QuizLearnRowProps) => {
  const identityCount = survey.orientations.filter(
    ({ type }) => type === "identity",
  ).length;
  const { title, text } = useLearnRowCopy(kind, identityCount);

  return (
    <div
      className={`flex flex-col items-center gap-6 md:gap-20 ${isReversed ? "md:flex-row-reverse" : "md:flex-row"}`}
    >
      <div className="w-full min-w-0 shrink-0 md:w-135">
        <QuizLearnRowIllustration
          kind={kind}
          survey={survey}
          example={example}
        />
      </div>
      <div className="flex w-full min-w-0 flex-col gap-3">
        <p className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-gi-primary md:text-[32px] md:leading-10">
          {title}
        </p>
        <p className="text-lg leading-[26px] text-gi-primary">{text}</p>
      </div>
    </div>
  );
};
