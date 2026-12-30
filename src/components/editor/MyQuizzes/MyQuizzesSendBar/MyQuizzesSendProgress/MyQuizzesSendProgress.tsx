import { Trans } from "@lingui/react/macro";

import { FILL_CLASS_NAME } from "@/constants/motion";

import type { MyQuizzesSendProgressProps } from "./MyQuizzesSendProgress.types";

// Which quiz of the batch is on its way, and a line filled by those that are
// done.
export const MyQuizzesSendProgress = ({
  progress,
}: MyQuizzesSendProgressProps) => (
  <div className="flex h-12 w-full flex-col justify-center gap-2 text-gi-primary">
    <p className="text-sm leading-5 font-bold">
      <Trans>
        Wysyłanie: {progress.position} z {progress.total}
      </Trans>
    </p>
    <div
      aria-hidden="true"
      className="h-1.5 w-full overflow-hidden rounded-full bg-gi-ash forced-colors:border"
    >
      <div
        data-testid="send-progress-fill"
        className={`h-full rounded-full bg-gi-primary forced-colors:bg-[color:CanvasText] ${FILL_CLASS_NAME}`}
        style={{
          width: `${((progress.position - 1) / progress.total) * 100}%`,
        }}
      />
    </div>
  </div>
);
