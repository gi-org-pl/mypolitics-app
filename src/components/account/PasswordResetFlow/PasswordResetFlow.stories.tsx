import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { AuthSessionProvider } from "@/components/shared/AuthSessionProvider/AuthSessionProvider";
import { createOfflineAuthClient } from "@/services/auth/client/createOfflineAuthClient";

import { PasswordResetFlow } from "./PasswordResetFlow";

// The page of a new password, without and with the token of the link
// (frames V16 and V18 of the Figma page "Konto i logowanie - widoki (v1)",
// board 4). The client reaches no server, so a press ends in the red notice.
const meta = {
  title: "Account/PasswordResetFlow",
  component: PasswordResetFlow,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  render: (args) => (
    <MemoryRouter>
      <AuthSessionProvider client={createOfflineAuthClient()}>
        <PasswordResetFlow {...args} />
      </AuthSessionProvider>
    </MemoryRouter>
  ),
} satisfies Meta<typeof PasswordResetFlow>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Request: Story = {};

export const NewPassword: Story = {
  args: { token: "token-from-the-link" },
};
