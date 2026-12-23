import { useLingui } from "@lingui/react/macro";
import { useRef } from "react";

import { SlideConfirmModal } from "@/components/shared/SlideConfirmModal/SlideConfirmModal";
import { QUIZ_LANGUAGES } from "@/constants/quiz-languages";
import { useRemovalFocus } from "@/utils/dom/useRemovalFocus";
import { useDeleteConfirmation } from "@/utils/editor/useDeleteConfirmation";
import { getLanguageName } from "@/utils/language/getLanguageName";
import { LanguageAdd } from "./LanguageAdd/LanguageAdd";
import { LanguageRow } from "./LanguageRow/LanguageRow";
import type { LanguagesSectionProps } from "./LanguagesSection.types";

// The languages section of the basics tab: every language of the quiz, the
// default one marked as the main one, and the add action with the languages
// the quiz does not have yet. A language other than the default one can be
// removed, after the shared confirmation, since its texts go with it. The
// editor edits the default language only; the texts of the others fall back
// to it. A removed language leaves the focus to the section.
export const LanguagesSection = ({
  languages,
  title,
  onAdd,
  onRemove,
}: LanguagesSectionProps) => {
  const { t, i18n } = useLingui();
  const sectionRef = useRef<HTMLElement>(null);
  const removalFocus = useRemovalFocus(
    languages.supported,
    () => sectionRef.current,
  );
  const removal = useDeleteConfirmation((code) => {
    removalFocus.expect(code);
    onRemove(code);
  });
  const addable = Object.keys(QUIZ_LANGUAGES).filter(
    (code) => !languages.supported.includes(code),
  );
  const removedName = getLanguageName(removal.pending ?? "", i18n.locale);

  return (
    <section
      ref={sectionRef}
      aria-label={t`Języki`}
      className="flex w-full flex-col gap-3 rounded-2xl bg-white p-4"
    >
      <header className="flex min-h-8 items-center gap-2">
        <h2 className="text-base leading-5 font-bold text-gi-primary">
          {title ?? t`Języki`}
        </h2>
      </header>
      <ul className="flex flex-col gap-3">
        {languages.supported.map((code) => (
          <LanguageRow
            key={code}
            code={code}
            isDefault={code === languages.default}
            onRemove={() => removal.ask(code)}
          />
        ))}
      </ul>
      {addable.length > 0 && <LanguageAdd codes={addable} onAdd={onAdd} />}
      <SlideConfirmModal
        isOpen={removal.pending !== null}
        title={t`Usunąć język „${removedName}”?`}
        description={t`Zniknie razem ze wszystkimi tekstami quizu w tym języku.`}
        onConfirm={removal.confirm}
        onCancel={removal.cancel}
      />
    </section>
  );
};
