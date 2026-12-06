import { Trans, useLingui } from "@lingui/react/macro";
import { useId, useState } from "react";

import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";
import { StartQuestionOption } from "./StartQuestionOption/StartQuestionOption";
import type { StartQuestionPickProps } from "./StartQuestionPick.types";
import { togglePicked } from "./utils/togglePicked";

// The line under "Pytania": how many of the source's questions are picked,
// and "zmień", which opens the list of its questions to tick.
export const StartQuestionPick = ({
  source,
  questionIds,
  onChange,
}: StartQuestionPickProps) => {
  const { t } = useLingui();
  const [isOpen, setIsOpen] = useState(false);
  const listId = useId();
  const lang = source.languages.default;
  const allIds = source.questions.map(({ id }) => id);
  const picked = questionIds.length;
  const total = allIds.length;

  return (
    <div className="flex flex-col gap-2 pl-10.5">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={isOpen ? listId : undefined}
        onClick={() => setIsOpen((open) => !open)}
        className={`self-start rounded-sm text-sm leading-4.5 font-bold text-gi-primary underline ${FOCUS_CLASS_NAME}`}
      >
        {isOpen ? (
          <Trans>
            Wybrano {picked} z {total} · zwiń
          </Trans>
        ) : (
          <Trans>
            Wybrano {picked} z {total} · zmień
          </Trans>
        )}
      </button>
      {isOpen && (
        <ul id={listId} className="flex flex-col gap-1">
          {source.questions.map(({ id, copies }) => (
            <StartQuestionOption
              key={id}
              text={
                readCopy(copies, "text", lang, lang)?.trim() ||
                t`Pytanie bez treści`
              }
              isChecked={questionIds.includes(id)}
              onToggle={() => onChange(togglePicked(allIds, questionIds, id))}
            />
          ))}
        </ul>
      )}
    </div>
  );
};
