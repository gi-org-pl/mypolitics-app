import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn, userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { QuizGrid } from "@/components/shared/QuizGrid/QuizGrid";
import { QuizGridSkeleton } from "@/components/shared/QuizGridSkeleton/QuizGridSkeleton";
import { QUIZ_LIST_HEADING_CLASS_NAME } from "@/constants/quiz-list";
import { useQuizListing } from "@/utils/quiz-list/useQuizListing";
import { QUIZ_CATALOGUE } from "@/utils/vitest/quizCatalogue.fixtures";

import { QuizListing } from "./QuizListing";
import type { QuizListingProps } from "./QuizListing.types";

// The listing with the filters of the story's address over the catalogue of
// the fixtures, so that every control can be tried.
const ListingOfCatalogue = (
  props: Pick<QuizListingProps, "status" | "onRetry">,
) => {
  const listing = useQuizListing(QUIZ_CATALOGUE);

  return (
    <QuizListing
      {...props}
      heading={<h2 className={QUIZ_LIST_HEADING_CLASS_NAME}>Quizy</h2>}
      listing={listing}
      skeleton={<QuizGridSkeleton count={6} />}
    >
      <QuizGrid quizzes={listing.matching} />
    </QuizListing>
  );
};

const meta = {
  title: "Shared/QuizListing",
  component: ListingOfCatalogue,
  // The filters live in the address, which needs a router; a story starts
  // at the address of its parameters. The decorator adds nothing visible.
  decorators: [
    (Story, { parameters }) => (
      <MemoryRouter initialEntries={[parameters.address ?? "/quizzes"]}>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: {
    viewport: { options: INITIAL_VIEWPORTS },
  },
  args: { status: "ready", onRetry: fn() },
} satisfies Meta<typeof ListingOfCatalogue>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithTopic: Story = {
  parameters: { address: "/quizzes?topic=elections" },
};

export const WithSeveralFilters: Story = {
  parameters: {
    address: "/quizzes?topic=politics&result=ideology,party&length=short",
  },
};

export const MenuOpen: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: "Wynik" }),
    );
  },
};

export const NothingFound: Story = {
  parameters: { address: "/quizzes?q=kompas%20gospodarczy" },
};

export const Loading: Story = {
  args: { status: "loading" },
};

export const Phone: Story = {
  globals: { viewport: { value: "iphone6" } },
};
