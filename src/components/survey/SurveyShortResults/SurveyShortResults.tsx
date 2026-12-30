import { useLingui } from "@lingui/react/macro";
import { useCallback, useRef, useState } from "react";

import { ShortResultsCard } from "@/components/results/ShortResultsCard/ShortResultsCard";
import { ErrorBoundary } from "@/components/shared/ErrorBoundary/ErrorBoundary";
import { SurveyResultActions } from "@/components/survey/SurveyResultActions/SurveyResultActions";
import { SurveyResultField } from "@/components/survey/SurveyResultField/SurveyResultField";
import { SurveyResultMessage } from "@/components/survey/SurveyResultMessage/SurveyResultMessage";
import { useCardDownload } from "@/utils/short-results/useCardDownload";

import { ShortResultsPicture } from "./ShortResultsPicture/ShortResultsPicture";
import type { SurveyShortResultsProps } from "./SurveyShortResults.types";

// The end of a quiz: the short card of the result, and under it the way to the
// full result and the download of the card as a picture. Whatever goes wrong
// with the card - it cannot be read, drawn or downloaded - the full result
// stays one press away.
export const SurveyShortResults = ({
  results,
  hasFailed = false,
  quizName,
  background,
  tags,
  fileName,
  onRetry,
  onSeeResults,
}: SurveyShortResultsProps) => {
  const { t } = useLingui();
  const [isBroken, setIsBroken] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  // The code that draws pictures is fetched with the first download, not with
  // the quiz.
  const drawCard = useCallback(async () => {
    const { renderNodeToPng } = await import(
      "@/utils/node-image/renderNodeToPng"
    );

    if (!cardRef.current) throw new Error("The card is not on screen");

    return renderNodeToPng(cardRef.current);
  }, []);
  const { isDownloading, hasDownloadFailed, download } = useCardDownload(
    drawCard,
    fileName,
  );
  const hasNoCard = hasFailed || isBroken;
  const isLoading = !hasNoCard && !results;

  const retry = () => {
    setIsBroken(false);
    onRetry();
  };

  return (
    <div className="flex w-full min-w-0 flex-col items-center gap-4">
      <p role="status" className="sr-only">
        {isLoading && t`Wczytujemy skrócone wyniki`}
      </p>
      {results && !hasNoCard ? (
        <ErrorBoundary onError={() => setIsBroken(true)}>
          <ShortResultsPicture>
            <ShortResultsCard
              ref={cardRef}
              results={results}
              quizName={quizName}
              background={background}
              tags={tags}
            />
          </ShortResultsPicture>
        </ErrorBoundary>
      ) : (
        <SurveyResultField isMoving={isLoading}>
          {hasNoCard && (
            <SurveyResultMessage
              text={t`Nie udało się wczytać skróconych wyników. Pełne wyniki są gotowe.`}
              actionLabel={t`Spróbuj ponownie`}
              onAction={retry}
            />
          )}
        </SurveyResultField>
      )}
      {hasDownloadFailed && (
        <p
          role="alert"
          className="text-center text-sm leading-5 font-bold text-gi-red"
        >
          {t`Nie udało się pobrać obrazka. Spróbuj ponownie.`}
        </p>
      )}
      <SurveyResultActions
        onSeeResults={onSeeResults}
        onDownload={results && !hasNoCard ? download : undefined}
        isDownloading={isDownloading}
      />
    </div>
  );
};
