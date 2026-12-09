import { useLingui } from "@lingui/react/macro";

import { AxisRow } from "@/components/editor/AxisRow/AxisRow";
import { EditorSortableList } from "@/components/editor/EditorSortableList/EditorSortableList";
import { GhostAxis } from "@/components/editor/GhostAxis/GhostAxis";
import { GlossaryTerm } from "@/components/shared/GlossaryTerm/GlossaryTerm";
import { EDITOR_ENTITY_ATTRIBUTE } from "@/constants/editor";
import { useEditorAxes } from "@/utils/editor/axes/useEditorAxes";
import { AXES_LIST_ID } from "../EditorBasicsTab.constants";
import type { BasicsAxesProps } from "./BasicsAxes.types";

// Osie: the axes of the quiz in their order, each drawn as a real axis and
// moved by its grip, then the outline axis that starts the next one. "Do
// uzupełnienia" points here when the quiz has too many axes.
export const BasicsAxes = ({
  groups,
  orientations,
  onCreateAxis,
}: BasicsAxesProps) => {
  const { t } = useLingui();
  const axes = useEditorAxes(orientations);

  return (
    <section
      aria-label={t`Osie`}
      {...{ [EDITOR_ENTITY_ATTRIBUTE]: "limit.axes" }}
      className="flex w-full flex-col gap-4 rounded-2xl bg-white p-4"
    >
      <header className="flex min-h-8 items-center gap-2">
        <h2 className="text-base leading-5 font-bold text-gi-primary">
          <GlossaryTerm entryId="axis">{t`Osie`}</GlossaryTerm>
        </h2>
        <span className="text-base leading-5 text-gi-primary/50">
          {axes.axes.length}
        </span>
      </header>
      <div className="flex flex-col gap-3">
        <EditorSortableList
          listId={AXES_LIST_ID}
          ids={axes.axes.map(({ id }) => id)}
          getLabel={(id) =>
            axes.axes.find((axis) => axis.id === id)?.name || t`Nowa oś`
          }
          onReorder={axes.reorder}
          renderItem={(id, controls) => {
            const axis = axes.axes.find((each) => each.id === id);

            return axis ? (
              <AxisRow
                axis={axis}
                categories={axes.categories}
                orientationGroups={groups}
                usedBy={axes.getUsers(id)}
                controls={controls}
                onRename={(name) => axes.rename(id, name)}
                onCategoryChange={(value) => axes.changeCategory(id, value)}
                onKindChange={(kind, keep) => axes.changeKind(id, kind, keep)}
                onSideChange={(side, ids) => axes.changeSide(id, side, ids)}
                onDelete={() => axes.remove(id)}
              />
            ) : null;
          }}
        />
        <GhostAxis
          key={axes.axes.length}
          orientationGroups={groups}
          onCreate={onCreateAxis}
        />
      </div>
    </section>
  );
};
