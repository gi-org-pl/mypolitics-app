import type { Meta, StoryObj } from "@storybook/react-vite";

import { GLYPHS } from "@/constants/image.fixtures";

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
    orientation: { color: "oklch(76.5% 0.177 163.223)", type: "person" },
    position: 50,
  },
} satisfies Meta<typeof AxisGroupMarker>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Friend: Story = {
  args: {
    orientation: { color: "oklch(76.5% 0.177 163.223)", type: "person" },
  },
};

export const FriendInAnotherTint: Story = {
  args: {
    orientation: { color: "oklch(74.6% 0.16 232.661)", type: "person" },
  },
};

export const Orientation: Story = {
  args: {
    orientation: {
      color: "#5a6cc2",
      imageUrl: GLYPHS.equality,
      type: "ideology",
    },
  },
};

export const OrientationWithAvatar: Story = {
  args: {
    orientation: {
      color: "#5a6cc2",
      avatar: { kind: "emoji", emoji: "🗽" },
      type: "ideology",
    },
  },
};

export const AtTheStart: Story = {
  args: { ...Friend.args, position: 0 },
};

export const AtTheEnd: Story = {
  args: { ...Friend.args, position: 100 },
};
