import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { ToggleChip } from "@/components/shared/ToggleChip/ToggleChip";

import { AdminDialogFailure } from "../../AdminDialogFailure/AdminDialogFailure";
import type { AdminQuizTagsProps } from "./AdminQuizTags.types";
import { toAdminTagChips } from "./utils/toAdminTagChips";

// The topics of the quiz in its review: every tag of the dictionary as a
// chip that is pressed while the quiz has it, then the quiz's tags the
// dictionary does not know, by their stored text. A press saves at once;
// why a save failed shows under the chips.
export const AdminQuizTags = ({
  tags,
  failure,
  onToggle,
}: AdminQuizTagsProps) => {
  const { t, i18n } = useLingui();
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-3">
      <h3 id={headingId} className="text-lg leading-6 font-bold">
        {t`Tematy`}
      </h3>
      <div
        role="group"
        aria-labelledby={headingId}
        className="flex flex-wrap gap-2"
      >
        {toAdminTagChips(tags).map(({ value, label, isChosen, isDisabled }) => (
          <ToggleChip
            key={value}
            label={label ? i18n._(label) : value}
            isChosen={isChosen}
            isDisabled={isDisabled}
            onClick={() => onToggle(value)}
          />
        ))}
      </div>
      {failure && (
        <AdminDialogFailure
          text={t`Nie udało się zapisać tematów. Spróbuj ponownie.`}
        />
      )}
    </section>
  );
};
