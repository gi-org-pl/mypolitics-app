import { Input } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import { QUIZ_TITLE_MAX_LENGTH } from "@/constants/quiz-draft";
import type { StartTitleFieldProps } from "./StartTitleField.types";

// The title of the new quiz, with the label above the field. It may stay
// empty: the editor then lists the title under "Do uzupełnienia".
export const StartTitleField = ({
  value,
  onChange,
  isCopy = false,
}: StartTitleFieldProps) => {
  const { t } = useLingui();

  return (
    <Input
      label={isCopy ? t`Tytuł nowego quizu` : t`Tytuł quizu`}
      value={value}
      maxLength={QUIZ_TITLE_MAX_LENGTH}
      autoComplete="off"
      onChange={onChange}
    />
  );
};
