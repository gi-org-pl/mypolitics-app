import { useLingui } from "@lingui/react/macro";

import { SKELETON_ROW_COUNT } from "./AdminQuizListSkeleton.constants";

// The table while the quizzes are read, with grey bars for rows.
export const AdminQuizListSkeleton = () => {
  const { t } = useLingui();

  return (
    <ul
      aria-busy
      aria-label={t`Wczytujemy quizy`}
      className="overflow-hidden rounded-[20px] border border-gi-dark-ash"
    >
      {Array.from({ length: SKELETON_ROW_COUNT }, (_, index) => (
        <li
          key={index}
          className="flex h-22 items-center gap-3 border-b border-gi-dark-ash px-3 last:border-0 xl:h-17 xl:px-4"
        >
          <span className="size-11 shrink-0 animate-pulse rounded-xl bg-gi-ash motion-reduce:animate-none" />
          <span className="h-5 w-3/5 animate-pulse rounded-full bg-gi-ash motion-reduce:animate-none xl:w-1/3" />
        </li>
      ))}
    </ul>
  );
};
