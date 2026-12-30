import { Trans, useLingui } from "@lingui/react/macro";

import questionIcon from "@/assets/icons/card-question.svg";
import personIcon from "@/assets/icons/kind-person.svg";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { AdminQuizSortButton } from "./AdminQuizSortButton/AdminQuizSortButton";
import type { AdminQuizTableHeadProps } from "./AdminQuizTableHead.types";

// The heads of the columns on a wide screen. Those of the title, the solves
// and the date order the list; below it the order has its own control.
export const AdminQuizTableHead = ({
  columns: { hasStatus, hasSender, hasCards },
  sort,
  onSortChange,
}: AdminQuizTableHeadProps) => {
  const { t } = useLingui();

  return (
    <div
      role="group"
      aria-label={t`Sortuj`}
      className="hidden h-10 grid-cols-(--columns) items-center gap-x-4 rounded-t-[19px] border-b border-gi-dark-ash bg-gi-ash px-4 text-[13px] leading-4.5 font-bold text-gi-primary xl:grid"
    >
      <span className="flex pl-14">
        <AdminQuizSortButton
          label={t`Quiz`}
          orders={["title", "title-desc"]}
          sort={sort}
          onSortChange={onSortChange}
        />
      </span>
      <span>
        <Trans>Wersje</Trans>
      </span>
      {hasStatus && (
        <span>
          <Trans>Status</Trans>
        </span>
      )}
      {hasSender && (
        <span>
          <Trans>Wysłane przez</Trans>
        </span>
      )}
      <span>
        <Trans>Tagi</Trans>
      </span>
      {hasCards && (
        <>
          <span
            role="img"
            aria-label={t`Pytania`}
            title={t`Pytania`}
            className={`${ICON_MASK_CLASS_NAME} size-4 justify-self-end mask-contain forced-colors:bg-[color:CanvasText]`}
            style={getIconMaskStyle(questionIcon)}
          />
          <span className="flex justify-end">
            <AdminQuizSortButton
              label={t`Rozwiązania`}
              icon={personIcon}
              orders={["most-solved", "least-solved"]}
              sort={sort}
              onSortChange={onSortChange}
            />
          </span>
        </>
      )}
      <span className="flex justify-end">
        <AdminQuizSortButton
          label={t`Dodano`}
          orders={["newest", "oldest"]}
          sort={sort}
          onSortChange={onSortChange}
        />
      </span>
    </div>
  );
};
