import { Button } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";

import { RemoveButton } from "@/components/shared/RemoveButton/RemoveButton";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { PATHS } from "@/constants/paths";

import type { AdminQuizSlugRowProps } from "./AdminQuizSlugRow.types";

// One address of the quiz, in the row of the editor's language list: the
// path - on a phone the slug alone, so the row stays one line - then the
// main-address mark of the first slug or, for every other,
// the quiet action that makes it the main one. Each can be removed. While a
// save runs the actions are faded and do not react.
export const AdminQuizSlugRow = ({
  slug,
  isMain,
  isDisabled,
  onMakeMain,
  onRemove,
}: AdminQuizSlugRowProps) => {
  const { t } = useLingui();
  const path = PATHS.quiz(slug);

  return (
    <li className="flex min-h-12 flex-wrap items-center gap-x-2.5 gap-y-1 rounded-2xl border border-gi-light-gray-dark py-1.5 ps-4 pe-2">
      <span className="min-w-0 text-base leading-5 font-bold wrap-anywhere text-gi-primary">
        <span className="max-sm:sr-only">{PATHS.quiz("")}</span>
        {slug}
      </span>
      <span
        className={`ms-auto flex items-center gap-1 ${isDisabled ? "pointer-events-none opacity-40" : ""}`}
      >
        {isMain ? (
          <span className="pe-2 text-sm leading-4.5 text-gi-primary/50">
            <Trans>główny</Trans>
          </span>
        ) : (
          <Button
            type="ghost"
            variant="primary"
            size="small"
            disabled={isDisabled}
            aria-label={t`Ustaw jako główny: ${path}`}
            onClick={onMakeMain}
            className={`text-sm font-bold ${FOCUS_CLASS_NAME}`}
          >
            <Trans>Ustaw jako główny</Trans>
          </Button>
        )}
        <RemoveButton name={path} onRemove={onRemove} />
      </span>
    </li>
  );
};
