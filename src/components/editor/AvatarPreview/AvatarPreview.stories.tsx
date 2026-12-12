import type { Meta, StoryObj } from "@storybook/react-vite";

import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";
import { toOrientationIconUrl } from "@/utils/orientation-icon/toOrientationIconUrl";

import { AvatarPreview } from "./AvatarPreview";

const meta = {
  title: "Editor/AvatarPreview",
  component: AvatarPreview,
  args: {
    look: { avatar: { kind: "drawing", config: AVATAR_IDENTITIES[0].config } },
    color: AVATAR_IDENTITIES[0].disc,
    name: "Międzynarodowy socjalista",
  },
} satisfies Meta<typeof AvatarPreview>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Style01: Story = {};

// The low-taxes orientation of the sample quiz, as an icon of the set.
export const Icon: Story = {
  args: {
    look: { imageUrl: toOrientationIconUrl("fa-coins", "#4c75b2") },
    color: "#4c75b2",
    name: "Niskie podatki",
  },
};

// An icon on a light colour is drawn dark, as in the results.
export const IconOnLightColor: Story = {
  args: {
    look: { imageUrl: toOrientationIconUrl("fa-dove", "#fff176") },
    color: "#fff176",
    name: "Pacyfizm",
  },
};

// A party that came with its own logo.
export const OwnImage: Story = {
  args: {
    look: {
      imageUrl:
        "https://orlow.fra1.cdn.digitaloceanspaces.com/frontend/public/icons/v2/zieloni.png",
    },
    color: "#4caf50",
    name: "Partia Zielonych",
  },
};
