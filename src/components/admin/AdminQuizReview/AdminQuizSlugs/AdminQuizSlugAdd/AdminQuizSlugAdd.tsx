import { Button, Input } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import plusIcon from "@/assets/icons/plus.svg";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { QUIZ_SLUG_MAX_LENGTH } from "@/constants/quiz-slugs";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { AdminQuizSlugAddProps } from "./AdminQuizSlugAdd.types";
import { useSlugAddField } from "./utils/useSlugAddField";

// The field that adds an address to the quiz: the path of the quiz pages
// before it, the text in lower case as it is typed, and what keeps the
// slug from being added (the API's rules, a quiz of the app, a slug the quiz
// has, the limit) under it while there is text. The button, as tall as the
// field and level with it beside it, a plus alone on a phone, adds it; once the API keeps it the
// field is emptied, and when the API refuses it the text stays to be
// corrected. It starts empty: text that looks entered is not saved yet.
export const AdminQuizSlugAdd = (props: AdminQuizSlugAddProps) => {
  const { t, i18n } = useLingui();
  const field = useSlugAddField(props);

  return (
    <form noValidate className="flex items-start gap-2" onSubmit={field.submit}>
      <div className="min-w-0 flex-1">
        <Input
          label={t`Nowy adres`}
          prefix="/quizzes/"
          value={field.value}
          maxLength={QUIZ_SLUG_MAX_LENGTH * 2}
          autoComplete="off"
          spellCheck={false}
          isError={field.problemMessage !== undefined}
          errorText={field.problemMessage && i18n._(field.problemMessage)}
          onChange={field.change}
        />
      </div>
      <Button
        type="outlined"
        variant="primary"
        htmlType="submit"
        disabled={field.problem !== undefined || props.isSaving}
        isLoading={props.isSaving}
        title={t`Dodaj adres`}
        className={`mt-6.5 h-11 shrink-0 font-bold max-sm:w-11 max-sm:px-0 ${FOCUS_CLASS_NAME}`}
      >
        <span
          aria-hidden="true"
          className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain sm:hidden`}
          style={getIconMaskStyle(plusIcon)}
        />
        <span className="max-sm:sr-only">{t`Dodaj adres`}</span>
      </Button>
    </form>
  );
};
