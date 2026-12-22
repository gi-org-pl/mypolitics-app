import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { AdminQuizType } from "./AdminQuizType";

const meta: Meta<typeof AdminQuizType> = {
  title: "Admin/AdminQuizType",
  component: AdminQuizType,
  args: {
    type: "COMMUNITY",
    isLocked: false,
    isSaving: false,
    onChange: fn(),
    onSendAgain: fn(),
  },
};

export default meta;

type Story = StoryObj<typeof AdminQuizType>;

export const Community: Story = {};

export const Official: Story = { args: { type: "OFFICIAL" } };

// A save running: the choice waits, on the type asked for.
export const Saving: Story = { args: { type: "OFFICIAL", isSaving: true } };

// A published quiz: its type is shown and cannot be changed.
export const Locked: Story = { args: { type: "OFFICIAL", isLocked: true } };

export const Failed: Story = { args: { failure: { kind: "failed" } } };

// The quiz was taken back from review for the save and could not be sent
// again: it is a draft, sent for review again from here.
export const LeftADraft: Story = {
  args: {
    type: "OFFICIAL",
    failure: { kind: "withdrawn", isTypeSaved: true },
  },
};
