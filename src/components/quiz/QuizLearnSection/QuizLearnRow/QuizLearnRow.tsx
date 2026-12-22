import { getArchetypeOrientations } from "../utils/getArchetypeOrientations";
import { useLearnRowCopy } from "../utils/useLearnRowCopy";
import type { QuizLearnRowProps } from "./QuizLearnRow.types";
import { QuizLearnRowIllustration } from "./QuizLearnRowIllustration/QuizLearnRowIllustration";

// One row of the section: the illustration (540 px wide at most, first)
// beside its sentence and a line of explanation from the desktop width up,
// where both fit; stacked below it. Rows alternate their sides on desktop.
export const QuizLearnRow = ({
  kind,
  isReversed,
  survey,
  example,
}: QuizLearnRowProps) => {
  // The results a taker can get from the archetype, and whether they are
  // identities.
  const archetype = getArchetypeOrientations(survey);
  const { title, text } = useLearnRowCopy(
    kind,
    archetype.length,
    archetype.every(({ type }) => type === "identity"),
  );

  return (
    <div
      className={`flex flex-col items-center gap-6 lg:gap-20 ${isReversed ? "lg:flex-row-reverse" : "lg:flex-row"}`}
    >
      <div className="w-full min-w-0 max-w-135 shrink-0 lg:w-135">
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
