import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { SegmentedChoice } from "@/components/shared/SegmentedChoice/SegmentedChoice";
import { TALL_OUTLINED_BUTTON_CLASS_NAME } from "@/constants/button";
import type { SurveyType } from "@/types/admin";
import { toAdminFailureMessage } from "@/utils/admin/toAdminFailureMessage";

import { AdminDialogFailure } from "../../AdminDialogFailure/AdminDialogFailure";
import { QUIZ_TYPE_OPTIONS } from "./AdminQuizType.constants";
import type { AdminQuizTypeProps } from "./AdminQuizType.types";

// Whether the quiz is one of myPolitics or one of the community, in its
// review: a choice saved at once, which waits while it is saved and is only
// shown once the status of the quiz allows no change. Why a save failed shows
// under it; a quiz the save left a draft is sent for review again from there.
export const AdminQuizType = ({
  type,
  isLocked,
  isSaving,
  failure,
  onChange,
  onSendAgain,
}: AdminQuizTypeProps) => {
  const { t, i18n } = useLingui();
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-3">
      <h3 id={headingId} className="text-lg leading-6 font-bold">
        {t`Rodzaj quizu`}
      </h3>
      <div className="max-w-80">
        <SegmentedChoice
          labelledBy={headingId}
          options={QUIZ_TYPE_OPTIONS.map(({ id, label }) => ({
            id,
            label: i18n._(label),
          }))}
          value={type}
          isDisabled={isLocked || isSaving}
          onChange={(id) => onChange(id as SurveyType)}
        />
      </div>
      {failure && failure.kind !== "withdrawn" && (
        <AdminDialogFailure text={i18n._(toAdminFailureMessage(failure))} />
      )}
      {failure?.kind === "withdrawn" && (
        <>
          <AdminDialogFailure
            text={t`Quiz jest teraz szkicem. Wyślij go ponownie do sprawdzenia.`}
          />
          <Button
            type="outlined"
            variant="primary"
            disabled={isSaving}
            onClick={onSendAgain}
            className={`self-start ${TALL_OUTLINED_BUTTON_CLASS_NAME}`}
          >
            {t`Wyślij do sprawdzenia`}
          </Button>
        </>
      )}
    </section>
  );
};
