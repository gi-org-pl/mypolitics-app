import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn, userEvent, within } from "storybook/test";

import { EditorDragAndDrop } from "@/components/editor/EditorDragAndDrop/EditorDragAndDrop";
import { AnswerList } from "./AnswerList";
import { CUSTOM_ANSWERS, SCALE_ANSWERS } from "./AnswerList.fixtures";
import type { AnswerListItem } from "./AnswerList.types";

const meta = {
  title: "Editor/AnswerList",
  component: AnswerList,
  args: {
    questionId: "q1",
    answers: SCALE_ANSWERS,
    onTextChange: fn(),
    onStepChange: fn(),
    onWeightChange: fn(),
    onReorder: fn(),
    onAdd: fn(),
    onAddScale: fn(),
  },
  // The story keeps the answers, so typing, picking and moving show their
  // result. The drag layer the editor puts around its tabs adds no look.
  render: function Render(args) {
    const [answers, setAnswers] = useState<AnswerListItem[]>([...args.answers]);
    const change = (id: string, patch: Partial<AnswerListItem>) =>
      setAnswers((list) =>
        list.map((answer) =>
          answer.id === id ? { ...answer, ...patch } : answer,
        ),
      );
    const reorder = (ids: string[]) =>
      setAnswers((list) =>
        ids.map(
          (id) => list.find((answer) => answer.id === id) as AnswerListItem,
        ),
      );

    return (
      <EditorDragAndDrop
        onDrop={(action) => {
          if (action.type !== "reorder") return;

          const ids = answers.map(({ id }) => id);
          const next = ids.filter((id) => id !== action.activeId);

          next.splice(ids.indexOf(action.overId), 0, action.activeId);
          reorder(next);
        }}
      >
        <AnswerList
          {...args}
          answers={answers}
          onTextChange={(id, text) => change(id, { text })}
          onStepChange={(id, step) => change(id, { step })}
          onWeightChange={(id, weight) => change(id, { weight })}
          onReorder={reorder}
          onAdd={(text) =>
            setAnswers((list) => [
              ...list,
              { id: `n${list.length}`, text, step: null, weight: 1 },
            ])
          }
        />
      </EditorDragAndDrop>
    );
  },
} satisfies Meta<typeof AnswerList>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Scale: Story = {};

export const CustomAnswers: Story = { args: { answers: CUSTOM_ANSWERS } };

export const Empty: Story = { args: { answers: [] } };

export const StepMenuOpen: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "Stopień odpowiedzi: Zgadzam się",
      }),
    );
  },
};

export const RepeatedStep: Story = {
  args: {
    answers: [
      ...SCALE_ANSWERS.slice(0, 2),
      { id: "a5", text: "Raczej się zgadzam", step: "agree", weight: 1 },
    ],
  },
};

export const OverTheLimit: Story = {
  args: {
    answers: Array.from({ length: 13 }, (_, index) => ({
      id: `l${index}`,
      text: `Odpowiedź ${index + 1}`,
      step: null,
      weight: 1,
    })),
  },
};
