import { Plural, useLingui } from "@lingui/react/macro";

import { readCopy } from "@/utils/quiz-draft/keys/readCopy";

import type { ReplaceContentVersionProps } from "./ReplaceContentVersion.types";

// One side of the comparison: which one it is, the title in its default
// language, and how many questions and orientations it has.
export const ReplaceContentVersion = ({
  label,
  draft,
}: ReplaceContentVersionProps) => {
  const { t } = useLingui();
  const language = draft.languages.default;
  const title = readCopy(draft.copies, "title", language, language)?.trim();

  return (
    <div className="flex flex-col gap-0.5 rounded-2xl border border-gi-light-gray-dark px-4 py-3 wrap-anywhere">
      <p>{label}</p>
      <p className="text-base leading-5 font-bold text-gi-primary">
        {title || t`Bez tytułu`}
      </p>
      <p>
        <Plural
          value={draft.questions.length}
          one="# pytanie"
          few="# pytania"
          many="# pytań"
          other="# pytania"
        />
        {", "}
        <Plural
          value={draft.orientations.length}
          one="# orientacja"
          few="# orientacje"
          many="# orientacji"
          other="# orientacji"
        />
      </p>
    </div>
  );
};
