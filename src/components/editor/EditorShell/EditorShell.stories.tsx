import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import type { DraftStoreError } from "@/types/draft-store";
import type { DraftSaveStatus } from "@/types/editor";
import type { QuizDraft, QuizDraftTab } from "@/types/quiz-draft";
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
  ) =>
  (Story: () => React.ReactElement) => (
    <EditorShellScene
      value={createEditorDraftValue(draft, status, error)}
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

export const SendAdminAccount: Story = {
  decorators: [
    withDraft(createReadySampleQuiz(), "saved", "basics", "admin-account"),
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

export const InReview: Story = {
  decorators: [withDraft({ ...createReadySampleQuiz(), status: "in_review" })],
};

export const Phone: Story = {
  decorators: [withDraft(createSampleQuiz(), "saved", "questions")],
  globals: { viewport: { value: "iphone12" } },
};

export const PhoneWithItemsOpen: Story = {
  ...WithItemsOpen,
  globals: { viewport: { value: "iphone12" } },
};
