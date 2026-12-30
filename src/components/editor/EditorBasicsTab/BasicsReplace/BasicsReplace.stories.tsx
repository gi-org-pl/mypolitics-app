import type { Meta, StoryObj } from "@storybook/react-vite";
import { userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { createSampleQuiz } from "@/utils/quiz-draft/sampleQuiz";
import { EditorDraftScene } from "@/utils/vitest/editor/EditorDraftScene";

import { BasicsReplace } from "./BasicsReplace";

// Fictional: a file of a quiz read from the API.
const FILE_DRAFT = {
  ...createSampleQuiz(),
  id: "00000000-0000-4000-8000-0000000000aa",
  copies: [
    { key: "title", lang: "pl", value: "Transport w mieście: druga wersja" },
  ],
  source: {
    kind: "api",
    ref: "4f1e2d3c-5b6a-4798-8a9b-0c1d2e3f4a5b",
    importedAt: "2026-12-01T12:00:00.000Z",
  },
};

const pickFile = async (canvasElement: HTMLElement, content: string) => {
  const input = canvasElement.querySelector<HTMLInputElement>("input");

  if (input)
    await userEvent.upload(
      input,
      new File([content], "transport-druga-wersja.json", {
        type: "application/json",
      }),
    );
};

const meta = {
  title: "Editor/BasicsReplace",
  component: BasicsReplace,
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
  decorators: [
    (Story) => (
      <EditorDraftScene draft={createSampleQuiz()}>
        <Story />
      </EditorDraftScene>
    ),
  ],
} satisfies Meta<typeof BasicsReplace>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// The dialog compares the quiz with the file, here of another quiz.
export const Confirming: Story = {
  play: async ({ canvasElement }) => {
    await pickFile(canvasElement, JSON.stringify(FILE_DRAFT));
    await within(canvasElement.ownerDocument.body).findByRole("dialog");
  },
};

// The file's content is in, with the way back.
export const Replaced: Story = {
  play: async ({ canvasElement }) => {
    const page = within(canvasElement.ownerDocument.body);

    await pickFile(canvasElement, JSON.stringify(FILE_DRAFT));
    (await page.findByRole("slider")).focus();
    await userEvent.keyboard("{End}");
    await page.findByRole("button", { name: "Cofnij" });
  },
};

export const RefusedFile: Story = {
  play: async ({ canvasElement }) => {
    await pickFile(canvasElement, "{}");
    await within(canvasElement).findByRole("alert");
  },
};
