import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { GlossaryProvider } from "@/components/shared/GlossaryProvider/GlossaryProvider";
import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import type { QuizDraftStore } from "@/types/draft-store";
import { createSampleQuiz } from "@/utils/quiz-draft/sampleQuiz";

import { EditorDraftPage } from "./EditorDraftPage";

const SAMPLE = createSampleQuiz();

// The sample quiz with nothing but its title and description: no
// orientation, category, question, axis or module yet.
const EMPTY = {
  ...SAMPLE,
  orientations: [],
  categories: [],
  questions: [],
  axes: [],
  resultModules: [],
};

const withDraft = (draft = SAMPLE): QuizDraftStore => {
  const store = createMemoryDraftStore();

  void store.create(draft);

  return store;
};

const meta = {
  title: "Editor/EditorDraftPage",
  component: EditorDraftPage,
  args: { draftId: SAMPLE.id, store: withDraft() },
  decorators: [
    (Story, { parameters }) => (
      <MemoryRouter
        initialEntries={[`/editor/${SAMPLE.id}${parameters.search ?? ""}`]}
      >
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

export const EmptyQuiz: Story = { args: { store: withDraft(EMPTY) } };

export const EmptyQuizPhone: Story = {
  args: { store: withDraft(EMPTY) },
  globals: { viewport: { value: "iphone12" } },
};

// Pytania of the sample quiz, opened by its address.
export const Questions: Story = { parameters: { search: "?tab=questions" } };

// Pytania with the third question open on Dopasowanie.
export const QuestionsMatching: Story = {
  parameters: { search: "?tab=questions" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = within(
      await canvas.findByRole("group", { name: "Pytanie 3" }),
    );

    await userEvent.click(card.getByRole("button", { name: "Pytanie 3" }));
    await userEvent.click(card.getByRole("tab", { name: "Dopasowanie" }));
  },
};

// Pytania with the Kategorie panel open.
export const QuestionsCategories: Story = {
  parameters: { search: "?tab=questions" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(
      await canvas.findByRole("button", { name: "Kategorie" }),
    );
  },
};

// Pytania of a quiz with no question yet: the search and the outline
// question.
export const QuestionsEmpty: Story = {
  args: { store: withDraft(EMPTY) },
  parameters: { search: "?tab=questions" },
};

// Wyniki of the sample quiz: the result screen being composed and the panel
// of module types.
export const Results: Story = { parameters: { search: "?tab=results" } };

// Wyniki with the compass's settings open.
export const ResultsSettings: Story = {
  parameters: { search: "?tab=results" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(
      await canvas.findByRole("button", { name: /^Ustawienia modułu: Kompas/ }),
    );
  },
};

// Wyniki of a quiz with no module yet.
export const ResultsEmpty: Story = {
  args: { store: withDraft(EMPTY) },
  parameters: { search: "?tab=results" },
};

// Wyniki on a phone: the modules one under the other and "Dodaj moduł".
export const ResultsPhone: Story = {
  parameters: { search: "?tab=results" },
  globals: { viewport: { value: "iphone12" } },
};
