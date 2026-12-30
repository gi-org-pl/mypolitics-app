import { EditorDragAndDrop } from "@/components/editor/EditorDragAndDrop/EditorDragAndDrop";
import { EditorOrientationPool } from "@/components/editor/EditorOrientationPool/EditorOrientationPool";
import { OrientationPill } from "@/components/shared/OrientationPill/OrientationPill";

import { BasicsAxes } from "./BasicsAxes/BasicsAxes";
import { BasicsDescription } from "./BasicsDescription/BasicsDescription";
import { BasicsImages } from "./BasicsImages/BasicsImages";
import { BasicsLanguages } from "./BasicsLanguages/BasicsLanguages";
import { BasicsReplace } from "./BasicsReplace/BasicsReplace";
import { useBasicsTab } from "./utils/useBasicsTab";

// Podstawy: the frame of the quiz in one place. On a computer Opis, Osie,
// then Obrazy and Języki side by side, with the orientations in a side panel
// to drag onto the axes; on a phone one column, the orientations between
// Opis and Osie. Last, on both, a file to replace it all with. Each section
// exists once; only the layout changes. While the quiz waits for review
// nothing here takes an edit and that file is not offered; the orientations
// can still be searched, opened by kind and scrolled.
export const EditorBasicsTab = () => {
  const tab = useBasicsTab();

  return (
    <EditorDragAndDrop
      onDrop={tab.onDrop}
      renderOverlay={(dragged) =>
        dragged.kind === "orientation" ? (
          <OrientationPill
            orientation={
              tab.orientations.get(dragged.orientationId) ?? {
                name: dragged.label,
              }
            }
            variant="dragged"
          />
        ) : null
      }
    >
      <div
        data-read-only={tab.isReadOnly || undefined}
        className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1fr)_23rem] md:grid-rows-[auto_auto_1fr] md:items-start md:gap-x-6"
      >
        <div inert={tab.isReadOnly}>
          <BasicsDescription />
        </div>
        <div className="md:col-start-2 md:row-span-3 md:row-start-1 md:self-stretch">
          <EditorOrientationPool
            groups={tab.groups}
            isPhone={tab.isPhone}
            isReadOnly={tab.isReadOnly}
          />
        </div>
        <div inert={tab.isReadOnly}>
          <BasicsAxes
            groups={tab.groups}
            orientations={tab.orientations}
            onCreateAxis={tab.createAxis}
          />
        </div>
        <div
          inert={tab.isReadOnly}
          className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:items-start"
        >
          <BasicsImages />
          <BasicsLanguages />
          {!tab.isReadOnly && (
            <div className="lg:col-span-2">
              <BasicsReplace />
            </div>
          )}
        </div>
      </div>
    </EditorDragAndDrop>
  );
};
