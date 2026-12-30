import { Trans, useLingui } from "@lingui/react/macro";
import { useMemo, useRef } from "react";

import { QuizBackground } from "@/components/quiz/QuizBackground/QuizBackground";
import { HorizontalBarChartRows } from "@/components/results/HorizontalBarChartRows/HorizontalBarChartRows";
import { SurveyCheckpointStatsChart } from "@/components/survey/SurveyCheckpointStats/SurveyCheckpointStatsChart/SurveyCheckpointStatsChart";

import { SAMPLE_ANSWERS, SAMPLE_QUESTION_INDEX } from "./ReportSheet.constants";
import type { ReportSheetProps } from "./ReportSheet.types";
import { getSampleRanking } from "./utils/getSampleRanking";

// A sheet of the report, marked as an example: the results of everyone put
// together, never those of one person - how often each result came up, and
// the question that divided people most.
export const ReportSheet = ({ quiz: { spec, survey } }: ReportSheetProps) => {
  const { t } = useLingui();
  const titleRef = useRef<HTMLDivElement>(null);
  const ranking = useMemo(() => getSampleRanking(survey), [survey]);
  const colors = useMemo(
    () => survey.orientations.map(({ color }) => color),
    [survey],
  );
  const { for: agreed, against, noAnswer } = SAMPLE_ANSWERS;
  const names = {
    for: t`Zgadzam się ${agreed}%`,
    against: t`Nie zgadzam się ${against}%`,
    noAnswer: t`Nie mam zdania ${noAnswer}%`,
  };

  return (
    <figure
      aria-label={t`Przykładowy raport`}
      className="flex min-w-0 flex-col overflow-hidden rounded-t-2xl bg-white text-gi-primary"
    >
      <div className="relative flex items-start justify-between gap-4 overflow-hidden px-4 py-5 text-white md:px-8 md:py-6">
        <QuizBackground
          slug={spec.slug}
          colors={colors}
          mode="dark"
          textRef={titleRef}
        />
        <div ref={titleRef} className="relative flex min-w-0 flex-col gap-1">
          <p className="text-sm leading-4.5">
            <Trans>Raport</Trans>
          </p>
          <p className="font-(family-name:--font-family-poppins) text-xl leading-7 font-bold text-balance md:text-2xl md:leading-8">
            {spec.title}
          </p>
        </div>
        <p className="relative shrink-0 rounded-full bg-white px-3 py-1.5 text-sm leading-4 font-bold text-gi-primary">
          <Trans>Przykład</Trans>
        </p>
      </div>
      <div className="flex flex-col gap-6 px-4 pt-5 pb-6 md:px-8 md:pt-6 md:pb-8">
        <div className="flex flex-col gap-3">
          <h3 className="text-base leading-5 font-bold">
            <Trans>Najczęstsze wyniki</Trans>
          </h3>
          <ol className="relative flex flex-col gap-2">
            <HorizontalBarChartRows ranking={ranking} hasDetails={false} />
          </ol>
        </div>
        <div className="flex flex-col gap-4 border-t border-gi-dark-ash pt-5">
          <div className="flex flex-col gap-1">
            <h3 className="text-base leading-5 font-bold">
              <Trans>To pytanie podzieliło najbardziej</Trans>
            </h3>
            <p className="text-base leading-5.5">
              {spec.questions?.[SAMPLE_QUESTION_INDEX]?.text}
            </p>
          </div>
          <div className="flex *:justify-start">
            <SurveyCheckpointStatsChart
              counts={SAMPLE_ANSWERS}
              description={Object.values(names).join(", ")}
              names={names}
            />
          </div>
        </div>
      </div>
    </figure>
  );
};
