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

// The friend icon in each of the six tints, at every size.
const TINTS = [
  "oklch(76.5% 0.177 163.223)",
  "oklch(74.6% 0.16 232.661)",
  "oklch(82.8% 0.189 84.429)",
  "oklch(70.2% 0.183 293.541)",
  "oklch(71.2% 0.194 13.428)",
  "oklch(84.1% 0.238 128.85)",
];

export const FriendTintsAndSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      {(["tiny", "list", "marker", "name", "small", "regular"] as const).map(
        (size) => (
          <div key={size} className="flex items-center gap-2">
            {TINTS.map((color, index) => (
              <PersonAvatar
                key={color}
                person={{
                  kind: PersonKind.Friend,
                  name: `Znajomy ${"ABCDEF"[index]}`,
                  color,
                }}
                size={size}
              />
            ))}
            <PersonAvatar
              person={{ kind: PersonKind.Taker, name: "Ty" }}
              size={size}
            />
          </div>
        ),
      )}
    </div>
  ),
};
