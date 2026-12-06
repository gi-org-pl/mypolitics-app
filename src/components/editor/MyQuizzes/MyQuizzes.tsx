import { Trans } from "@lingui/react/macro";

import { PHONE_MEDIA_QUERY } from "@/constants/layout";
import { useMediaQuery } from "@/utils/dom/useMediaQuery";

import type { MyQuizzesProps } from "./MyQuizzes.types";
import { MyQuizzesHeader } from "./MyQuizzesHeader/MyQuizzesHeader";
import { MyQuizzesList } from "./MyQuizzesList/MyQuizzesList";
import { MyQuizzesToolbar } from "./MyQuizzesToolbar/MyQuizzesToolbar";
import { useDeviceCopy } from "./utils/useDeviceCopy";
import { useMyQuizzesView } from "./utils/useMyQuizzesView";

// "Moje quizy" (/editor): every quiz of the author in one list - the drafts
// of this browser and the quizzes of the account - each as the quiz card it
// will become, with its status. What needs the author comes first. On a
// phone the cards are rows.
export const MyQuizzes = ({
  state,
  loadPreview,
  copyToDevice,
}: MyQuizzesProps) => {
  const isPhone = useMediaQuery(PHONE_MEDIA_QUERY);
  const view = useMyQuizzesView(state.quizzes);
  const deviceCopy = useDeviceCopy(copyToDevice);

  return (
    <div className="flex w-full flex-col gap-6 md:gap-8">
      <MyQuizzesHeader
        count={state.isLoading ? undefined : state.quizzes.length}
      />
      {view.hasFilters && (
        <MyQuizzesToolbar
          counts={view.counts}
          filter={view.filter}
          sort={view.sort}
          onFilterChange={view.setFilter}
          onSortChange={view.setSort}
        />
      )}
      {deviceCopy.hasFailed && (
        <p
          role="alert"
          className="rounded-xl bg-gi-red/10 px-4 py-3 text-sm leading-5 text-gi-primary"
        >
          <Trans>
            Nie udało się skopiować quizu na to urządzenie. Spróbuj jeszcze raz.
          </Trans>
        </p>
      )}
      <MyQuizzesList
        quizzes={view.visible}
        isLoading={state.isLoading}
        isEmpty={
          !state.isLoading &&
          state.quizzes.length === 0 &&
          state.account !== "loading"
        }
        account={state.account}
        layout={isPhone ? "row" : "card"}
        copyingId={deviceCopy.copyingId}
        loadPreview={loadPreview}
        onCopy={deviceCopy.copy}
        onRetry={state.retry}
      />
    </div>
  );
};
