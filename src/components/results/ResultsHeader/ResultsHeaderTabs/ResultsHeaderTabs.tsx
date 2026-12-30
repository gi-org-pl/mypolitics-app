import { Tabs } from "@gi-org-pl/athena";
import { useLingui } from "@lingui/react/macro";
import { use } from "react";

import { ResultSourceContext } from "@/utils/module-scene/resultSourceContext";

import type { ResultsHeaderProps } from "../ResultsHeader.types";
import { toResultsTab } from "./utils/toResultsTab";

type ResultsHeaderTabsProps = Required<
  Pick<ResultsHeaderProps, "activeTab" | "onTabChange">
>;

const TABS_CLASS_NAME =
  "-mt-px! border-t! border-b-0! border-gi-dark-ash! bg-white [&>[aria-hidden=true]]:hidden! [&>[role=tab]]:min-w-0! [&>[role=tab]]:px-4! [&>[role=tab]]:py-2! [&>[role=tab]]:leading-[19px]! [&>[role=tab][aria-selected=true]]:bg-gi-ash! [&>[role=tab][aria-selected=false]]:hover:bg-gi-ash/50!";

// The tab of the results is the viewer's only where the result is: anybody with
// its address can open it.
export const ResultsHeaderTabs = ({
  activeTab,
  onTabChange,
}: ResultsHeaderTabsProps) => {
  const { t } = useLingui();
  const isOfSomebodyElse = use(ResultSourceContext)?.isOwn === false;

  return (
    <Tabs
      isFullWidth
      value={activeTab}
      onValueChange={(value) => onTabChange(toResultsTab(value))}
      items={[
        {
          value: "results",
          label: isOfSomebodyElse ? t`Ten wynik` : t`Twoje wyniki`,
        },
        { value: "comparison", label: t`Tryb porównania` },
      ]}
      className={TABS_CLASS_NAME}
    />
  );
};
