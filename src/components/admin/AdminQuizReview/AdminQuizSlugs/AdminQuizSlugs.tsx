import { useLingui } from "@lingui/react/macro";
import { useId, useRef } from "react";

import { moveItem } from "@/utils/array/moveItem";
import { withoutValue } from "@/utils/array/withoutValue";
import { toQuizSlug } from "@/utils/quiz-slugs/toQuizSlug";

import { AdminDialogFailure } from "../../AdminDialogFailure/AdminDialogFailure";
import { AdminQuizSlugAdd } from "./AdminQuizSlugAdd/AdminQuizSlugAdd";
import { AdminQuizSlugRow } from "./AdminQuizSlugRow/AdminQuizSlugRow";
import type { AdminQuizSlugsProps } from "./AdminQuizSlugs.types";
import { toSlugsFailureMessage } from "./utils/toSlugsFailureMessage";

// The addresses of the quiz in its review, under the topics: its slugs, the
// main one - the one links use - first, each removable and every other one
// made the main one with a press; then the field that adds one, which starts
// with the title as a slug while the quiz has none. Every step saves the
// whole list at once; why a save failed shows under the field. The action
// pressed on a row goes away with it or stops reacting, so the focus moves to
// the section.
export const AdminQuizSlugs = ({
  title,
  slugs,
  isSaving,
  failure,
  onChange,
}: AdminQuizSlugsProps) => {
  const { t, i18n } = useLingui();
  const headingId = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const proposal = slugs.length === 0 && title ? toQuizSlug(title) : "";

  const changeRows = (next: string[]) => {
    sectionRef.current?.focus({ preventScroll: true });
    void onChange(next);
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      tabIndex={-1}
      className="flex flex-col gap-3 outline-none"
    >
      <h3 id={headingId} className="text-lg leading-6 font-bold">
        {t`Adresy`}
      </h3>
      {slugs.length > 0 && (
        <ul aria-labelledby={headingId} className="flex flex-col gap-2">
          {slugs.map((slug, index) => (
            <AdminQuizSlugRow
              key={slug}
              slug={slug}
              isMain={index === 0}
              isDisabled={isSaving}
              onMakeMain={() => changeRows(moveItem(slugs, slug, -index))}
              onRemove={() => changeRows(withoutValue(slugs, slug))}
            />
          ))}
        </ul>
      )}
      <AdminQuizSlugAdd
        key={proposal}
        slugs={slugs}
        proposal={proposal}
        isSaving={isSaving}
        onAdd={(slug) => onChange([...slugs, slug])}
      />
      {failure && (
        <AdminDialogFailure text={i18n._(toSlugsFailureMessage(failure))} />
      )}
    </section>
  );
};
