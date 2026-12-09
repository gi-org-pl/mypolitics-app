import { useLingui } from "@lingui/react";
import { Trans } from "@lingui/react/macro";

import { EduSheet } from "../../EduSheet/EduSheet";
import { EDU_SCENARIO_SHEET_ROWS } from "../EduMaterialsPreview.constants";

// The first page of the first scenario: its head as a two-column list of
// what it is and its value.
export const EduMaterialsPreviewScenario = () => {
  const { i18n } = useLingui();

  return (
    <EduSheet
      tag={<Trans>Szkic treści</Trans>}
      title={<Trans>Scenariusz 1: Polska i jej sąsiedzi</Trans>}
    >
      <dl className="grid grid-cols-[6.5rem_1fr] gap-x-3 gap-y-1.5">
        {EDU_SCENARIO_SHEET_ROWS.map((row) => (
          <div key={row.term.id} className="contents">
            <dt className="font-bold">{i18n._(row.term)}</dt>
            <dd>{i18n._(row.value)}</dd>
          </div>
        ))}
      </dl>
    </EduSheet>
  );
};
