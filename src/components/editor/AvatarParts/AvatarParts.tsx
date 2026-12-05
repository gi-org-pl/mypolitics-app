import { Tabs } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { useId, useState } from "react";

import {
  PILL_TAB_CLASS_NAME,
  PILL_TAB_FOCUS_CLASS_NAME,
  PILL_TAB_LIST_CLASS_NAME,
  SELECTED_PILL_TAB_CLASS_NAME,
} from "@/constants/tabs";

import {
  PART_TABS_CLASS_NAME,
  TAB_VALUE_PREFIX,
} from "./AvatarParts.constants";
import type { AvatarPartsProps } from "./AvatarParts.types";
import { AvatarPartsHead } from "./AvatarPartsHead/AvatarPartsHead";
import { AvatarPartsPanel } from "./AvatarPartsPanel/AvatarPartsPanel";
import { getAvatarPartTabs } from "./utils/getAvatarPartTabs";

// The look of the figure: the parts and colours of a figure (style 01) or a
// silhouette (04), a tab per part with the real avatar as each thumbnail and
// the colours last; the presets and the random action above. The emblem (05)
// has no parts, so nothing is drawn for it.
export const AvatarParts = ({ config, color, onChange }: AvatarPartsProps) => {
  const { i18n, t } = useLingui();
  const headingId = useId();
  const tabs = getAvatarPartTabs(config);
  const [chosenTab, setChosenTab] = useState(tabs[0]?.id);
  const tab = tabs.find(({ id }) => id === chosenTab) ?? tabs[0];

  if (tab === undefined) return null;
  const tabValue = `${TAB_VALUE_PREFIX}${tab.id}`;

  return (
    <section aria-labelledby={headingId} className="flex w-full flex-col gap-3">
      <AvatarPartsHead
        headingId={headingId}
        config={config}
        onChange={onChange}
      />
      <Tabs
        aria-label={t`Części postaci`}
        value={tabValue}
        onValueChange={(value) =>
          setChosenTab(value.slice(TAB_VALUE_PREFIX.length))
        }
        items={tabs.map(({ id, label }) => ({
          value: `${TAB_VALUE_PREFIX}${id}`,
          label: i18n._(label),
        }))}
        className={`${PILL_TAB_LIST_CLASS_NAME} ${PART_TABS_CLASS_NAME} ${PILL_TAB_CLASS_NAME} ${SELECTED_PILL_TAB_CLASS_NAME} ${PILL_TAB_FOCUS_CLASS_NAME}`}
      />
      <AvatarPartsPanel
        tab={tab}
        tabValue={tabValue}
        config={config}
        color={color}
        onChange={onChange}
      />
    </section>
  );
};
