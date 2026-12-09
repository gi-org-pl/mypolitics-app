import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { MfaCodeForm } from "./MfaCodeForm";

// The code step fills its parent, as the sign-in card does. The stories
// follow the frames V08-V08c of the Figma page "Konto i logowanie - widoki
// (v1)", board 2.
const meta = {
  title: "Account/MfaCodeForm",
  component: MfaCodeForm,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: {
    method: "app",
    isSubmitting: false,
    headingLevel: 1,
    onSubmit: fn(),
    onMethodChange: fn(),
    onBack: fn(),
  },
} satisfies Meta<typeof MfaCodeForm>;

export default meta;

type Story = StoryObj<typeof meta>;

export const AppCode: Story = {};

export const RecoveryCode: Story = {
  args: { method: "recovery" },
};

export const WrongCode: Story = {
  args: { error: { kind: "invalid-code", attemptsLeft: 4 } },
};

export const Sending: Story = {
  args: { isSubmitting: true },
};
