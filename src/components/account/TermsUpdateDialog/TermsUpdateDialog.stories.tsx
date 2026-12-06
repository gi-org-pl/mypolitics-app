import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { AuthSessionProvider } from "@/components/shared/AuthSessionProvider/AuthSessionProvider";
import { createOfflineAuthClient } from "@/services/auth/client/createOfflineAuthClient";

import { TermsUpdateDialog } from "./TermsUpdateDialog";

// "Zmieniliśmy Regulamin" over the page (frame V35 of the Figma page "Konto
// i logowanie - widoki (v1)", board 5): a bottom sheet on a phone, a modal
// from the tablet width up. The client reaches no server, so "Akceptuję"
// ends in the red notice.
const meta = {
  title: "Account/TermsUpdateDialog",
  component: TermsUpdateDialog,
  parameters: {
    layout: "fullscreen",
    viewport: { options: INITIAL_VIEWPORTS },
  },
  render: () => (
    <AuthSessionProvider client={createOfflineAuthClient()}>
      <TermsUpdateDialog />
    </AuthSessionProvider>
  ),
} satisfies Meta<typeof TermsUpdateDialog>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};
