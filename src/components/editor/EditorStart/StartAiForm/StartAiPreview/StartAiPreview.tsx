import { Trans, useLingui } from "@lingui/react/macro";
import { useMemo } from "react";

import { OrientationPill } from "@/components/shared/OrientationPill/OrientationPill";

import type { StartAiPreviewProps } from "./StartAiPreview.types";
import { StartAiPreviewPart } from "./StartAiPreviewPart/StartAiPreviewPart";
import { StartAiPreviewSkipped } from "./StartAiPreviewSkipped/StartAiPreviewSkipped";
import { toAiPreview } from "./utils/toAiPreview";

// What the new draft will hold, as the editor shows it: the title, the
// orientations as the pills of the editor, the first questions, and the
// result modules by name - and how many settings were left out.
export const StartAiPreview = ({ draft, skipped }: StartAiPreviewProps) => {
  const { i18n, t } = useLingui();
  const preview = useMemo(() => toAiPreview(draft, i18n), [draft, i18n]);
  const { moreOrientations, moreQuestions } = preview;

  return (
    <section
      aria-label={t`Podgląd quizu z odpowiedzi AI`}
      className="flex flex-col gap-4 rounded-2xl border border-gi-dark-ash p-4"
    >
      <h3 className="text-base leading-5 font-bold wrap-break-word text-gi-primary">
        {preview.title ?? <Trans>Quiz bez tytułu</Trans>}
      </h3>
      <StartAiPreviewPart
        name={t`Orientacje`}
        isEmpty={preview.orientations.length === 0}
        more={moreOrientations ? t`i jeszcze ${moreOrientations}` : undefined}
      >
        <ul className="flex flex-wrap gap-2">
          {preview.orientations.map((orientation) => (
            <li key={orientation.id} className="max-w-full">
              <OrientationPill orientation={orientation} variant="readOnly" />
            </li>
          ))}
        </ul>
      </StartAiPreviewPart>
      <StartAiPreviewPart
        name={t`Pytania`}
        isEmpty={preview.questions.length === 0}
        more={moreQuestions ? t`i jeszcze ${moreQuestions}` : undefined}
      >
        <ol className="flex list-inside list-decimal flex-col gap-1 text-base leading-5 text-gi-primary">
          {preview.questions.map((text, index) => (
            <li key={index} className="wrap-break-word">
              {text || t`Pytanie bez treści`}
            </li>
          ))}
        </ol>
      </StartAiPreviewPart>
      <StartAiPreviewPart
        name={t`Wyniki`}
        isEmpty={preview.modules.length === 0}
      >
        <ul className="flex flex-wrap gap-2">
          {preview.modules.map((name, index) => (
            <li
              key={index}
              className="flex h-6 items-center rounded-full bg-gi-ash px-2.5 text-sm leading-4.5 font-bold text-gi-primary"
            >
              {name}
            </li>
          ))}
        </ul>
      </StartAiPreviewPart>
      <StartAiPreviewSkipped count={skipped} />
    </section>
  );
};
