import { useLingui } from "@lingui/react/macro";

import { ModuleWrapper } from "@/components/shared/ModuleWrapper/ModuleWrapper";
import type { ClosestResultsProps } from "./ClosestResults.types";
import { ClosestRow } from "./ClosestRow/ClosestRow";
import { toClosestGroups } from "./utils/toClosestGroups";

// The result each person of a comparison is closest to, as the header of
// their own result names it: one row per orientation with everyone who is
// closest to it, so that people who land on the same orientation stand
// together.
export const ClosestResults = ({ people }: ClosestResultsProps) => {
  const { t } = useLingui();

  return (
    <ModuleWrapper title={t`Najbliższy wynik`} ariaLabel={t`Najbliższy wynik`}>
      <ul className="flex w-full min-w-0 flex-col gap-4">
        {toClosestGroups(people).map((group) => (
          <ClosestRow key={group.orientation?.id ?? "none"} group={group} />
        ))}
      </ul>
    </ModuleWrapper>
  );
};
