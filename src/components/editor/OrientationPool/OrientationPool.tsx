import { useLingui } from "@lingui/react/macro";

import plusIcon from "@/assets/icons/plus.svg";
import { SearchField } from "@/components/shared/SearchField/SearchField";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { TINT_CLASS_NAME } from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { OrientationPoolProps } from "./OrientationPool.types";
import { PoolEmpty } from "./PoolEmpty/PoolEmpty";
import { PoolGroup } from "./PoolGroup/PoolGroup";
import { usePoolState } from "./utils/usePoolState";

// The quiz's orientations to drag onto answers and axis ends, the same in
// Podstawy and Pytania: the title with the count, "+ Nowa", the search, and
// the orientations grouped by kind, each group collapsible. Kinds with no
// orientation are not passed in, so they are not shown. With no orientation
// at all, the pool says what orientations are and offers the first one. A
// pill pressed opens its orientation in the form. Without a way to add one,
// the pool is only read.
export const OrientationPool = ({
  groups,
  title,
  defaultCollapsedIds = [],
  isDraggable,
  draggedId,
  onCreate,
  onOpen,
}: OrientationPoolProps) => {
  const { t } = useLingui();
  const pool = usePoolState(groups, defaultCollapsedIds);

  return (
    <section
      aria-label={t`Orientacje`}
      className="flex w-full flex-col gap-4 rounded-2xl bg-white p-4"
    >
      <header className="flex min-h-8 items-center gap-2">
        <h2 className="text-base leading-5 font-bold text-gi-primary">
          {title ?? t`Orientacje`}
        </h2>
        {pool.total > 0 && (
          <>
            <span className="text-base leading-5 text-gi-primary/50">
              {pool.total}
            </span>
            {onCreate && (
              <button
                type="button"
                onClick={onCreate}
                className={`ml-auto flex h-10 shrink-0 items-center gap-2 rounded-full border border-gi-light-gray-dark bg-white px-4 text-base leading-5 font-bold text-gi-primary hover:bg-gi-ash ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
              >
                <span
                  aria-hidden
                  className={`${ICON_MASK_CLASS_NAME} size-3 mask-contain`}
                  style={getIconMaskStyle(plusIcon)}
                />
                {t`Nowa`}
              </button>
            )}
          </>
        )}
      </header>
      {pool.total === 0 && <PoolEmpty onCreate={onCreate} />}
      {pool.total > 0 && (
        <>
          <SearchField
            label={t`Szukaj orientacji`}
            value={pool.search}
            onChange={pool.setSearch}
          />
          {pool.shown.map((group) => (
            <PoolGroup
              key={group.id}
              group={group}
              isCollapsed={pool.isCollapsed(group.id)}
              isDraggable={isDraggable}
              draggedId={draggedId}
              onOpen={onOpen}
              onToggle={() => pool.toggle(group.id)}
            />
          ))}
          {pool.shown.length === 0 && (
            <p className="text-sm leading-5 text-gi-dark-gray">{t`Nic nie pasuje do wyszukiwania.`}</p>
          )}
        </>
      )}
    </section>
  );
};
