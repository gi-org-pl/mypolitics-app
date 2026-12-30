import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { INITIAL_VIEWPORTS } from "storybook/viewport";
import type { QuizCatalogueEntry } from "@/types/quiz-catalogue";
import { storeSurveyRecord } from "@/utils/survey/session/hasStartedSurvey.fixtures";
import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";

import { QuizCard } from "./QuizCard";

const quizOf = (slug: string): QuizCatalogueEntry =>
  QUIZ_CATALOGUE.find((quiz) => quiz.slug === slug) ?? QUIZ_CATALOGUE[0];

const IDENTITY = quizOf("qt-2025");
const PRESIDENTIAL = quizOf("prezydencki2025");
const NINETIES = quizOf("test-polityczny-lat-90");
const ELECTORAL_WITH_LOGO = quizOf("wyborczy-2023");
const LONG_NAME = quizOf("preferencje-muzyczne");

const meta = {
  title: "Shared/QuizCard",
  component: QuizCard,
  // The card is a link to the quiz's page, which needs a router; the
  // decorator adds nothing visible.
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { quiz: IDENTITY },
} satisfies Meta<typeof QuizCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ElectoralWithLogo: Story = {
  args: { quiz: ELECTORAL_WITH_LOGO },
};

export const LongName: Story = {
  args: { quiz: LONG_NAME },
};

export const FewOrientations: Story = {
  args: {
    quiz: { ...LONG_NAME, orientations: LONG_NAME.orientations.slice(0, 2) },
  },
};

export const NoOrientations: Story = {
  args: { quiz: { ...IDENTITY, orientations: [] } },
};

// Three tiles of a row, one of them with a title on two lines: their chips
// stand on one line. The grid is the row the cards are drawn in, nothing
// more.
export const RowOfTiles: Story = {
  render: () => (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {[IDENTITY, LONG_NAME, ELECTORAL_WITH_LOGO].map((quiz) => (
        <li key={quiz.slug} className="min-w-0">
          <QuizCard quiz={quiz} />
        </li>
      ))}
    </ul>
  ),
};

export const PhoneRow: Story = {
  args: { layout: "row" },
  globals: { viewport: { value: "iphone6" } },
};

export const PhoneRowWithLogo: Story = {
  args: { layout: "row", quiz: ELECTORAL_WITH_LOGO },
  globals: { viewport: { value: "iphone6" } },
};

export const PhoneRowLongName: Story = {
  args: { layout: "row", quiz: LONG_NAME },
  globals: { viewport: { value: "iphone6" } },
};

// Names whose longest word is wider than the row at the title's size, on the
// narrowest phone: the word gets smaller and never breaks in the middle.
const LONG_WORDS = [
  "Quiz Tożsamościowy",
  "Test Socjaldemokratyczny",
  "PROGRAMOWANIE PAŃSTWA",
  "Spór konstytucjonalistyczny",
];

export const PhoneRowLongWords: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      {LONG_WORDS.map((name) => (
        <QuizCard key={name} quiz={{ ...LONG_NAME, name }} layout="row" />
      ))}
    </div>
  ),
  globals: { viewport: { value: "mobile1" } },
};

export const FeaturedPhoneLongWord: Story = {
  args: {
    layout: "featured",
    quiz: { ...NINETIES, name: "Spór konstytucjonalistyczny" },
  },
  globals: { viewport: { value: "mobile1" } },
};

// The featured card: the picture beside the text from the tablet up, above
// it on a phone; the outer orientations are cut at half by the picture's
// edges.
export const Featured: Story = {
  args: { layout: "featured", quiz: PRESIDENTIAL },
};

export const FeaturedNineties: Story = {
  args: { layout: "featured", quiz: NINETIES },
};

export const FeaturedPhone: Story = {
  args: { layout: "featured", quiz: PRESIDENTIAL },
  globals: { viewport: { value: "iphone6" } },
};

// A quiz the taker has begun: the record of its session is in the storage of
// the tab, so the play mark is the continue icon. The record is removed when
// the story is left.
const continuing =
  ({ slug, projectId = slug }: QuizCatalogueEntry) =>
  () => {
    storeSurveyRecord(projectId, { answers: 12 });

    return () => localStorage.clear();
  };

export const Continue: Story = {
  beforeEach: continuing(IDENTITY),
};

export const PhoneRowContinue: Story = {
  args: { layout: "row" },
  globals: { viewport: { value: "iphone6" } },
  beforeEach: continuing(IDENTITY),
};

export const FeaturedContinue: Story = {
  args: { layout: "featured", quiz: PRESIDENTIAL },
  beforeEach: continuing(PRESIDENTIAL),
};
