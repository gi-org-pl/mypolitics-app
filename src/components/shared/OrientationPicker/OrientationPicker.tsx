import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import closeIcon from "@/assets/icons/close.svg";
import searchIcon from "@/assets/icons/search.svg";
import { TALL_BUTTON_CLASS_NAME } from "@/constants/button";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import {
  BUTTON_ICON_MASK_CLASS_NAME,
  ICON_MASK_CLASS_NAME,
} from "@/constants/icon";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import type { OrientationPickerProps } from "./OrientationPicker.types";
import { PickerFilter } from "./PickerFilter/PickerFilter";
import { PickerRow } from "./PickerRow/PickerRow";
import { usePickerState } from "./utils/usePickerState";

// Picking orientations for one place - an answer, an axis end, a module -
// from a searchable list grouped by kind. Several are ticked and confirmed
// with "Gotowe (n)"; on a regular axis end one is picked with a click, which
// closes. A popover on a computer, a bottom sheet on a phone.
export const OrientationPicker = ({
  heading,
  targetName,
  groups,
  mode = "multi",
  selectedIds = [],
  variant = "popover",
  onDone,
  onClose,
}: OrientationPickerProps) => {
  const { t } = useLingui();
  const state = usePickerState(groups, selectedIds);
  const isSingle = mode === "single";

  return (
    <section
      aria-label={`${heading} ${targetName}`}
      data-testid="orientation-picker"
      className={`flex w-full flex-col gap-3 bg-white p-4 ${variant === "sheet" ? "rounded-t-3xl" : "rounded-3xl border border-gi-light-gray-dark shadow-lg"}`}
    >
      <header className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col">
          <span className="text-sm leading-5 text-gi-dark-gray">{heading}</span>
          <span className="text-base leading-6 font-bold text-gi-primary">
            {targetName}
          </span>
        </div>
        <button
          type="button"
          aria-label={t`Zamknij`}
          onClick={onClose}
          className={`flex size-10 shrink-0 items-center justify-center rounded-full text-gi-primary hover:bg-gi-ash ${FOCUS_CLASS_NAME}`}
        >
          <span
            className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
            style={getIconMaskStyle(closeIcon)}
          />
        </button>
      </header>
      <label className="flex h-11 items-center gap-2 rounded-2xl border border-gi-light-gray-dark px-3 focus-within:border-gi-primary">
        <span
          className={`${ICON_MASK_CLASS_NAME} size-4 mask-contain text-gi-primary`}
          style={getIconMaskStyle(searchIcon)}
        />
        <input
          type="search"
          value={state.search}
          onChange={(event) => state.setSearch(event.target.value)}
          placeholder={t`Szukaj orientacji`}
          aria-label={t`Szukaj orientacji`}
          className="min-w-0 flex-1 bg-transparent text-base leading-6 text-gi-primary outline-none"
        />
      </label>
      <PickerFilter
        groups={groups}
        groupId={state.groupId}
        onChange={state.setGroupId}
      />
      <div className="flex max-h-96 flex-col gap-2 overflow-y-auto">
        {state.shown.map((group) => (
          <div
            key={group.id}
            role="group"
            aria-label={group.label}
            className="flex flex-col"
          >
            <span className="px-2 py-1 text-sm leading-5 font-bold text-gi-dark-gray">
              {group.label}
            </span>
            {group.orientations.map((orientation) => (
              <PickerRow
                key={orientation.id}
                orientation={orientation}
                type={isSingle ? "radio" : "checkbox"}
                isChecked={state.ticked.includes(orientation.id)}
                onChange={() =>
                  isSingle
                    ? onDone([orientation.id])
                    : state.toggle(orientation.id)
                }
              />
            ))}
          </div>
        ))}
        {state.shown.length === 0 && (
          <p className="px-2 py-4 text-sm leading-5 text-gi-dark-gray">{t`Nic nie pasuje do wyszukiwania.`}</p>
        )}
      </div>
      {!isSingle && (
        <div className="flex justify-end">
          <Button
            type="primary"
            variant="primary"
            onClick={() => onDone([...state.ticked])}
            className={`${TALL_BUTTON_CLASS_NAME} ${variant === "sheet" ? "w-full" : ""}`}
          >
            {t`Gotowe (${state.ticked.length})`}
          </Button>
        </div>
      )}
    </section>
  );
};
