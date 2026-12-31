import { Trans } from "@lingui/react/macro";

import { MyQuizStatus } from "@/components/editor/MyQuizStatus/MyQuizStatus";

import type { MyQuizLiveVersionProps } from "./MyQuizLiveVersion.types";

// The earlier version of a quiz that people take while a newer one is in
// front of it.
export const MyQuizLiveVersion = ({
  status,
  number,
}: MyQuizLiveVersionProps) => (
  <div className="flex min-w-0 flex-wrap items-center gap-x-2 text-sm leading-4.5">
    <span className="shrink-0 font-bold text-gi-primary">
      <Trans>Wersja {number}</Trans>
    </span>
    <MyQuizStatus status={status} isOnDevice={false} layout="row" />
  </div>
);
