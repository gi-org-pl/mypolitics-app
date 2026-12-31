import { Trans } from "@lingui/react/macro";

import { SkeletonShape } from "@/components/shared/SkeletonShape/SkeletonShape";

// The survey of a study is being read again, after a reload of the page in the
// middle of it: a still placeholder where its card and its answers stand.
export const SurveyQuestionnaireProbeLoading = () => (
  <div role="status" className="flex w-full flex-col gap-4">
    <span className="sr-only">
      <Trans>Wczytywanie badania</Trans>
    </span>
    <SkeletonShape tone="light" className="h-40 w-full rounded-2xl" />
    <SkeletonShape tone="light" className="h-14 w-full rounded-3xl" />
  </div>
);
