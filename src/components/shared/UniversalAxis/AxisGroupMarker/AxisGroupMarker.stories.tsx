import type { Meta, StoryObj } from "@storybook/react-vite";

import { AxisGroupMarker } from "./AxisGroupMarker";

const meta = {
  title: "Shared/UniversalAxis/AxisGroupMarker",
  component: AxisGroupMarker,
  decorators: [
    (Story) => (
      <div className="relative h-8 w-full">
        <Story />
      </div>
    ),
  ],
  args: {
    orientation: { color: "oklch(76.5% 0.177 163.223)" },
    position: 50,
  },
} satisfies Meta<typeof AxisGroupMarker>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Friend: Story = {};

export const AtTheStart: Story = {
  args: { position: 0 },
};

export const AtTheEnd: Story = {
  args: { position: 100 },
};
