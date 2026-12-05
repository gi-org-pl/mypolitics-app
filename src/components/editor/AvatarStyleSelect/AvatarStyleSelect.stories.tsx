import { Trans } from "@lingui/react/macro";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";

import { AvatarStyleSelect } from "./AvatarStyleSelect";

// The low-taxes orientation of the sample quiz.
const PODATKI: AvatarConfig = {
  style: "05",
  symbol: "coin",
  preset: "m",
  ...AVATAR_PRESETS.m,
};

const meta = {
  title: "Editor/AvatarStyleSelect",
  component: AvatarStyleSelect,
  args: {
    labelledBy: "avatar-style-name",
    config: PODATKI,
    color: "#4c75b2",
    onChange: fn(),
  },
  decorators: [
    // The visible name the tiles are labelled by.
    (Story) => (
      <>
        <span
          id="avatar-style-name"
          className="mb-4 block text-sm leading-4.5 font-bold text-gi-primary"
        >
          <Trans>Awatar</Trans>
        </span>
        <Story />
      </>
    ),
  ],
} satisfies Meta<typeof AvatarStyleSelect>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Style01Selected: Story = {
  args: { config: { ...PODATKI, style: "01" } },
};

export const Style04Selected: Story = {
  args: { config: { ...PODATKI, style: "04" } },
};

export const Style05Selected: Story = {};
