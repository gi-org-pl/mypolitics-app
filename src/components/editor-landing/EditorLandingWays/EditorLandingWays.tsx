import { Trans } from "@lingui/react/macro";
import { Suspense, useId } from "react";

import { StartModeCard } from "@/components/editor/EditorStart/StartModeChoice/StartModeCard/StartModeCard";
import { ErrorBoundary } from "@/components/shared/ErrorBoundary/ErrorBoundary";
import { useIsNearViewOnce } from "@/utils/dom/useIsNearViewOnce";

import {
  BUILD_WAYS,
  LazyBuildStage,
  STILL_CLASS_NAME,
} from "./EditorLandingWays.constants";
import type { EditorLandingWaysProps } from "./EditorLandingWays.types";
import { useQuizBuild } from "./utils/useQuizBuild";

// How a quiz is made: the editor's two ways to start, an AI assistant first,
// over one quiz that the visitor puts together. Both ways end in the same
// quiz, whose pieces are the editor's own and stay live.
export const EditorLandingWays = ({
  quiz,
  onStart,
}: EditorLandingWaysProps) => {
  const headingId = useId();
  const groupName = useId();
  const [stageRef, isNear] = useIsNearViewOnce<HTMLDivElement>();
  const build = useQuizBuild(quiz.draft);

  return (
    <section
      aria-labelledby={headingId}
      className="flex w-full flex-col gap-4 rounded-4xl bg-gi-ash p-4 md:gap-6 md:p-8 lg:px-12 lg:py-10"
    >
      <h2
        id={headingId}
        className="font-(family-name:--font-family-poppins) text-[28px] leading-9 font-bold text-balance text-gi-primary md:text-[40px] md:leading-12"
      >
        <Trans>Z pomocą AI albo od zera</Trans>
      </h2>
      <fieldset className="grid gap-3 md:grid-cols-2 md:gap-6">
        <legend className="sr-only">
          <Trans>Jak chcesz zacząć?</Trans>
        </legend>
        {BUILD_WAYS.map((way) => (
          <StartModeCard
            key={way}
            mode={way}
            groupName={groupName}
            isChecked={way === build.way}
            onSelect={() => build.pick(way)}
            isRow
          />
        ))}
      </fieldset>
      <div
        ref={stageRef}
        className={`flex min-h-274 w-full rounded-3xl bg-white lg:min-h-150 ${build.isStill ? STILL_CLASS_NAME : ""}`}
      >
        {isNear && (
          <ErrorBoundary>
            <Suspense fallback={null}>
              <LazyBuildStage
                slug={quiz.spec.slug}
                build={build}
                onStart={onStart}
              />
            </Suspense>
          </ErrorBoundary>
        )}
      </div>
    </section>
  );
};
