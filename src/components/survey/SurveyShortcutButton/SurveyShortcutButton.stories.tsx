import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, within } from "storybook/test";

import { SurveyShortcutButton } from "./SurveyShortcutButton";

const meta = {
  title: "Survey/SurveyShortcutButton",
  component: SurveyShortcutButton,
  args: {
    shortcut: "ArrowRight",
    type: "ghost",
    variant: "primary",
    children: "Pomiń",
    onClick: fn(),
  },
} satisfies Meta<typeof SurveyShortcutButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const PressedByItsKey: Story = {
  play: async ({ args }) => {
    await userEvent.keyboard("{ArrowRight}");

    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const KeyShownWithCtrl: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.keyboard("{Control>}");

    await expect(
      within(canvasElement).getByTestId("survey-answer-shortcut"),
    ).toBeVisible();
  },
};
