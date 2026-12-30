import type { Meta, StoryObj } from "@storybook/react-vite";
import { useRef } from "react";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { QUIZ_BACKGROUND_STYLES } from "@/constants/quiz-background";
import type {
  QuizBackgroundMode,
  QuizBackgroundStyle,
} from "@/types/quiz-background";
import { getQuizBackgroundStyle } from "@/utils/quiz-background/getQuizBackgroundStyle";

import { QuizBackground } from "./QuizBackground";
import type { QuizBackgroundProps } from "./QuizBackground.types";

// The colours of the identity quiz's first orientations.
const IDENTITY_COLORS = ["#945BA4", "#4EB96F", "#0092B8", "#E54C3C"];

// A slug for each of the twenty styles, the first one found in order.
const SLUG_OF_STYLE = new Map<QuizBackgroundStyle, string>();

for (let index = 0; SLUG_OF_STYLE.size < 20; index += 1) {
  const style = getQuizBackgroundStyle(`quiz-${index}`);

  if (!SLUG_OF_STYLE.has(style)) SLUG_OF_STYLE.set(style, `quiz-${index}`);
}

// The background needs what every band gives it: a positioned parent whose
// size it fills, and the text it keeps calm around. This is that band, as
// the landing page draws it; it adds no surface of its own.
const Band = (
  props: Omit<QuizBackgroundProps, "textRef"> & { title: string },
) => {
  const textRef = useRef<HTMLHeadingElement>(null);
  const textColor = props.mode === "dark" ? "text-white" : "text-gi-primary";

  return (
    <section className="relative flex min-h-80 w-full flex-col justify-center overflow-hidden md:min-h-100">
      <QuizBackground {...props} textRef={textRef} />
      <div className="relative mx-auto box-content max-w-300 px-4 md:px-8">
        <h2
          ref={textRef}
          className={`max-w-160 font-(family-name:--font-family-poppins) text-4xl leading-11 font-bold md:text-[56px] md:leading-16 ${textColor}`}
        >
          {props.title}
        </h2>
      </div>
    </section>
  );
};

const AllStyles = ({ mode }: { mode: QuizBackgroundMode }) => (
  <div className="flex w-full flex-col">
    {QUIZ_BACKGROUND_STYLES.map((style) => (
      <Band
        key={style}
        slug={SLUG_OF_STYLE.get(style) ?? style}
        colors={IDENTITY_COLORS}
        mode={mode}
        title={style}
      />
    ))}
  </div>
);

const meta = {
  title: "Quiz/QuizBackground",
  component: QuizBackground,
  parameters: {
    layout: "fullscreen",
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { slug: "qt-2025", colors: IDENTITY_COLORS, mode: "dark" },
  render: (args) => <Band {...args} title="Quiz Tożsamościowy" />,
} satisfies Meta<typeof QuizBackground>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Dark: Story = {};

export const Light: Story = { args: { mode: "light" } };

export const WithoutOrientationColors: Story = {
  args: { slug: "filozoficzny", colors: [] },
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};

export const PhoneLight: Story = {
  args: { mode: "light" },
  globals: { viewport: { value: "iphone6" } },
};

// Drag the bottom right corner: the picture stays while the size changes and
// fades to the one of the new size once the corner rests.
export const Resizable: Story = {
  render: (args) => (
    <div className="grid h-100 max-w-full resize overflow-hidden">
      <Band {...args} title="Quiz Tożsamościowy" />
    </div>
  ),
};

export const AllStylesDark: Story = {
  render: () => <AllStyles mode="dark" />,
};

export const AllStylesLight: Story = {
  render: () => <AllStyles mode="light" />,
};

export const AllStylesPhone: Story = {
  render: () => <AllStyles mode="dark" />,
  globals: { viewport: { value: "iphone6" } },
};
