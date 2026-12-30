import { Button } from "@gi-org-pl/athena";
import { Trans } from "@lingui/react/macro";
import { useMemo } from "react";
import { Link } from "react-router";

import { ResultsColumns } from "@/components/results/ResultsColumns/ResultsColumns";
import { ResultsHeader } from "@/components/results/ResultsHeader/ResultsHeader";
import { TALL_BUTTON_CLASS_NAME } from "@/constants/button";
import { NOTICE_CARD_CLASS_NAME } from "@/constants/notice";
import { PATHS } from "@/constants/paths";
import { RESULTS_SHEET_CLASS_NAME } from "@/constants/results";
import { ResultSourceContext } from "@/utils/module-scene/resultSourceContext";

import type { PreviewResultProps } from "./PreviewResult.types";

// The result of a run of "Wypróbuj", drawn by the result screen's own header
// and columns, as a taker would see it - without the comparison tab, which
// needs a stored result. A quiz with nothing to draw - no header and no
// module that can be drawn - says so and leads to the Wyniki tab. The answers
// are the ones the author has just given, so the modules show them.
export const PreviewResult = ({
  draftId,
  survey,
  result: { result, resolved },
}: PreviewResultProps) => {
  const source = useMemo(
    () => ({ survey, result, isOwn: true }),
    [survey, result],
  );

  if (resolved.header === undefined && resolved.modules.length === 0) {
    return (
      <section className={`${NOTICE_CARD_CLASS_NAME} mx-auto max-w-178`}>
        <h2 className="text-xl leading-6.5 font-bold">
          <Trans>Wygląd wyników nie jest jeszcze ustawiony</Trans>
        </h2>
        <p>
          <Trans>Dodaj moduły w zakładce Wyniki, aby zobaczyć tu wynik.</Trans>
        </p>
        <Button
          asChild
          type="primary"
          variant="primary"
          className={TALL_BUTTON_CLASS_NAME}
        >
          <Link to={PATHS.editorDraft(draftId, "results")}>
            <Trans>Przejdź do Wyników</Trans>
          </Link>
        </Button>
      </section>
    );
  }

  return (
    <div className={`${RESULTS_SHEET_CLASS_NAME} mx-auto max-w-178`}>
      {resolved.header && (
        <ResultsHeader {...resolved.header} headingLevel={2} />
      )}
      <ResultSourceContext value={source}>
        <ResultsColumns modules={resolved.modules} />
      </ResultSourceContext>
    </div>
  );
};
