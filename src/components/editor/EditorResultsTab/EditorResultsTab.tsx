import { AddModuleMenu } from "@/components/editor/AddModuleMenu/AddModuleMenu";
import { AxisDrawer } from "@/components/editor/AxisDrawer/AxisDrawer";
import { EditorDragAndDrop } from "@/components/editor/EditorDragAndDrop/EditorDragAndDrop";
import { ResultModuleCanvas } from "@/components/editor/ResultModuleCanvas/ResultModuleCanvas";

import { ResultsModuleSettings } from "./ResultsModuleSettings/ResultsModuleSettings";
import { useResultsDrop } from "./utils/useResultsDrop";
import { useResultsTab } from "./utils/useResultsTab";

// Wyniki: the result screen being composed, with a made-up taker's result
// in every module, and beside it on a computer the panel of the module
// types - or, once a module's gear is pressed, that module's settings. A
// type picked there is added at the end and opened. On a phone "Dodaj
// moduł" under the modules opens the types as a sheet, and a gear opens the
// settings as a sheet. The axis buttons of the settings open the axis
// drawer. While the quiz waits for review the result screen is shown as it
// is, over the whole width, and nothing on it can be pressed.
export const EditorResultsTab = () => {
  const tab = useResultsTab();
  const onDrop = useResultsDrop();

  return (
    <EditorDragAndDrop onDrop={onDrop}>
      <div
        inert={tab.isReadOnly}
        data-read-only={tab.isReadOnly || undefined}
        className={`grid grid-cols-1 gap-4 md:items-start md:gap-x-6 ${tab.isReadOnly ? "" : "md:grid-cols-[minmax(0,1fr)_23rem]"}`}
      >
        <ResultModuleCanvas
          survey={tab.survey}
          issues={tab.issues}
          selectedModuleId={tab.selected?.id}
          onSelect={tab.select}
          onReorder={tab.reorder}
          onTitleChange={tab.rename}
          onAdd={tab.openAdd}
        />
        {tab.selected ? (
          <ResultsModuleSettings
            key={tab.selected.id}
            module={tab.selected}
            onEditAxes={tab.openDrawer}
            onDelete={tab.expectRemoval}
            onClose={tab.closeSettings}
          />
        ) : (
          !tab.isReadOnly && (
            <AddModuleMenu
              hasHeader={tab.hasHeader}
              isSheetOpen={tab.isPhone && tab.isAddOpen}
              onAdd={tab.add}
              onClose={tab.closeAdd}
            />
          )
        )}
      </div>
      {tab.isDrawerOpen && tab.selected && (
        <AxisDrawer axisIds={tab.selected.axisIds} onClose={tab.closeDrawer} />
      )}
    </EditorDragAndDrop>
  );
};
