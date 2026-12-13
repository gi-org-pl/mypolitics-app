import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  QUIZ_LENGTH_OPTIONS,
  QUIZ_RESULT_KIND_OPTIONS,
} from "@/constants/quiz-filters";
import { QUIZ_FINDER_ANY_ANSWER } from "@/constants/quiz-finder";
import { QUIZ_TAG_OPTIONS } from "@/constants/quiz-tags";

import { QuizOptionPicture } from "./QuizOptionPicture";

const OPTIONS = [
  ...QUIZ_TAG_OPTIONS,
  ...QUIZ_RESULT_KIND_OPTIONS,
  ...QUIZ_LENGTH_OPTIONS,
  { value: QUIZ_FINDER_ANY_ANSWER.id, icon: QUIZ_FINDER_ANY_ANSWER.icon },
];

const meta = {
  title: "Shared/QuizOptionPicture",
  component: QuizOptionPicture,
  args: { icon: QUIZ_TAG_OPTIONS[0]?.icon ?? QUIZ_FINDER_ANY_ANSWER.icon },
} satisfies Meta<typeof QuizOptionPicture>;

export default meta;

type Story = StoryObj<typeof meta>;

// The picture of every option of the finder's questions, in their order, at
// the sizes the finder draws them: on an answer, over a question and in a
// pill of the summary. The picture takes the size of its parent, so each
// row gives it one, as the places that draw it do.
export const AllOptions: Story = {
  render: () => (
    <ul className="flex flex-col gap-3">
      {["size-7", "size-8", "size-12"].map((size) => (
        <li key={size} className="flex flex-wrap gap-2">
          {OPTIONS.map(({ value, icon }) => (
            <span key={value} className={`flex ${size}`}>
              <QuizOptionPicture icon={icon} />
            </span>
          ))}
        </li>
      ))}
    </ul>
  ),
};
