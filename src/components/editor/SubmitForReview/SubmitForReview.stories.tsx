import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { SubmitForReview } from "./SubmitForReview";

const meta = {
  title: "Editor/SubmitForReview",
  component: SubmitForReview,
  args: {
    status: "draft",
    blockingCount: 0,
    onRequestReview: async () => true,
    onWithdraw: async () => true,
  },
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
} satisfies Meta<typeof SubmitForReview>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Ready: Story = {};

export const Blocked: Story = { args: { blockingCount: 3 } };

export const Confirm: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "Wyślij do sprawdzenia",
      }),
    );
  },
};

export const Waiting: Story = { args: { status: "in_review" } };

export const Withdraw: Story = {
  args: { status: "in_review" },
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "Wycofaj, aby edytować",
      }),
    );
  },
};

export const Phone: Story = {
  args: { blockingCount: 3 },
  globals: { viewport: { value: "iphone12" } },
};
