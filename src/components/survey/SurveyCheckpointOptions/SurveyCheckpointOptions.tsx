import { getAnswerShortcut } from "@/utils/survey/shortcuts/getAnswerShortcut";
import { useAnswerShortcuts } from "@/utils/survey/shortcuts/useAnswerShortcuts";

import type { SurveyCheckpointOptionsProps } from "./SurveyCheckpointOptions.types";
import { SurveyCheckpointOptionsRow } from "./SurveyCheckpointOptionsRow/SurveyCheckpointOptionsRow";
import { useFirstSelection } from "./utils/useFirstSelection";

// The rows a puzzle offers for a guess: a group named by the statement they
// answer, with one button per orientation, in the order given. The first row
// that is activated is the choice, and nothing after it counts. The group
// knows nothing about cards or about which row is correct, and it has no look
// for a row that was chosen, right or wrong: the card that shows it takes the
// rows away after the choice.
//
// It is what a puzzle hands to the `options` of the checkpoint frame. With no
// option it draws nothing. Keys 1-9 choose the rows in their order, and the
// numbers show while Ctrl or Meta is held (`useAnswerShortcuts`).
export const SurveyCheckpointOptions = ({
  label,
  options,
  onSelect,
}: SurveyCheckpointOptionsProps) => {
  const select = useFirstSelection(onSelect);
  const { listRef, isHintShown } = useAnswerShortcuts<HTMLDivElement>();

  if (options.length === 0) return null;

  return (
    <div
      ref={listRef}
      role="group"
      aria-label={label}
      className="flex w-full min-w-0 flex-col gap-2"
    >
      {options.map((orientation, index) => (
        <SurveyCheckpointOptionsRow
          key={orientation.id}
          orientation={orientation}
          shortcut={getAnswerShortcut(index)}
          isShortcutShown={isHintShown}
          onSelect={select}
        />
      ))}
    </div>
  );
};
