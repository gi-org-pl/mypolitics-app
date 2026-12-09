import { useLingui } from "@lingui/react";
import { Trans } from "@lingui/react/macro";

import { EduSheet } from "../../EduSheet/EduSheet";
import {
  EDU_WORKSHEET_LINES,
  EDU_WORKSHEET_TASKS,
} from "../EduMaterialsPreview.constants";

// The first page of the first scenario's worksheet: the first task with
// lines to write on, then the list of its tasks.
export const EduMaterialsPreviewWorksheet = () => {
  const { i18n } = useLingui();

  return (
    <EduSheet
      tag={<Trans>Szkic treści</Trans>}
      title={<Trans>Karta pracy</Trans>}
    >
      <p>
        <Trans>Wymień siedem państw, z którymi Polska graniczy lądowo.</Trans>
      </p>
      <div aria-hidden="true" className="flex flex-col gap-1 pl-4">
        {Array.from({ length: EDU_WORKSHEET_LINES }, (_, line) => (
          <span
            key={line}
            className="h-3.5 border-b border-dotted border-gi-primary/40"
          />
        ))}
      </div>
      <ul className="mt-2 flex flex-col gap-1.5 font-bold">
        {EDU_WORKSHEET_TASKS.map((task) => (
          <li key={task.id}>{i18n._(task)}</li>
        ))}
      </ul>
    </EduSheet>
  );
};
