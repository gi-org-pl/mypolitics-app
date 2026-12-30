import { Plural, Trans } from "@lingui/react/macro";

import { StartButton } from "@/components/shared/StartButton/StartButton";
import {
  MY_QUIZZES_COUNT_CLASS_NAME,
  MY_QUIZZES_TITLE_CLASS_NAME,
} from "@/constants/my-quizzes";
import { PATHS } from "@/constants/paths";

import type { MyQuizzesHeaderProps } from "./MyQuizzesHeader.types";
import { MyQuizzesImportButton } from "./MyQuizzesImportButton/MyQuizzesImportButton";

// The top of the author's list: "Moje quizy", how many there are, and the
// ways to a new quiz - from a file, or the new quiz link - beside the title
// on a computer; on a phone the new quiz link takes the width under it, the
// file button at its end.
export const MyQuizzesHeader = ({
  titleRef,
  count,
  isImporting,
  onImport,
}: MyQuizzesHeaderProps) => (
  <header className="flex w-full flex-col gap-4 md:flex-row md:items-end md:justify-between">
    <div className="flex min-w-0 flex-col gap-1.5">
      <h1 ref={titleRef} tabIndex={-1} className={MY_QUIZZES_TITLE_CLASS_NAME}>
        <Trans>Moje quizy</Trans>
      </h1>
      <p className={MY_QUIZZES_COUNT_CLASS_NAME}>
        {count !== undefined && (
          <Plural
            value={count}
            one="# quiz"
            few="# quizy"
            many="# quizów"
            other="# quizu"
          />
        )}
      </p>
    </div>
    <div className="flex items-center gap-3 md:flex-row-reverse">
      <StartButton
        shape="pill"
        tone="primary"
        label={<Trans>Nowy quiz</Trans>}
        to={PATHS.editorNew}
        isCreate
        className="h-12 min-w-0 flex-1 px-5 text-base md:flex-none"
      />
      <MyQuizzesImportButton isImporting={isImporting} onImport={onImport} />
    </div>
  </header>
);
