import { Trans, useLingui } from "@lingui/react/macro";

import { COPY_PARTS } from "../../EditorStart.constants";
import { StartCopyPartRow } from "./StartCopyPartRow/StartCopyPartRow";
import { COPY_PART_NAMES } from "./StartCopyParts.constants";
import type { StartCopyPartsProps } from "./StartCopyParts.types";
import { StartQuestionPick } from "./StartQuestionPick/StartQuestionPick";

// "Co skopiować?": a tick per part of the source with how many it has, and,
// under "Pytania" while it is ticked, the line that picks the questions.
export const StartCopyParts = ({
  source,
  choice,
  onTogglePart,
  onPickQuestions,
}: StartCopyPartsProps) => {
  const { i18n } = useLingui();

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-1.5 text-sm leading-5 font-medium text-gi-primary">
        <Trans>Co skopiować?</Trans>
      </legend>
      {COPY_PARTS.map((part) => (
        <StartCopyPartRow
          key={part}
          name={i18n._(COPY_PART_NAMES[part])}
          count={part === "description" ? undefined : source[part].length}
          isChecked={choice.parts.has(part)}
          onToggle={() => onTogglePart(part)}
        >
          {part === "questions" &&
            choice.parts.has(part) &&
            source.questions.length > 0 && (
              <StartQuestionPick
                source={source}
                questionIds={choice.questionIds}
                onChange={onPickQuestions}
              />
            )}
        </StartCopyPartRow>
      ))}
    </fieldset>
  );
};
