import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";

import { PoolAndAnswers } from "./EditorDragAndDrop.fixtures";

// Drag a pill by its grip onto an answer - with a mouse, a finger, or the
// keyboard: Space on the grip, arrows, Space.
const meta = {
  title: "Editor/EditorDragAndDrop",
  component: PoolAndAnswers,
} satisfies Meta<typeof PoolAndAnswers>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

// Picked up with the keyboard and moved over the first answer, which marks
// its plus.
export const DraggingOverASlot: Story = {
  play: async ({ canvasElement }) => {
    const grip = within(canvasElement).getByRole("button", {
      name: "Przeciągnij: Rowerzysta",
    });

    grip.focus();
    await userEvent.keyboard(" ");
    for (let step = 0; step < 12; step += 1)
      await userEvent.keyboard("{ArrowRight}");
  },
};
