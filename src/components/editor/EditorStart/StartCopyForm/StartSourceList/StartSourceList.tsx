import { Trans, useLingui } from "@lingui/react/macro";
import { useId } from "react";

import { SearchField } from "@/components/results/SearchField/SearchField";
import { filterSources } from "../../utils/filterSources";
import type { StartSourceListProps } from "./StartSourceList.types";
import { StartSourceRow } from "./StartSourceRow/StartSourceRow";

// "Z którego quizu?": a search over the titles and the quizzes to copy from,
// one of which is chosen.
export const StartSourceList = ({
  sources,
  query,
  onQueryChange,
  sourceKey,
  onChange,
}: StartSourceListProps) => {
  const { t } = useLingui();
  const groupName = useId();
  const shown = filterSources(sources, query);

  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="mb-1.5 text-sm leading-5 font-medium text-gi-primary">
        <Trans>Z którego quizu?</Trans>
      </legend>
      <SearchField
        label={t`Szukaj quizu`}
        value={query}
        onChange={onQueryChange}
      />
      {shown.map((source) => (
        <StartSourceRow
          key={source.key}
          source={source}
          groupName={groupName}
          isChecked={source.key === sourceKey}
          onSelect={() => onChange(source.key)}
        />
      ))}
      {shown.length === 0 && (
        <p className="text-sm leading-5 text-gi-primary/70">
          <Trans>Żaden quiz nie ma takiego tytułu.</Trans>
        </p>
      )}
    </fieldset>
  );
};
