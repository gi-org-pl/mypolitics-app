import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { AuthSessionProvider } from "@/components/shared/AuthSessionProvider/AuthSessionProvider";
import { createOfflineAuthClient } from "@/services/auth/client/createOfflineAuthClient";
import type { DraftStoreError } from "@/types/draft-store";
import type { DraftSaveStatus } from "@/types/editor";
import type { QuizDraft, QuizDraftTab } from "@/types/quiz-draft";
import { setCopyValue } from "@/utils/quiz-draft/operations/setCopyValue";
import {
  createEmptyQuiz,
  createReadySampleQuiz,
  createSampleQuiz,
} from "@/utils/quiz-draft/sampleQuiz";

import { EditorShell } from "./EditorShell";
import {
  createEditorDraftValue,
  EditorShellScene,
  SAMPLE_PANELS,
} from "./EditorShell.fixtures";

const withDraft =
  (
    draft: QuizDraft,
    status?: DraftSaveStatus,
    tab?: QuizDraftTab,
    error?: DraftStoreError,
    account?: Parameters<typeof createEditorDraftValue>[3],
  ) =>
  (Story: () => React.ReactElement) => (
    <EditorShellScene
      value={createEditorDraftValue(draft, status, error, account)}
      tab={tab}
    >
      <Story />
    </EditorShellScene>
  );

const meta = {
  title: "Editor/EditorShell",
  component: EditorShell,
  args: { panels: SAMPLE_PANELS },
  parameters: {
    layout: "fullscreen",
    viewport: { options: INITIAL_VIEWPORTS },
  },
} satisfies Meta<typeof EditorShell>;

export default meta;

type Story = StoryObj<typeof meta>;

export const EmptyQuiz: Story = { decorators: [withDraft(createEmptyQuiz())] };

export const WithItems: Story = {
  decorators: [withDraft(createSampleQuiz(), "saved", "questions")],
};

// A title close to its limit is cut at the end and leaves the actions free.
export const LongTitle: Story = {
  decorators: [
    withDraft(
      setCopyValue(
        createSampleQuiz(),
        { entity: "quiz" },
        "title",
        "pl",
        "Czy Twoje poglądy na politykę miejską są bliższe pieszym czy kierowcom, a może rowerzystom i pasażerom komunikacji?",
      ),
    ),
  ],
};

export const WithItemsOpen: Story = {
  decorators: [withDraft(createSampleQuiz(), "saved", "questions")],
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { expanded: false }),
    );
  },
};

export const Ready: Story = {
  decorators: [withDraft(createReadySampleQuiz())],
};

export const Saving: Story = {
  decorators: [withDraft(createSampleQuiz(), "saving")],
};

export const SaveFailed: Story = {
  decorators: [withDraft(createSampleQuiz(), "failed")],
};

export const Conflict: Story = {
  decorators: [withDraft(createSampleQuiz(), "conflict")],
};

export const SendFailed: Story = {
  decorators: [withDraft(createReadySampleQuiz(), "saved", "basics", "remote")],
};

export const SendRefusedLanguage: Story = {
  decorators: [
    withDraft(
      createReadySampleQuiz(),
      "saved",
      "basics",
      "unsupported-language",
    ),
  ],
};

export const SendSignedOut: Story = {
  decorators: [
    withDraft(createReadySampleQuiz(), "saved", "basics", "signed-out"),
  ],
};

export const SendRefusedInUse: Story = {
  decorators: [withDraft(createReadySampleQuiz(), "saved", "basics", "in-use")],
};

export const WithdrawFailed: Story = {
  decorators: [
    withDraft(
      { ...createReadySampleQuiz(), status: "in_review" },
      "saved",
      "basics",
      "remote",
    ),
  ],
};

export const SavedOnAccount: Story = {
  decorators: [
    withDraft(createSampleQuiz(), "saved", "basics", undefined, {
      accountStatus: "saved",
    }),
  ],
};

