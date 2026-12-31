import { getMyQuizKey } from "@/utils/my-quizzes/getMyQuizKey";

import { MyQuizVersion } from "./MyQuizVersion/MyQuizVersion";
import type { MyQuizVersionsProps } from "./MyQuizVersions.types";

// The earlier versions of a quiz of the author's list under its card or row,
// newest first and numbered from the oldest.
export const MyQuizVersions = ({
  id,
  versions,
  live,
  title,
  layout,
  busy,
  failures,
  handlers,
  onDismissFailure,
}: MyQuizVersionsProps) => (
  <ul id={id} aria-label={title} className="flex flex-col gap-1">
    {versions.map((quiz, index) => {
      const key = getMyQuizKey(quiz);

      return (
        <MyQuizVersion
          key={key}
          quiz={quiz}
          number={versions.length - index}
          isLive={quiz === live}
          title={title}
          layout={layout}
          busy={busy?.quizKey === key ? busy.kind : undefined}
          failure={failures.find(({ quizKey }) => quizKey === key)}
          handlers={handlers}
          onDismissFailure={onDismissFailure}
        />
      );
    })}
  </ul>
);
