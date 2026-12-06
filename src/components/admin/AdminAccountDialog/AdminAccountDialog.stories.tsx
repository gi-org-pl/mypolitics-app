import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { AdminAccountDialog } from "./AdminAccountDialog";

const meta: Meta<typeof AdminAccountDialog> = {
  title: "Admin/AdminAccountDialog",
  component: AdminAccountDialog,
  args: { step: "suspend", isSending: false, onConfirm: fn(), onCancel: fn() },
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
};

export default meta;

type Story = StoryObj<typeof AdminAccountDialog>;

export const Suspend: Story = {};

export const Reinstate: Story = { args: { step: "reinstate" } };

export const MfaReset: Story = { args: { step: "mfa-reset" } };

// The API refused to suspend the last active admin.
export const LastAdmin: Story = {
  args: {
    failure: {
      kind: "conflict",
      message: "At least one admin account must remain.",
    },
  },
};

export const Phone: Story = {
  args: { step: "mfa-reset" },
  globals: { viewport: { value: "iphone12", isRotated: false } },
};
