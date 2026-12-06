import type { Meta, StoryObj } from "@storybook/react-vite";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";

import { AvatarPreview } from "./AvatarPreview";

const meta = {
  title: "Editor/AvatarPreview",
  component: AvatarPreview,
  args: {
    config: AVATAR_IDENTITIES[0].config,
    color: AVATAR_IDENTITIES[0].disc,
    name: "Międzynarodowy socjalista",
  },
} satisfies Meta<typeof AvatarPreview>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Style01: Story = {};

// The low-taxes orientation of the sample quiz, as an emblem.
export const Style05: Story = {
  args: {
    config: { style: "05", symbol: "coin", preset: "m", ...AVATAR_PRESETS.m },
    color: "#4c75b2",
    name: "Niskie podatki",
  },
};
