import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  agree,
  disagree,
  people,
  stronglyAgree,
  stronglyDisagree,
} from "../AnswerScale.fixtures";
import { ScaleStops } from "./ScaleStops";

const meta = {
  title:
    "Results/ResultsComparison/ComparisonViews/ComparisonQuestions/AnswerScale/ScaleStops",
  component: ScaleStops,
  args: {
    drawing: {
      stops: [
        { position: 0, answer: stronglyAgree, people: [] },
        { position: 1, answer: agree, people: [0] },
        { position: 2, answer: disagree, people: [] },
        { position: 3, answer: stronglyDisagree, people: [1] },
      ],
      gap: { from: 1, to: 3 },
    },
    people,
  },
} satisfies Meta<typeof ScaleStops>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithGap: Story = {};
