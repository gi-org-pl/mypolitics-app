import { useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { VersionsButton } from "@/components/shared/VersionsButton/VersionsButton";
import { getMyQuizKey } from "@/utils/my-quizzes/getMyQuizKey";

import { isInFilter } from "../../utils/isInFilter";
import { MyQuizItem } from "../MyQuizItem/MyQuizItem";
import {
  MY_QUIZ_GROUP_CLASS_NAMES,
  MY_QUIZ_GROUP_VERSIONS_CLASS_NAMES,
} from "./MyQuizGroup.constants";
import type { MyQuizGroupProps } from "./MyQuizGroup.types";
import { MyQuizLiveVersion } from "./MyQuizLiveVersion/MyQuizLiveVersion";
import { MyQuizVersions } from "./MyQuizVersions/MyQuizVersions";
import { useRevealedVersions } from "./utils/useRevealedVersions";

// One entry of the author's list: the newest version of a quiz as its card
// or row and, on the panel under it, the button that opens the earlier ones.
// While they are closed and people take one of them, the panel says which.
// They are open from the start where the filter let the quiz through for one
// of them alone, or a task on one of them did not work.
export const MyQuizGroup = ({
  group: { front, earlier, live },
  filter,
  layout,
  busy,
  failures,
  getChoice,
  loadPreview,
  handlers,
  onDismissFailure,
}: MyQuizGroupProps) => {
  const { t } = useLingui();
  const versionsId = useId();
  const frontKey = getMyQuizKey(front);
  const hasEarlier = earlier.length > 0;
  const versions = useRevealedVersions(
    hasEarlier &&
      (!isInFilter(front, filter) ||
        earlier.some((quiz) =>
          failures.some(({ quizKey }) => quizKey === getMyQuizKey(quiz)),
        )),
  );

  return (
    <div className={hasEarlier ? MY_QUIZ_GROUP_CLASS_NAMES[layout] : undefined}>
      <MyQuizItem
        quiz={front}
        layout={layout}
        busy={busy?.quizKey === frontKey ? busy.kind : undefined}
        failure={failures.find(({ quizKey }) => quizKey === frontKey)}
        choice={getChoice?.(front)}
        loadPreview={loadPreview}
        handlers={handlers}
        onDismissFailure={onDismissFailure}
      />
      {hasEarlier && (
        <div
          className={`flex flex-col gap-2 ${MY_QUIZ_GROUP_VERSIONS_CLASS_NAMES[layout]}`}
        >
          <div className="flex min-w-0 items-center gap-3">
            <VersionsButton
              count={earlier.length + 1}
              isOpen={versions.isOpen}
              controls={versionsId}
              surface="ash"
              onClick={versions.toggle}
            />
            {!versions.isOpen && live && live !== front && (
              <MyQuizLiveVersion
                status={live.status}
                number={earlier.length - earlier.indexOf(live)}
              />
            )}
          </div>
          {versions.isOpen && (
            <MyQuizVersions
              id={versionsId}
              versions={earlier}
              live={live}
              title={front.title ?? t`Bez tytułu`}
              layout={layout}
              busy={busy}
              failures={failures}
              handlers={handlers}
              onDismissFailure={onDismissFailure}
            />
          )}
        </div>
      )}
    </div>
  );
};
