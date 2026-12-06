import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { fn, userEvent, within } from "storybook/test";

import { EditorDragAndDrop } from "@/components/editor/EditorDragAndDrop/EditorDragAndDrop";
import { OrientationPill } from "@/components/shared/OrientationPill/OrientationPill";
import { readAnswerTargetId } from "@/utils/editor-dnd/readAnswerTargetId";

import { AnswerMatching } from "./AnswerMatching";
import {
  CUSTOM_MATCHING_ANSWERS,
  MATCHED_ANSWERS,
  MATCHING_GROUPS,
  MATCHING_ORIENTATIONS,
  MatchingPoolPill,
  toMatchingOrientations,
  UNMATCHED_ANSWERS,
} from "./AnswerMatching.fixtures";
import type { MatchingAnswer } from "./AnswerMatching.types";

const meta = {
  title: "Editor/AnswerMatching",
  component: AnswerMatching,
  args: {
    questionId: "q3",
    answers: MATCHED_ANSWERS,
    groups: MATCHING_GROUPS,
    onChange: fn(),
  },
  // The story keeps the answers, so picking, removing and dropping show
  // their result. The drag layer the editor puts around its tabs adds no
  // look; the pool stands in for the tab's side panel.
  render: function Render(args, { parameters }) {
    const [answers, setAnswers] = useState<MatchingAnswer[]>([...args.answers]);
    const change = (answerId: string, ids: readonly string[]) =>
      setAnswers((list) =>
        list.map((answer) =>
          answer.id === answerId
            ? { ...answer, orientations: toMatchingOrientations(ids) }
            : answer,
        ),
      );

    return (
      <EditorDragAndDrop
        renderOverlay={(dragged) =>
          dragged.kind === "orientation" ? (
            <OrientationPill
              orientation={
                MATCHING_ORIENTATIONS.find(
                  ({ id }) => id === dragged.orientationId,
                ) ?? { name: dragged.label }
              }
              variant="dragged"
            />
          ) : null
        }
        onDrop={(action) => {
          const target =
            action.type === "place"
              ? readAnswerTargetId(action.targetId)
              : null;
          const answer = answers.find(({ id }) => id === target?.answerId);

          if (action.type !== "place" || !answer) return;

          change(answer.id, [
            ...answer.orientations.map(({ id }) => id),
            action.orientationId,
          ]);
        }}
      >
        {parameters.hasPool && (
          <div className="mb-6 flex flex-wrap gap-2">
            {MATCHING_ORIENTATIONS.map((orientation) => (
              <MatchingPoolPill
                key={orientation.id}
                orientation={orientation}
              />
            ))}
          </div>
        )}
        <AnswerMatching {...args} answers={answers} onChange={change} />
      </EditorDragAndDrop>
    );
  },
} satisfies Meta<typeof AnswerMatching>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Matched: Story = {};

// One answer without orientations says it does not count; that is fine.
export const UnmatchedAnswer: Story = {
  args: {
    answers: MATCHED_ANSWERS.map((answer) =>
      answer.id === "a2" ? { ...answer, orientations: [] } : answer,
    ),
  },
};

// No answer counts: every block has a red edge.
export const Unmatched: Story = { args: { answers: UNMATCHED_ANSWERS } };

export const CustomAnswers: Story = {
  args: { answers: CUSTOM_MATCHING_ANSWERS },
};

// Pills of the pool dragged onto the answers: the answer under the pill
// turns ash with a dashed edge, and takes the pill.
export const Dragging: Story = { parameters: { hasPool: true } };

// On a phone the plus opens the picker as a sheet.
export const Phone: Story = {
  globals: { viewport: { value: "mobile1", isRotated: false } },
};

// The plus of an answer opens the picker under it; any number can be
// ticked.
export const PickerOpen: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "Dodaj orientację: Zgadzam się",
      }),
    );
  },
};

export const PhonePicker: Story = {
  globals: { viewport: { value: "mobile1", isRotated: false } },
  play: PickerOpen.play,
};
