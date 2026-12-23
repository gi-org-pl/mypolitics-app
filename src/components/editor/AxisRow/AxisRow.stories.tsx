import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn } from "storybook/test";

import { EditorDragAndDrop } from "@/components/editor/EditorDragAndDrop/EditorDragAndDrop";
import { EditorSortableList } from "@/components/editor/EditorSortableList/EditorSortableList";
import { OrientationPill } from "@/components/shared/OrientationPill/OrientationPill";
import { AXIS_KINDS } from "@/constants/quiz-draft";
import { AxisRow } from "./AxisRow";
import {
  AXIS_CATEGORIES,
  AXIS_ORIENTATION_GROUPS,
  COMPASS_X_AXIS,
  COMPASS_Y_AXIS,
  EMPTY_AXIS,
  LONG_NAMES_AXIS,
  PoolPill,
  REGULAR_AXIS,
} from "./AxisRow.fixtures";
import type { AxisRowAxis } from "./AxisRow.types";

const ORIENTATIONS = AXIS_ORIENTATION_GROUPS.flatMap(
  ({ orientations }) => orientations,
);

const meta = {
  title: "Editor/AxisRow",
  component: AxisRow,
  args: {
    axis: REGULAR_AXIS,
    categories: AXIS_CATEGORIES,
    orientationGroups: AXIS_ORIENTATION_GROUPS,
    usedBy: ["Kompas", "Zestaw osi"],
    onRename: fn(),
    onCategoryChange: fn(),
    onKindChange: fn(),
    onSideChange: fn(),
    onDelete: fn(),
  },
  // The story keeps the axis, so typing, picking, dropping and switching the
  // type show their result. The drag layer the editor puts around its tabs
  // adds no look; the sortable list of Podstawy gives the row its grip.
  render: function Render(args, { parameters }) {
    const [axis, setAxis] = useState<AxisRowAxis>(args.axis);
    const setSide = (side: "start" | "end", ids: readonly string[]) =>
      setAxis((current) => ({
        ...current,
        sides: {
          ...current.sides,
          [side]: ids.map(
            (id) => ORIENTATIONS.find((each) => each.id === id) ?? { id },
          ),
        },
      }));

    return (
      <EditorDragAndDrop
        renderOverlay={(dragged) =>
          dragged.kind === "orientation" ? (
            <OrientationPill
              orientation={
                ORIENTATIONS.find(({ id }) => id === dragged.orientationId) ?? {
                  name: dragged.label,
                }
              }
              variant="dragged"
            />
          ) : null
        }
        onDrop={(action) => {
          if (action.type !== "place") return;

          const side = action.targetId.endsWith(":end") ? "end" : "start";
          const ids = axis.sides[side].map(({ id }) => id);
          const isSingle = AXIS_KINDS[axis.kind]?.sideLimit === 1;

          setSide(
            side,
            isSingle ? [action.orientationId] : [...ids, action.orientationId],
          );
        }}
      >
        {parameters.hasPool && (
          <div className="mb-6 flex flex-wrap gap-2">
            {ORIENTATIONS.map((orientation) => (
              <PoolPill key={orientation.id} orientation={orientation} />
            ))}
          </div>
        )}
        <EditorSortableList
          listId="axes"
          ids={[axis.id]}
          getLabel={() => axis.name}
          onReorder={() => undefined}
          renderItem={(_, controls) => (
            <AxisRow
              {...args}
              controls={parameters.isAlone ? undefined : controls}
              axis={axis}
              onRename={(name) => setAxis((current) => ({ ...current, name }))}
              onCategoryChange={(category) =>
                setAxis((current) => ({ ...current, category }))
              }
              onKindChange={(kind, keep = {}) => {
                const isSingle = AXIS_KINDS[kind]?.sideLimit === 1;

                setAxis((current) => ({
                  ...current,
                  kind,
                  sides: isSingle
                    ? {
                        start: current.sides.start
                          .filter(
                            ({ id }) =>
                              (keep.start ?? current.sides.start[0]?.id) === id,
                          )
                          .slice(0, 1),
                        end: current.sides.end
                          .filter(
                            ({ id }) =>
                              (keep.end ?? current.sides.end[0]?.id) === id,
                          )
                          .slice(0, 1),
                      }
                    : current.sides,
                }));
              }}
              onSideChange={setSide}
            />
          )}
        />
      </EditorDragAndDrop>
    );
  },
} satisfies Meta<typeof AxisRow>;

export default meta;

type Story = StoryObj<typeof meta>;

// One orientation at each end of the track.
export const Regular: Story = {};

// More orientations stacked under each end, named Lewa / Prawa strona.
export const CompassHorizontal: Story = { args: { axis: COMPASS_X_AXIS } };

// The vertical axis of a compass: its ends are Dół and Góra. Switching it to
// "Zwykła oś" asks which orientation each end keeps.
export const CompassVertical: Story = { args: { axis: COMPASS_Y_AXIS } };

export const EmptyEnds: Story = {
  args: { axis: { ...EMPTY_AXIS, kind: "regular" }, usedBy: [] },
};

export const EmptyCompassEnds: Story = { args: { axis: EMPTY_AXIS } };

export const NoTitle: Story = {
  args: { axis: { ...REGULAR_AXIS, name: "" }, usedBy: [] },
};

// A long title wraps; long orientation names are cut in their pills.
export const LongNames: Story = { args: { axis: LONG_NAMES_AXIS } };

// A word wider than the row breaks inside it.
export const LongWord: Story = {
  args: {
    axis: {
      ...REGULAR_AXIS,
      name: "https://www.sejm.gov.pl/sejm10.nsf/PrzebiegProc.xsp?nr=1234",
    },
  },
};

// The axis drawer of Wyniki shows the row without the list's grip.
export const WithoutGrip: Story = {
  args: { axis: COMPASS_X_AXIS },
  parameters: { isAlone: true },
};

// Pills of the pool dragged onto the ends: an end marks where the pill
// lands, and refuses the orientation that stands at the other end.
export const DragFromThePool: Story = {
  args: { axis: COMPASS_X_AXIS },
  parameters: { hasPool: true },
};

// On a phone the head takes two lines and the ends are round avatars; a tap
// opens the picker as a sheet.
export const Phone: Story = {
  args: { axis: COMPASS_Y_AXIS },
  globals: { viewport: { value: "mobile1", isRotated: false } },
};

export const PhoneRegular: Story = {
  globals: { viewport: { value: "mobile1", isRotated: false } },
};
