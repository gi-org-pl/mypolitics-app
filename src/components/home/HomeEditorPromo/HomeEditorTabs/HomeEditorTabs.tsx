import { Tabs } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { MotionPauseButton } from "@/components/shared/MotionPauseButton/MotionPauseButton";

import { HOME_EDITOR_GROUPS } from "../HomeEditorPromo.constants";
import { toTabValue } from "../utils/toTabValue";
import { EDITOR_TABS_CLASS_NAME } from "./HomeEditorTabs.constants";
import type { HomeEditorTabsProps } from "./HomeEditorTabs.types";

// The examples by the group they are for, as tabs under a line which says
// that they are examples, with the button that stops their movement at its
// end. Athena's Tabs gives the roles and the keys. The line keeps the height
// of the button, which comes only once the app runs.
export const HomeEditorTabs = ({
  chosenId,
  onChoose,
  onFocus,
}: HomeEditorTabsProps) => {
  const { i18n } = useLingui();
  const labelId = useId();

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <div className="flex min-h-9 items-center justify-between gap-3">
        <p
          id={labelId}
          className="text-base leading-5 font-bold text-gi-primary"
        >
          <Trans>Przykładowe quizy</Trans>
        </p>
        <MotionPauseButton />
      </div>
      <Tabs
        isFullWidth
        aria-labelledby={labelId}
        value={toTabValue(chosenId)}
        onValueChange={(value) => {
          const group = HOME_EDITOR_GROUPS.find(
            ({ id }) => toTabValue(id) === value,
          );

          if (group) onChoose(group.id);
        }}
        onFocus={onFocus}
        items={HOME_EDITOR_GROUPS.map(({ id, label }) => ({
          value: toTabValue(id),
          label: i18n._(label),
        }))}
        className={EDITOR_TABS_CLASS_NAME}
      />
    </div>
  );
};
