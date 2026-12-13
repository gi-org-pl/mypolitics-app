import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn, userEvent, within } from "storybook/test";

import { PARTY_ASSETS } from "@/utils/asset-library/libraryAssets.fixtures";

import { PartyPicker } from "./PartyPicker";

const meta = {
  title: "Editor/PartyPicker",
  component: PartyPicker,
  args: {
    name: "Prawo i Sprawiedliwość",
    parties: { status: "ready", assets: PARTY_ASSETS },
    value: PARTY_ASSETS[1].url,
    onChange: fn(),
    onRetry: fn(),
  },
} satisfies Meta<typeof PartyPicker>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// The short name of the id finds the party too.
export const Searching: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.type(within(canvasElement).getByRole("searchbox"), "ko");
  },
};

// The parties of other orientations of the quiz are faded.
export const UsedParties: Story = {
  args: { name: "", value: "", usedParties: ["party-ko", "party-razem"] },
};

// Sent with no party chosen.
export const Missing: Story = {
  args: { name: "", value: "", errorText: "Wybierz partię." },
};

export const Loading: Story = {
  args: { parties: { status: "loading" } },
};

export const Failed: Story = {
  args: { parties: { status: "failed" } },
};
