import type { Meta, StoryObj } from "@storybook/react-vite";

import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";

import { ResultRing } from "./ResultRing";

const meta = {
  title: "Shared/ResultRing",
  component: ResultRing,
  args: {
    confidence: 86,
    band: "match",
    avatar: { kind: "drawing", config: AVATAR_IDENTITIES[0].config },
    color: AVATAR_IDENTITIES[0].disc,
  },
} satisfies Meta<typeof ResultRing>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Match: Story = {};

export const PartialMatch: Story = {
  args: { confidence: 64, band: "partial" },
};

export const NoImage: Story = {
  args: { avatar: undefined, confidence: 42, band: "none" },
};
