import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { AdminQuizMoveDialog } from "./AdminQuizMoveDialog";

const meta: Meta<typeof AdminQuizMoveDialog> = {
  title: "Admin/AdminQuizMoveDialog",
  component: AdminQuizMoveDialog,
  args: { move: "approve", isSending: false, onConfirm: fn(), onCancel: fn() },
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
};

export default meta;

type Story = StoryObj<typeof AdminQuizMoveDialog>;

export const Approve: Story = {};

export const SendBack: Story = { args: { move: "send-back" } };

export const Reject: Story = { args: { move: "reject" } };

export const Remove: Story = { args: { move: "remove" } };

export const ReviewerRequired: Story = {
  args: { move: "approve", failure: { kind: "reviewer-required" } },
};

export const Failed: Story = {
  args: { move: "approve", failure: { kind: "failed" } },
};

export const Phone: Story = {
  args: { move: "send-back" },
  globals: { viewport: { value: "iphone12", isRotated: false } },
};