export const SavingToAccount: Story = {
  decorators: [
    withDraft(createSampleQuiz(), "saved", "basics", undefined, {
      accountStatus: "pending",
    }),
  ],
};

export const SavedOnDeviceOffline: Story = {
  decorators: [
    withDraft(createReadySampleQuiz(), "saved", "basics", undefined, {
      accountStatus: "offline",
    }),
  ],
};

export const AccountSaveFailed: Story = {
  decorators: [
    withDraft(createSampleQuiz(), "saved", "basics", undefined, {
      accountStatus: "failed",
    }),
  ],
};

export const AccountConflict: Story = {
  decorators: [
    withDraft(createSampleQuiz(), "conflict", "basics", "account-conflict", {
      accountStatus: "conflict",
    }),
  ],
};

// The API found the sent quiz incomplete: the status line says it was not
// sent, and the to-do list holds what the API found.
export const SendNotReady: Story = {
  decorators: [
    withDraft(createReadySampleQuiz(), "saved", "basics", "not-ready", {
      accountStatus: "saved",
      reviewProblems: [
        { code: "missing_translation", entity: "quiz", field: "title" },
        { code: "one_category", entity: "category", field: "categories" },
      ],
    }),
  ],
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { expanded: false }),
    );
  },
};

export const InReview: Story = {
  decorators: [withDraft({ ...createReadySampleQuiz(), status: "in_review" })],
};

// An admin opened a published quiz in the editor: in place of the send,
// saving it as a new quiz, or publishing it as the quiz's new version.
// Fictional survey.
export const FromAPublishedQuiz: Story = {
  decorators: [
    (Story) => {
      const value = createEditorDraftValue({
        ...createReadySampleQuiz(),
        source: {
          kind: "api",
          ref: "1d4c6b8a-0003-4e2f-9a3b-5c7d9e1f2a3b",
          importedAt: "2026-12-13T10:00:00.000Z",
        },
      });

      return (
        <EditorShellScene
          value={{
            ...value,
            store: {
              ...value.store,
              readVersionTarget: async () => ({
                surveyId: "1d4c6b8a-0003-4e2f-9a3b-5c7d9e1f2a3b",
                needsOwner: true,
                publishes: true,
              }),
            },
          }}
        >
          <Story />
        </EditorShellScene>
      );
    },
  ],
};

// The same, with the dialog of the new version open.
export const FromAPublishedQuizPublishing: Story = {
  ...FromAPublishedQuiz,
  play: async ({ canvasElement }) => {
    await userEvent.click(
      await within(canvasElement).findByRole("button", {
        name: "Opublikuj nową wersję",
      }),
    );
  },
};

// An admin signed in with Google sent the quiz: it has no owner, and the
// banner leads to it in the moderation panel. Fictional account and survey.
export const InReviewSentByAnAdmin: Story = {
  decorators: [
    (Story) => {
      const value = createEditorDraftValue({
        ...createReadySampleQuiz(),
        status: "in_review",
      });

      return (
        <AuthSessionProvider
          client={createOfflineAuthClient({
            id: "story",
            email: "ala.nowak@example.com",
            name: "Ala Nowak",
            language: "pl",
            emailVerified: true,
            signedInWith: "google",
            termsUpToDate: true,
            mfaEnabled: false,
            roles: ["CREATOR", "ADMIN"],
          })}
        >
          <EditorShellScene
            value={{
              ...value,
              store: {
                ...value.store,
                readPublication: async () => ({
                  surveyId: "5a0e7c1b-3d2f-4e6a-9b8c-0000000000f1",
                  isPublic: false,
                  status: "in_review",
                }),
              },
            }}
          >
            <Story />
          </EditorShellScene>
        </AuthSessionProvider>
      );
    },
  ],
};

export const Phone: Story = {
  decorators: [withDraft(createSampleQuiz(), "saved", "questions")],
  globals: { viewport: { value: "iphone12" } },
};

export const PhoneWithItemsOpen: Story = {
  ...WithItemsOpen,
  globals: { viewport: { value: "iphone12" } },
};
