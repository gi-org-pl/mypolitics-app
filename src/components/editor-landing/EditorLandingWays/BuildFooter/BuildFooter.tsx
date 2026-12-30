import { Trans } from "@lingui/react/macro";

import { MyQuizStatus } from "@/components/editor/MyQuizStatus/MyQuizStatus";
import { SendForReviewButton } from "@/components/editor/SubmitForReview/SendForReviewButton/SendForReviewButton";
import { StartButton } from "@/components/shared/StartButton/StartButton";
import { FADE_IN_CLASS_NAME } from "@/constants/motion";
import { PATHS } from "@/constants/paths";

import type { BuildFooterProps } from "./BuildFooter.types";

// The bottom of the quiz: the editor's own button, which says how much is
// still missing, and once it is sent, what happens next and the start of the
// visitor's own quiz.
export const BuildFooter = ({
  missing,
  isSent,
  onSend,
  onStart,
}: BuildFooterProps) => (
  <div
    data-build-footer
    className="flex min-h-38 flex-col justify-center border-t border-gi-ash px-4 py-4 md:min-h-27.5 md:px-6 md:pt-6 md:pb-8"
  >
    {isSent ? (
      <div
        className={`flex w-full flex-col gap-3 md:flex-row md:items-center md:justify-between ${FADE_IN_CLASS_NAME}`}
      >
        <div className="flex flex-col gap-1">
          <MyQuizStatus status="in-review" isOnDevice={false} layout="row" />
          <p className="text-base leading-5.5 text-gi-primary">
            <Trans>Zwykle do 3 dni. Potem wysyłasz link.</Trans>
          </p>
        </div>
        <StartButton
          shape="pill"
          tone="primary"
          label={<Trans>Stwórz quiz</Trans>}
          to={PATHS.editorNew}
          onClick={onStart}
          isCreate
          className="h-13 justify-center px-6 text-base"
        />
      </div>
    ) : (
      <div className="relative flex flex-col gap-1.5 md:ml-auto">
        <SendForReviewButton blockingCount={missing} onSend={onSend} />
      </div>
    )}
  </div>
);
