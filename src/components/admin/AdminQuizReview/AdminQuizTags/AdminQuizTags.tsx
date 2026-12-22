import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { ToggleChip } from "@/components/shared/ToggleChip/ToggleChip";
import { QUIZ_FUNDING_TAG_OPTIONS } from "@/constants/quiz-funding-tags";

import { AdminDialogFailure } from "../../AdminDialogFailure/AdminDialogFailure";
import { AdminQuizSpecialTags } from "./AdminQuizSpecialTags/AdminQuizSpecialTags";
import type { AdminQuizTagsProps } from "./AdminQuizTags.types";
import { toAdminSpecialTags } from "./utils/toAdminSpecialTags";
import { toAdminTagChips } from "./utils/toAdminTagChips";

// The tags of the quiz in its review, in three groups: the topics - every
// topic of the dictionary as a chip that is pressed while the quiz has it,
// then the quiz's tags the dictionary does not know, by their stored text -
// the special tags and the funding tags, each a switch beside its picture. A
// press saves at once; why a save failed shows under the groups.
export const AdminQuizTags = ({
  tags,
  failure,
  heroElsewhere = [],
  onToggle,
}: AdminQuizTagsProps) => {
  const { t, i18n } = useLingui();
  const headingId = useId();

  return (
    <div className="flex flex-col gap-6">
      <section aria-labelledby={headingId} className="flex flex-col gap-3">
        <h3 id={headingId} className="text-lg leading-6 font-bold">
          {t`Tematy`}
        </h3>
        <div
          role="group"
          aria-labelledby={headingId}
          className="flex flex-wrap gap-2"
        >
          {toAdminTagChips(tags).map(
            ({ value, label, isChosen, isDisabled }) => (
              <ToggleChip
                key={value}
                label={label ? i18n._(label) : value}
                isChosen={isChosen}
                isDisabled={isDisabled}
                onClick={() => onToggle(value)}
              />
            ),
          )}
        </div>
      </section>
      <AdminQuizSpecialTags
        heading={t`Tagi specjalne`}
        specialTags={toAdminSpecialTags(tags)}
        heroElsewhere={heroElsewhere}
        onToggle={onToggle}
      />
      <AdminQuizSpecialTags
        heading={t`Finansowanie`}
        specialTags={toAdminSpecialTags(tags, QUIZ_FUNDING_TAG_OPTIONS)}
        onToggle={onToggle}
      />
      {failure && (
        <AdminDialogFailure
          text={t`Nie udało się zapisać tagów. Spróbuj ponownie.`}
        />
      )}
    </div>
  );
};
