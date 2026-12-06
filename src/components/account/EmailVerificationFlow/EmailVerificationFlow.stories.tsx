import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { AuthSessionProvider } from "@/components/shared/AuthSessionProvider/AuthSessionProvider";
import { createOfflineAuthClient } from "@/services/auth/client/createOfflineAuthClient";

import { EmailVerificationFlow } from "./EmailVerificationFlow";

// The page of the confirmation link, with and without the token (frames
// V13 and V15 of the Figma page "Konto i logowanie - widoki (v1)", board 4).
// The client reaches no server, so a press ends in the red notice.
const meta = {
  title: "Account/EmailVerificationFlow",
  component: EmailVerificationFlow,
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  render: (args) => (
    <MemoryRouter>
      <AuthSessionProvider client={createOfflineAuthClient()}>
        <EmailVerificationFlow {...args} />
      </AuthSessionProvider>
    </MemoryRouter>
  ),
} satisfies Meta<typeof EmailVerificationFlow>;

export default meta;

type Story = StoryObj<typeof meta>;

export const SetPassword: Story = {
  args: { token: "token-from-the-link" },
};

export const LinkExpired: Story = {};
