import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { GlossaryProvider } from "@/components/shared/GlossaryProvider/GlossaryProvider";
import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import type { QuizDraftStore } from "@/types/draft-store";
import { createSampleQuiz } from "@/utils/quiz-draft/sampleQuiz.fixtures";

import { EditorDraftPage } from "./EditorDraftPage";

const SAMPLE = createSampleQuiz();

const withSample = (): QuizDraftStore => {
  const store = createMemoryDraftStore();

  void store.create(SAMPLE);

  return store;
};

const meta = {
  title: "Editor/EditorDraftPage",
  component: EditorDraftPage,
  args: { draftId: SAMPLE.id, store: withSample() },
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={[`/editor/${SAMPLE.id}`]}>
        <GlossaryProvider sampleQuizHref="/">
          <Story />
        </GlossaryProvider>
      </MemoryRouter>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    viewport: { options: INITIAL_VIEWPORTS },
  },
} satisfies Meta<typeof EditorDraftPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Draft: Story = {};

export const Loading: Story = {
  args: {
    store: { ...createMemoryDraftStore(), load: () => new Promise(() => {}) },
  },
};

export const NotFound: Story = { args: { draftId: "missing" } };

export const Unreadable: Story = {
  args: {
    store: {
      ...createMemoryDraftStore(),
      load: async () => ({ ok: false, error: "unreadable" }),
    },
  },
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone12" } },
};
