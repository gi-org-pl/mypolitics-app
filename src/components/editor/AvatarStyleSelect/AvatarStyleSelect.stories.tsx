import { Trans } from "@lingui/react/macro";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { AvatarConfig } from "@/types/avatar";
import { toOrientationIconUrl } from "@/utils/orientation-icon/toOrientationIconUrl";

import { AvatarStyleSelect } from "./AvatarStyleSelect";
import type { AvatarStyleChoice } from "./AvatarStyleSelect.types";

// The low-taxes orientation of the sample quiz.
const PODATKI: AvatarConfig = {
  style: "01",
  symbol: "coin",
  preset: "m",
  ...AVATAR_PRESETS.m,
};

const CHOICES: AvatarStyleChoice[] = [
  {
    value: "01",
    label: "Postać",
    look: { avatar: { kind: "drawing", config: PODATKI } },
  },
  {
    value: "04",
    label: "Sylwetka",
    look: { avatar: { kind: "drawing", config: { ...PODATKI, style: "04" } } },
  },
  {
    value: "icon",
    label: "Ikona",
    look: { imageUrl: toOrientationIconUrl("fa-coins", "#4c75b2") },
  },
];

const meta = {
  title: "Editor/AvatarStyleSelect",
  component: AvatarStyleSelect,
  args: {
    labelledBy: "avatar-style-name",
    choices: CHOICES,
    value: "icon",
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

export const IconSelected: Story = {};

export const Style01Selected: Story = {
  args: { value: "01" },
};

export const Style04Selected: Story = {
  args: { value: "04" },
};

// A party that came with its own logo has a fourth tile for it; on a narrow
// phone it goes to a second row.
export const WithOwnImage: Story = {
  args: {
    value: "own",
    choices: [
      ...CHOICES,
      {
        value: "own",
        label: "Obraz",
        look: {
          imageUrl:
            "https://orlow.fra1.cdn.digitaloceanspaces.com/frontend/public/icons/v2/zieloni.png",
        },
      },
    ],
  },
};
