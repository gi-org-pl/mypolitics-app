import { useLingui } from "@lingui/react/macro";
import { useMemo } from "react";

import { RESULT_MODULE_COLUMNS } from "@/constants/results";
import { CanvasAdd } from "./CanvasAdd/CanvasAdd";
import { CanvasColumn } from "./CanvasColumn/CanvasColumn";
import { CanvasEmpty } from "./CanvasEmpty/CanvasEmpty";
import { CanvasHeader } from "./CanvasHeader/CanvasHeader";
import type {
  CanvasItem,
  ResultModuleCanvasProps,
} from "./ResultModuleCanvas.types";
import { describeModule } from "./utils/describeModule";
import { getCanvasModules } from "./utils/getCanvasModules";

// The result screen being composed: the header on top and the modules in
// their two columns, each drawn by the result screen's own component with
// the result of a made-up taker, so that the author sees what a taker will.
// Every module has the gear that selects it and opens its settings, and -
// apart from the header, which always comes first - the grip that moves it
// within its column. Where the type has a title it is typed in place. A
// module that points at nothing yet is drawn empty, and says what it is
// missing when "Do uzupełnienia" lists it. The columns sit side by side
// once the canvas is wide enough, one under the other below that.
export const ResultModuleCanvas = ({
  survey,
  issues,
  selectedModuleId,
  onSelect,
  onReorder,
  onTitleChange,
  onAdd,
}: ResultModuleCanvasProps) => {
  const { i18n } = useLingui();
  const canvas = useMemo(() => getCanvasModules(survey), [survey]);
  const hasIssue = (id: string) =>
    issues.some(({ entityId }) => entityId === id);
  const toEntry = (item: CanvasItem) => ({
    ...item,
    description: describeModule(item.module, i18n),
    hasIssue: hasIssue(item.module.id),
  });
  const header = canvas.header && {
    module: canvas.header.module,
    description: describeModule(canvas.header.module, i18n),
    hasIssue: hasIssue(canvas.header.module.id),
  };

  return (
    <div className="@container flex w-full min-w-0 flex-col gap-4">
      {header && (
        <CanvasHeader
          moduleId={header.module.id}
          resolved={canvas.header?.resolved}
          name={header.description.name}
          notice={header.hasIssue ? header.description.notice : undefined}
          isSelected={selectedModuleId === header.module.id}
          onSelect={() => onSelect(header.module.id)}
        />
      )}
      {canvas.start.length + canvas.end.length === 0 ? (
        <CanvasEmpty hasHeader={Boolean(header)} onAdd={onAdd} />
      ) : (
        <>
          <div className="grid items-start gap-4 @[44rem]:grid-cols-2">
            {RESULT_MODULE_COLUMNS.map((column) => (
              <CanvasColumn
                key={column}
                column={column}
                items={canvas[column].map(toEntry)}
                orderedIds={canvas.orderedIds}
                selectedModuleId={selectedModuleId}
                onSelect={onSelect}
                onReorder={onReorder}
                onTitleChange={onTitleChange}
              />
            ))}
          </div>
          <CanvasAdd onAdd={onAdd} />
        </>
      )}
    </div>
  );
};
