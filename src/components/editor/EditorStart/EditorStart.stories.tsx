import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn, userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import type { QuizDraftStore } from "@/types/draft-store";
import { createReadySampleQuiz } from "@/utils/quiz-draft/sampleQuiz";

import { EditorStart } from "./EditorStart";

// A store holding one draft of the author's, so "Z innego quizu" lists it
// beside the sample and the public quizzes.
const withDraft = (): QuizDraftStore => {
  const store = createMemoryDraftStore();
  const draft = createReadySampleQuiz();

  void store.create({
    ...draft,
    id: "00000000-0000-4000-8000-0000000000aa",
    copies: [{ key: "title", lang: "pl", value: "Budżet obywatelski - test" }],
  });

  return store;
};

const meta = {
  title: "Editor/EditorStart",
  component: EditorStart,
  args: {
    store: withDraft(),
    onCreated: fn(),
    readProject: async () => ({ ok: true, draft: createReadySampleQuiz() }),
  },
  parameters: {
    layout: "fullscreen",
    viewport: { options: INITIAL_VIEWPORTS },
  },
} satisfies Meta<typeof EditorStart>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Choice: Story = {};

export const Samodzielnie: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole("radio", { name: /Samodzielnie/ }));
    await userEvent.type(
      canvas.getByRole("textbox", { name: "Tytuł quizu" }),
      "Budżet obywatelski 2026",
    );
  },
};

export const ZInnegoQuizu: Story = {
  name: "Z innego quizu",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(
      canvas.getByRole("radio", { name: /Z innego quizu/ }),
    );
    await userEvent.type(
      canvas.getByRole("textbox", { name: "Tytuł nowego quizu" }),
      "Budżet obywatelski 2026",
    );
    await userEvent.click(
      await canvas.findByRole("radio", { name: /Budżet obywatelski - test/ }),
    );
    await userEvent.click(
      await canvas.findByRole("checkbox", { name: /Moduły wyników/ }),
    );
    await userEvent.click(canvas.getByRole("button", { name: /zmień/ }));
  },
};

export const ZPliku: Story = {
  name: "Z pliku",
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole("radio", { name: /Z pliku/ }));
    await userEvent.type(
      canvas.getByRole("textbox", { name: "albo wklej treść pliku" }),
      "to nie jest szkic",
    );
  },
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone12" } },
  play: ZInnegoQuizu.play,
};
