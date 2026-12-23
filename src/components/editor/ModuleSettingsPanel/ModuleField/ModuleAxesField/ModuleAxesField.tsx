import { ActionList, Select } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";
import { useId, useRef } from "react";

import plusIcon from "@/assets/icons/plus.svg";
import { SettingsField } from "@/components/editor/SettingsField/SettingsField";
import { EDITOR_SELECT_LIST_CLASS_NAME } from "@/constants/editor";
import { BUTTON_ICON_MASK_CLASS_NAME } from "@/constants/icon";
import { useRemovalFocus } from "@/utils/dom/useRemovalFocus";
import { getIconMaskStyle } from "@/utils/style/getIconMaskStyle";
import { isBlank } from "@/utils/text/isBlank";
import { AxisChoiceRow } from "./AxisChoiceRow/AxisChoiceRow";
import type { ModuleAxesFieldProps } from "./ModuleAxesField.types";

// The axes of a set of axes: a row per axis the module shows, each with a
// cross that takes it out, and the add button under them - a dashed row that
// opens the list of the quiz's other axes. It is gone once the module shows
// every axis. An axis taken out leaves the focus to the cross of the axis
// beside it, the last one to the add button.
export const ModuleAxesField = ({
  axes,
  ids,
  onChange,
}: ModuleAxesFieldProps) => {
  const { t } = useLingui();
  const labelId = useId();
  const toName = (name: string) => (isBlank(name) ? t`Oś bez nazwy` : name);
  const shown = ids.flatMap((id) => axes.find((axis) => axis.id === id) ?? []);
  const groupRef = useRef<HTMLDivElement>(null);
  const shownIds = shown.map(({ id }) => id);
  const removal = useRemovalFocus(
    shownIds,
    (id) =>
      groupRef.current?.querySelectorAll<HTMLElement>("button, [role=button]")[
        id === undefined ? 0 : shownIds.indexOf(id)
      ],
  );
  const others = axes.filter((axis) => !ids.includes(axis.id));

  return (
    <SettingsField label={t`Osie`} labelId={labelId}>
      <div
        ref={groupRef}
        role="group"
        aria-labelledby={labelId}
        className="flex flex-col gap-2"
      >
        {shown.length > 0 && (
          <ul className="flex flex-col gap-2">
            {shown.map((axis) => (
              <AxisChoiceRow
                key={axis.id}
                name={toName(axis.name)}
                onRemove={() => {
                  removal.expect(axis.id);
                  onChange(ids.filter((id) => id !== axis.id));
                }}
              />
            ))}
          </ul>
        )}
        {others.length > 0 && (
          <div className="flex w-full flex-col [&>div]:block [&>div]:w-full">
            <Select
              aria-label={t`Dodaj oś`}
              value={
                <span className="flex items-center gap-2 font-bold text-gi-primary">
                  <span
                    aria-hidden
                    className={`${BUTTON_ICON_MASK_CLASS_NAME} size-2.5 mask-contain`}
                    style={getIconMaskStyle(plusIcon)}
                  />
                  <Trans>Dodaj oś</Trans>
                </span>
              }
              className="h-10 w-full rounded-full border border-dashed border-gi-light-gray-dark bg-white px-4 text-base leading-5 hover:bg-gi-ash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gi-primary [&>svg]:hidden"
            >
              <ActionList
                className={EDITOR_SELECT_LIST_CLASS_NAME}
                items={others.map((axis) => ({
                  label: toName(axis.name),
                  onClick: () => onChange([...ids, axis.id]),
                }))}
              />
            </Select>
          </div>
        )}
      </div>
    </SettingsField>
  );
};
