import { AdminQuizVersion } from "./AdminQuizVersion/AdminQuizVersion";
import type { AdminQuizVersionsProps } from "./AdminQuizVersions.types";

// The versions of a project under its row, the newest first and numbered
// from the oldest. A title is written only where it is not the row's own.
export const AdminQuizVersions = ({
  id,
  versions,
  liveId,
  title,
}: AdminQuizVersionsProps) => (
  <ul
    id={id}
    aria-label={title}
    className="flex flex-col gap-1 bg-gi-ash p-2 group-last/row:rounded-b-[19px] xl:gap-0 xl:p-0"
  >
    {versions.map((version, index) => (
      <AdminQuizVersion
        key={version.id}
        version={version}
        number={versions.length - index}
        isLive={version.id === liveId}
        otherTitle={version.title === title ? undefined : version.title}
      />
    ))}
  </ul>
);
