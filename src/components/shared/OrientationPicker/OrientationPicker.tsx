import { Button } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";

import closeIcon from "@/assets/icons/close.svg";
import { SearchField } from "@/components/results/SearchField/SearchField";
import { FilterChips } from "@/components/shared/FilterChips/FilterChips";
import { KindIcon } from "@/components/shared/KindIcon/KindIcon";
import {
  TALL_BUTTON_CLASS_NAME,
  TALL_OUTLINED_BUTTON_CLASS_NAME,
} from "@/constants/button";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import {
  POP_IN_CLASS_NAME,
  SLIDE_UP_CLASS_NAME,
  TINT_CLASS_NAME,
} from "@/constants/motion";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";

import { OrientationChoiceRow } from "../OrientationChoiceRow/OrientationChoiceRow";
import type { OrientationPickerProps } from "./OrientationPicker.types";
import { usePickerState } from "./utils/usePickerState";

// Picking orientations for one place - an answer, an axis end, a module -
// from a searchable list grouped by kind. Several are ticked and confirmed
// with "Gotowe (n)"; on a regular axis end one is picked with a click, which
// closes, and where `onClear` is given and one is picked, "Usuń orientację"
// takes it away - on a phone's axis end, which has no remove button of its
// own. A 360 px popover on a computer, a bottom sheet with a grab bar on
// a phone. Rows stand 4 px apart, so ticked rows next to each other stay
// separate; groups stand 8 px apart.
export const OrientationPicker = ({
  heading,
  targetName,
  groups,
  mode = "multi",
  selectedIds = [],
  variant = "popover",
  onDone,
  onClose,
  onClear,
}: OrientationPickerProps) => {
  const { t } = useLingui();
  const state = usePickerState(groups, selectedIds);
  const isSingle = mode === "single";

  return (
    <section
      aria-label={`${heading} ${targetName}`}
      data-testid="orientation-picker"
      className={`flex flex-col gap-3 bg-white p-4 ${variant === "sheet" ? `w-full rounded-t-3xl ${SLIDE_UP_CLASS_NAME}` : `w-full max-w-90 origin-top rounded-3xl border border-gi-light-gray-dark shadow-lg ${POP_IN_CLASS_NAME}`}`}
    >
      {variant === "sheet" && (
        <span
          aria-hidden
          className="mx-auto -mt-1 h-1 w-10 rounded-full bg-gi-light-gray-dark"
        />
      )}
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
          className={`flex size-10 shrink-0 items-center justify-center rounded-full text-gi-primary hover:bg-gi-ash ${TINT_CLASS_NAME} ${FOCUS_CLASS_NAME}`}
        >
          <span
            className={`${BUTTON_ICON_MASK_CLASS_NAME} size-4 mask-contain`}
            style={getIconMaskStyle(closeIcon)}
          />
        </button>
      </header>
      <SearchField
        label={t`Szukaj orientacji`}
        value={state.search}
        onChange={state.setSearch}
      />
      <FilterChips
        label={t`Typ orientacji`}
        chips={groups}
        value={state.groupId}
        onChange={state.setGroupId}
      />
      <div className="flex max-h-96 flex-col gap-2 overflow-y-auto">
        {state.shown.map((group) => (
          <div
            key={group.id}
            role="group"
            aria-label={group.label}
            className="flex flex-col gap-1"
          >
            <span className="flex items-center gap-2 px-2 py-1 text-sm leading-5 font-bold text-gi-dark-gray">
              {group.iconUrl && <KindIcon iconUrl={group.iconUrl} />}
              {group.label}
            </span>
            {group.orientations.map((orientation) => (
              <OrientationChoiceRow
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
      {isSingle && onClear && selectedIds.length > 0 && (
        <div className="flex justify-end">
          <Button
            type="outlined"
            variant="primary"
            onClick={onClear}
            className={`${TALL_OUTLINED_BUTTON_CLASS_NAME} ${variant === "sheet" ? "w-full" : ""}`}
          >
            {t`Usuń orientację`}
          </Button>
        </div>
      )}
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
