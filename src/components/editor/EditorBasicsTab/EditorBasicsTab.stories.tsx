import type { Meta, StoryObj } from "@storybook/react-vite";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import {
  createEditorDraftValue,
  EditorShellScene,
} from "@/components/editor/EditorShell/EditorShell.fixtures";
import { AuthSessionProvider } from "@/components/shared/AuthSessionProvider/AuthSessionProvider";
import { createOfflineAuthClient } from "@/services/auth/client/createOfflineAuthClient";
import type { Account } from "@/types/auth";
import { createSampleQuiz } from "@/utils/quiz-draft/sampleQuiz";

import { EditorBasicsTab } from "./EditorBasicsTab";

// Fictional.
const CREATOR: Account = {
  id: "story",
  email: "ala.nowak@example.com",
  name: "Ala Nowak",
  language: "pl",
  emailVerified: true,
  signedInWith: "google",
  termsUpToDate: true,
  termsAcceptedAt: "2026-10-01",
  mfaEnabled: false,
  roles: ["CREATOR"],
};

const withAccount = (account: Account) => () => (
  <AuthSessionProvider client={createOfflineAuthClient(account)}>
    <EditorShellScene value={createEditorDraftValue(createSampleQuiz())}>
      <EditorBasicsTab />
    </EditorShellScene>
  </AuthSessionProvider>
);

const meta = {
  title: "Editor/EditorBasicsTab",
  component: EditorBasicsTab,
  parameters: {
    layout: "fullscreen",
    viewport: { options: INITIAL_VIEWPORTS },
  },
} satisfies Meta<typeof EditorBasicsTab>;

export default meta;

type Story = StoryObj<typeof meta>;

// A creator: the quiz has no logo or banner controls.
export const Creator: Story = { render: withAccount(CREATOR) };

// An admin: the logo and the banner are addresses to paste.
export const Admin: Story = {
  render: withAccount({ ...CREATOR, roles: ["CREATOR", "ADMIN"] }),
};
