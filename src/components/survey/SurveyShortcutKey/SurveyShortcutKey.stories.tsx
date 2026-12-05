import type { Meta, StoryObj } from "@storybook/react-vite";

import { SurveyShortcutKey } from "./SurveyShortcutKey";

const meta = {
  title: "Survey/SurveyShortcutKey",
  component: SurveyShortcutKey,
  args: { shortcut: "ArrowLeft" },
} satisfies Meta<typeof SurveyShortcutKey>;

export default meta;

type Story = StoryObj<typeof meta>;

export const ArrowLeft: Story = {};

export const ArrowRight: Story = { args: { shortcut: "ArrowRight" } };

export const Space: Story = { args: { shortcut: "Space" } };

export const Backspace: Story = { args: { shortcut: "Backspace" } };

export const Below: Story = {
  args: { shortcut: "Backspace", placement: "below" },
  decorators: [
    (Story) => (
      <div className="relative size-12 rounded-full border border-gi-dark-ash">
        <Story />
      </div>
    ),
  ],
};
