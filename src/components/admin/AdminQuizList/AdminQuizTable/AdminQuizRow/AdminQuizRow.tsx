import { useLingui } from "@lingui/react/macro";
import { useId, useState } from "react";

import { AdminQuizTitle } from "@/components/admin/AdminQuizTitle/AdminQuizTitle";
import { VersionsButton } from "@/components/shared/VersionsButton/VersionsButton";
import { toNumericDate } from "@/utils/date/toNumericDate";
import { AdminQuizNumbers } from "./AdminQuizNumbers/AdminQuizNumbers";
import { AdminQuizPeople } from "./AdminQuizPeople/AdminQuizPeople";
import { LAST_ROW_CLASS_NAME, ROW_CLASS_NAME } from "./AdminQuizRow.constants";
import type { AdminQuizRowProps } from "./AdminQuizRow.types";
import { AdminQuizState } from "./AdminQuizState/AdminQuizState";
import { AdminQuizTags } from "./AdminQuizTags/AdminQuizTags";
import { AdminQuizVersions } from "./AdminQuizVersions/AdminQuizVersions";
import { toAdminQuizPeople } from "./utils/toAdminQuizPeople";

// A project of the list. Up to three lines - what it is, where it stands,
// when it came, who sent it and its numbers - whose cells take their columns on a wide
// screen. The title opens the quiz and covers the row; a project with more
// versions opens them under it.
export const AdminQuizRow = ({
  row: { project, front },
  isStatusShown,
  senders,
}: AdminQuizRowProps) => {
  const { i18n } = useLingui();
  const versionsId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const { versions, liveId, hasNewVersion, takers } = project;
  const people = toAdminQuizPeople(front, senders);
  const hasTags = front.topics.length + front.specialTags.length > 0;

  return (
    <li className="group/row border-b border-gi-dark-ash text-[13px] leading-4.5 text-gi-dark-gray last:border-0">
      <div className={`${ROW_CLASS_NAME} ${isOpen ? "" : LAST_ROW_CLASS_NAME}`}>
        <div className="flex min-w-0 items-center gap-3 xl:contents">
          <AdminQuizTitle
            quiz={front}
            className="xl:col-start-[quiz] xl:row-start-1"
          />
          {versions.length > 1 && (
            <VersionsButton
              count={versions.length}
              isOpen={isOpen}
              controls={versionsId}
              className="xl:col-start-[versions] xl:row-start-1 xl:justify-self-start"
              onClick={() => setIsOpen(!isOpen)}
            />
          )}
        </div>
        {(isStatusShown || hasNewVersion || hasTags) && (
          <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 xl:contents">
            <AdminQuizState
              quiz={front}
              isStatusShown={isStatusShown}
              hasNewVersion={hasNewVersion}
            />
            <AdminQuizTags
              topics={front.topics}
              specialTags={front.specialTags}
            />
          </div>
        )}
        <div className="flex min-w-0 items-center justify-between gap-3 xl:contents">
          <div className="flex min-w-0 items-center gap-2.5 xl:contents">
            <span className="shrink-0 tabular-nums xl:col-start-[date] xl:row-start-1 xl:text-right">
              {toNumericDate(front.createdAt.slice(0, 10), i18n.locale)}
            </span>
            {people && <AdminQuizPeople {...people} />}
          </div>
          <AdminQuizNumbers
            questionCount={front.card?.questionCount}
            takers={takers}
          />
        </div>
      </div>
      {isOpen && (
        <AdminQuizVersions
          id={versionsId}
          versions={versions}
          liveId={liveId}
          title={front.title}
        />
      )}
    </li>
  );
};
