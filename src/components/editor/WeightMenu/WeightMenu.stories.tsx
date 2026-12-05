import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn, userEvent, within } from "storybook/test";

import { WeightMenu } from "./WeightMenu";

const meta = {
  title: "Editor/WeightMenu",
  component: WeightMenu,
  args: { value: 1, onChange: fn() },
} satisfies Meta<typeof WeightMenu>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Closed: Story = {};

// On an answer the pill sits at the right end of the row, and the menu
// opens aligned to its right edge: the story puts it there too. The wrapper
// adds no background, padding or size.
export const Open: Story = {
  render: (args) => (
    <div className="flex justify-end">
      <WeightMenu {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button"));
  },
};

export const ImportedWeight: Story = { args: { value: 6 } };
