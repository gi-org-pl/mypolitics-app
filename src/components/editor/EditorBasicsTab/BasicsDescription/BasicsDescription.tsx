import { useLingui } from "@lingui/react/macro";

import { RichTextField } from "@/components/editor/RichTextField/RichTextField";
import { useEditorDraft } from "@/utils/editor/useEditorDraft";
import { readCopy } from "@/utils/quiz-draft/keys/readCopy";
import { setCopyValue } from "@/utils/quiz-draft/operations/setCopyValue";

// Opis: the quiz's description, formatted as the author sees it.
export const BasicsDescription = () => {
  const { t } = useLingui();
  const { draft, apply } = useEditorDraft();
  const lang = draft.languages.default;

  return (
    <section
      aria-label={t`Opis`}
      className="flex w-full flex-col gap-4 rounded-2xl bg-white p-4"
    >
      <h2 className="flex min-h-8 items-center text-base leading-5 font-bold text-gi-primary">{t`Opis`}</h2>
      <RichTextField
        label={t`Opis`}
        value={readCopy(draft.copies, "description", lang, lang) ?? ""}
        onChange={(markdown) =>
          apply((each) =>
            setCopyValue(
              each,
              { entity: "quiz" },
              "description",
              lang,
              markdown,
            ),
          )
        }
      />
    </section>
  );
};
