import type { Meta, StoryObj } from "@storybook/react-vite";

import { GLYPHS } from "@/constants/image.fixtures";
import { PersonKind } from "@/types/comparison";

import { PersonAvatar } from "./PersonAvatar";

const meta = {
  title: "Results/PersonAvatar",
  component: PersonAvatar,
  args: {
    person: { kind: PersonKind.Taker, name: "Ty" },
  },
} satisfies Meta<typeof PersonAvatar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Taker: Story = {};

export const TakerSmall: Story = {
  args: { size: "small" },
};

// The first of the six tints: emerald-400.
export const Friend: Story = {
  args: {
    person: {
      kind: PersonKind.Friend,
      name: "Znajomy",
      color: "oklch(76.5% 0.177 163.223)",
    },
  },
};

// The second tint: sky-400.
export const FriendSmall: Story = {
  args: {
    person: {
      kind: PersonKind.Friend,
      name: "Znajomy B",
      color: "oklch(74.6% 0.16 232.661)",
    },
    size: "small",
  },
};

export const FriendWithoutTint: Story = {
  args: { person: { kind: PersonKind.Friend, name: "Znajomy" } },
};

export const Orientation: Story = {
  args: {
    person: {
      kind: PersonKind.Orientation,
      name: "Liberał",
      color: "#9b59b6",
      imageUrl: GLYPHS.widest,
    },
  },
};

export const OrientationWithoutImage: Story = {
  args: {
    person: { kind: PersonKind.Orientation, name: "Liberał", color: "#9b59b6" },
  },
};
