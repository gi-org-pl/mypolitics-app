import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { EditorDragAndDrop } from "@/components/editor/EditorDragAndDrop/EditorDragAndDrop";
import { OrientationPill } from "@/components/shared/OrientationPill/OrientationPill";

import { AXIS_ORIENTATION_GROUPS, PoolPill } from "../AxisRow/AxisRow.fixtures";
import { GhostAxis } from "./GhostAxis";

const ORIENTATIONS = AXIS_ORIENTATION_GROUPS.flatMap(
  ({ orientations }) => orientations,
);

const meta = {
  title: "Editor/GhostAxis",
  component: GhostAxis,
  args: { orientationGroups: AXIS_ORIENTATION_GROUPS, onCreate: fn() },
  // Inside the editor's drag layer, as in Podstawy; the drop story puts the
  // pool's pills above it to drag onto its ends.
  render: function Render(args, { parameters }) {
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
        onDrop={() => undefined}
      >
        {parameters.hasPool && (
          <div className="mb-6 flex flex-wrap gap-2">
            {ORIENTATIONS.map((orientation) => (
              <PoolPill key={orientation.id} orientation={orientation} />
            ))}
          </div>
        )}
        <GhostAxis {...args} />
      </EditorDragAndDrop>
    );
  },
} satisfies Meta<typeof GhostAxis>;

export default meta;

type Story = StoryObj<typeof meta>;

// "Nowa oś" in a dashed box, the type icons dimmed, a dashed track.
export const Outline: Story = {};

// A pill of the pool dragged onto an end, which takes it as a drop target.
export const DropTarget: Story = { parameters: { hasPool: true } };

export const Phone: Story = {
  globals: { viewport: { value: "mobile1", isRotated: false } },
};
