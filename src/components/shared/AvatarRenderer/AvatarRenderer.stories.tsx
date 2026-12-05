import type { Meta, StoryObj } from "@storybook/react-vite";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";

import { AvatarRenderer } from "./AvatarRenderer";
import type { AvatarRendererSize } from "./AvatarRenderer.types";

// The cyclist orientation of the sample quiz: the male preset with a bicycle.
const ROWERZYSTA: AvatarConfig = {
  style: "01",
  symbol: "bicycle",
  preset: "m",
  ...AVATAR_PRESETS.m,
};

const SIZES: readonly AvatarRendererSize[] = [96, 48, 32, 28];

const meta = {
  title: "Shared/AvatarRenderer",
  component: AvatarRenderer,
  args: {
    config: ROWERZYSTA,
    color: "#2a9d8f",
    size: 96,
  },
} satisfies Meta<typeof AvatarRenderer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Style01: Story = {};

// The European orientation of the sample quiz: the female preset as a silhouette.
export const Style04: Story = {
  args: {
    config: {
      ...ROWERZYSTA,
      ...AVATAR_PRESETS.f,
      preset: "f",
      style: "04",
      symbol: "eu",
    },
    color: "#3f7fbf",
  },
};

export const Style05: Story = {
  args: {
    config: { ...ROWERZYSTA, style: "05", symbol: "coin" },
    color: "#4c75b2",
  },
};

// 96, 48, 32 and 28 px, each from the same drawing.
export const EverySize: Story = {
  render: (args) => (
    <div className="flex items-end gap-4">
      {SIZES.map((size) => (
        <AvatarRenderer key={size} {...args} size={size} />
      ))}
    </div>
  ),
};

// Unknown ids and a colour that is not a hex colour: the face, the top, the
// skin and the symbol fall back to their defaults, the disc to the dark grey
// of the palette; the known glasses are kept.
export const Fallback: Story = {
  args: {
    config: {
      ...ROWERZYSTA,
      symbol: "party-logo",
      parts: {
        ...ROWERZYSTA.parts,
        face: "triangle",
        top: "cape",
        glasses: "round",
      },
      colors: { ...ROWERZYSTA.colors, skin: "green" },
    },
    color: "rgb(0 0 0)",
  },
};

// An emoji avatar on the orientation colour, at every size: the emoji is
// drawn in the device's colour emoji font.
export const Emoji: Story = {
  args: { config: undefined, emoji: "\u{1f6b2}" },
  render: EverySize.render,
};

// A flag (two regional indicators) and a ZWJ sequence with a skin tone.
export const EmojiSequences: Story = {
  args: { config: undefined },
  render: (args) => (
    <div className="flex items-end gap-4">
      <AvatarRenderer {...args} emoji={"\u{1f1f5}\u{1f1f1}"} />
      <AvatarRenderer {...args} emoji={"\u{1f469}\u{1f3fd}\u200d\u{1f33e}"} />
    </div>
  ),
};

// No orientation colour: the dark grey disc of the palette.
export const EmojiWithoutColour: Story = {
  args: { config: undefined, emoji: "\u{1f6b2}", color: undefined },
};
