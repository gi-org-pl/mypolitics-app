import { Button, TextArea } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { CopyOutcome } from "@/types/common";
import { useCopyText } from "@/utils/dom/useCopyText";
import { toAnswersJson } from "@/utils/survey/debug/toAnswersJson";

import type { SurveyDebugAnswersProps } from "./SurveyDebugAnswers.types";
import { useAnswersImport } from "./utils/useAnswersImport";

const JSON_INDENT = 2;

// The answers of the session as JSON - copied out, or pasted in and loaded,
// fitted to the quiz as a restored session is - and the hand-in the session
// would send now, exactly as the API would get it.
export const SurveyDebugAnswers = ({
  survey,
  session,
  input,
  onLoad,
}: SurveyDebugAnswersProps) => {
  const { t } = useLingui();
  const headingId = useId();
  const { outcome, copy } = useCopyText(toAnswersJson(survey, session));
  const answersImport = useAnswersImport(onLoad);

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-3">
      <h3 id={headingId} className="font-bold text-base">
        <Trans>Odpowiedzi jako JSON</Trans>
      </h3>
      <div className="flex flex-wrap items-center gap-2">
        <Button type="outlined" variant="primary" size="small" onClick={copy}>
          <Trans>Kopiuj odpowiedzi</Trans>
        </Button>
        <span role="status" className="text-gi-gray">
          {outcome === CopyOutcome.Copied && <Trans>Skopiowano.</Trans>}
          {outcome === CopyOutcome.Failed && (
            <Trans>Nie udało się skopiować.</Trans>
          )}
        </span>
      </div>
      {/* Athena prints the label of a text area as a paragraph that is not
          tied to the field, so the field is named on its own as well, and
          gives the field a fixed width, which the panel replaces with its own. */}
      <TextArea
        label={t`Wklej odpowiedzi`}
        aria-label={t`Wklej odpowiedzi`}
        value={answersImport.text}
        onChange={answersImport.setText}
        isError={answersImport.isInvalid}
        errorText={t`To nie są odpowiedzi w formacie JSON.`}
        className="h-24 w-full"
      />
      <Button
        type="outlined"
        variant="primary"
        size="small"
        disabled={answersImport.text.trim() === ""}
        onClick={answersImport.load}
      >
        <Trans>Wczytaj odpowiedzi</Trans>
      </Button>
      <details className="rounded-xl bg-gi-ash p-2">
        <summary className="cursor-pointer font-bold underline-offset-2 hover:underline">
          <Trans>Dane do wysłania</Trans>
        </summary>
        <pre className="mt-2 max-h-60 overflow-auto text-xs">
          {JSON.stringify(input, null, JSON_INDENT)}
        </pre>
      </details>
    </section>
  );
};
