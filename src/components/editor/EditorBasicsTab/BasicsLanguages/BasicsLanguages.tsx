import { useLingui } from "@lingui/react/macro";

import { LanguagesSection } from "@/components/editor/LanguagesSection/LanguagesSection";
import { GlossaryTerm } from "@/components/shared/GlossaryTerm/GlossaryTerm";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import { addLanguage } from "@/utils/quiz-draft/operations/addLanguage";
import { removeLanguage } from "@/utils/quiz-draft/operations/removeLanguage";

// Języki: the languages of the quiz; a removed one takes its texts along.
export const BasicsLanguages = () => {
  const { t } = useLingui();
  const { draft, apply } = useEditorDraft();

  return (
    <LanguagesSection
      languages={draft.languages}
      title={<GlossaryTerm entryId="quiz-languages">{t`Języki`}</GlossaryTerm>}
      onAdd={(code) => apply((each) => addLanguage(each, code))}
      onRemove={(code) => apply((each) => removeLanguage(each, code))}
    />
  );
};
