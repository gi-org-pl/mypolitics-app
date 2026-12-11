import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import type { AiReplyProblem } from "@/types/ai-authoring";
import { createReadySampleQuiz } from "@/utils/quiz-draft/sampleQuiz";

import { StartAiForm } from "./StartAiForm";

const PROBLEMS: AiReplyProblem[] = [
  {
    code: "duplicate-id",
    place: { list: "orientations", index: 1 },
    field: "id",
    value: "piesi",
  },
  {
    code: "unknown-orientation",
    place: { list: "questions", index: 2, answer: 1 },
    field: "effects",
    value: "tramwaje",
  },
  {
    code: "unknown-value",
    place: { list: "axes", index: 0 },
    field: "kind",
    value: "diagonal",
  },
];

const meta = {
  title: "Editor/EditorStart/StartAiForm",
  component: StartAiForm,
  args: {
    reply: { text: "", name: "" },
    onReplyChange: fn(),
  },
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
} satisfies Meta<typeof StartAiForm>;

export default meta;

type Story = StoryObj<typeof meta>;

// Nothing pasted yet: the three steps, ChatGPT chosen.
export const Empty: Story = {};

export const NotAQuiz: Story = {
  args: {
    reply: { text: "Zacznijmy od tematu. O czym ma być quiz?", name: "" },
    read: { ok: false, problems: [{ code: "no-json" }] },
  },
};

export const Problems: Story = {
  args: {
    reply: { text: "```json\n{ … }\n```", name: "" },
    read: { ok: false, problems: PROBLEMS },
  },
};

// More problems than the list shows: the rest are counted.
export const ManyProblems: Story = {
  args: {
    reply: { text: "```json\n{ … }\n```", name: "" },
    read: {
      ok: false,
      problems: [...PROBLEMS, ...PROBLEMS, ...PROBLEMS],
    },
  },
};

export const Preview: Story = {
  args: {
    reply: { text: "```json\n{ … }\n```", name: "" },
    read: { ok: true, draft: createReadySampleQuiz(), skipped: 0 },
  },
};

export const PreviewWithSkipped: Story = {
  args: {
    reply: { text: "{}", name: "quiz.json" },
    read: { ok: true, draft: createReadySampleQuiz(), skipped: 3 },
  },
};

export const Phone: Story = {
  ...Preview,
  globals: { viewport: { value: "iphone12" } },
};
