import { Tabs } from "@gi-org-pl/athena";
import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { HOME_EDITOR_GROUPS } from "../HomeEditorPromo.constants";
import { toTabValue } from "../utils/toTabValue";
import { EDITOR_TABS_CLASS_NAME } from "./HomeEditorTabs.constants";
import type { HomeEditorTabsProps } from "./HomeEditorTabs.types";

// The examples by the group they are for, as tabs under a line which says
// that they are examples. Athena's Tabs gives the roles and the keys.
export const HomeEditorTabs = ({
  chosenId,
  onChoose,
  onFocus,
}: HomeEditorTabsProps) => {
  const { i18n } = useLingui();
  const labelId = useId();

  return (
    <div className="flex min-w-0 flex-col gap-2">
      <p id={labelId} className="text-base leading-5 font-bold text-gi-primary">
        <Trans>Przykładowe quizy</Trans>
      </p>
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
