import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn } from "storybook/test";

import { GlossaryProvider } from "@/components/shared/GlossaryProvider/GlossaryProvider";
import type { AccountClient, AuthSessionValue } from "@/types/auth";
import type { QuizDraft } from "@/types/quiz-draft";
import { AuthSessionContext } from "@/utils/auth/authSessionContext";
import { createSampleQuiz } from "@/utils/quiz-draft/sampleQuiz";

import { EditorViewer } from "./EditorViewer";

const SAMPLE = createSampleQuiz();

// The session the image fields read, without a client behind it.
const SESSION: AuthSessionValue = {
  session: { status: "signed-out" },
  client: {} as AccountClient,
  setSignedIn: () => undefined,
  signOut: async () => true,
  refresh: async () => undefined,
};

const withTitle = (title: string): QuizDraft => ({
  ...SAMPLE,
  copies: SAMPLE.copies.map((copy) =>
    copy.key === "title" ? { ...copy, value: title } : copy,
  ),
});

const meta: Meta<typeof EditorViewer> = {
  title: "Editor/EditorViewer",
  component: EditorViewer,
  args: {
    draft: SAMPLE,
    backLink: { to: "/admin/quizzes/quiz", label: "Moderacja" },
    onEdit: fn(),
  },
  decorators: [
    (Story, { parameters }) => (
      <AuthSessionContext value={SESSION}>
        <MemoryRouter
          initialEntries={[
            `/admin/quizzes/quiz/editor${parameters.search ?? ""}`,
          ]}
        >
          <GlossaryProvider sampleQuizHref="/">
            <div className="mx-auto box-content max-w-300 md:px-4 md:py-8">
              <Story />
            </div>
          </GlossaryProvider>
        </MemoryRouter>
      </AuthSessionContext>
    ),
  ],
  parameters: { layout: "fullscreen" },
};

export default meta;

type Story = StoryObj<typeof EditorViewer>;

export const Basics: Story = {};

export const Questions: Story = { parameters: { search: "?tab=questions" } };

export const Results: Story = { parameters: { search: "?tab=results" } };

// Someone who may read the quiz and not edit it.
export const Reader: Story = {
  args: { onEdit: undefined },
  parameters: { search: "?tab=questions" },
};

export const LongTitle: Story = {
  args: {
    draft: withTitle(
      "Transport publiczny w małych miejscowościach - co jest dla Ciebie najważniejsze i kto za to zapłaci?",
    ),
  },
  parameters: { search: "?tab=questions" },
};

export const Opening: Story = { args: { isOpening: true } };

export const OpeningFailed: Story = {
  args: { isOpenFailed: true },
  parameters: { search: "?tab=questions" },
};
