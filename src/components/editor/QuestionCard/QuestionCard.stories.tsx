import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn, userEvent, within } from "storybook/test";

import { EditorDragAndDrop } from "@/components/editor/EditorDragAndDrop/EditorDragAndDrop";

import { QuestionCard } from "./QuestionCard";
import {
  QUESTION_CATEGORIES,
  QUESTIONS,
  QuestionCardList,
  renderQuestionPanel,
} from "./QuestionCard.fixtures";

const meta = {
  title: "Editor/QuestionCard",
  component: QuestionCard,
  args: {
    question: QUESTIONS[0],
    categories: QUESTION_CATEGORIES,
    isExpanded: false,
    tab: "answers",
    renderPanel: renderQuestionPanel,
    onExpandedChange: fn(),
    onTabChange: fn(),
    onTextChange: fn(),
    onExplanationChange: fn(),
    onCategoryChange: fn(),
    onDuplicate: fn(),
    onDelete: fn(),
  },
  // The sortable list of Pytania puts its drag layer around the cards; it
  // adds no look.
  render: (args) => (
    <EditorDragAndDrop onDrop={() => undefined}>
      <QuestionCard {...args} />
    </EditorDragAndDrop>
  ),
} satisfies Meta<typeof QuestionCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Collapsed: Story = {};

// Open on its answers: the sub-tabs, the open one underlined.
export const Expanded: Story = {
  args: { question: QUESTIONS[2], isExpanded: true },
};

// Open on Opis: the explanation the taker sees under the question.
export const Explanation: Story = {
  args: { question: QUESTIONS[2], isExpanded: true, tab: "explanation" },
};

// No text yet: the red band under the top row and the red edge.
export const WithError: Story = {
  args: { question: QUESTIONS[3], issues: ["Wpisz treść pytania"] },
};

export const ExpandedWithError: Story = {
  args: {
    question: QUESTIONS[1],
    issues: ["Żadna odpowiedź nie wpływa na wynik"],
    isExpanded: true,
  },
};

export const MenuOpen: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: "Więcej: pytanie 1" }),
    );
  },
};

// "Przenieś do kategorii" opens the list of the category pill.
export const MoveToCategory: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(
      canvas.getByRole("button", { name: "Więcej: pytanie 1" }),
    );
    await userEvent.click(
      canvas.getByRole("menuitem", { name: "Przenieś do kategorii" }),
    );
  },
};

export const DeleteConfirmation: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(
      canvas.getByRole("button", { name: "Więcej: pytanie 1" }),
    );
    await userEvent.click(
      canvas.getByRole("menuitem", { name: "Usuń pytanie" }),
    );
  },
};

// A quiz without categories: no pill, nothing to move to.
export const NoCategories: Story = {
  args: { categories: [], question: { ...QUESTIONS[0], categoryId: null } },
};

export const WithoutCategory: Story = {
  args: { question: { ...QUESTIONS[0], categoryId: null } },
};

// A quiz in review: dimmed; the card opens, nothing changes.
export const ReadOnly: Story = {
  args: { question: QUESTIONS[2], isExpanded: true, isReadOnly: true },
};

export const LongText: Story = {
  args: {
    question: {
      ...QUESTIONS[0],
      text: "Miasto powinno zamknąć centrum dla samochodów we wszystkie weekendy od kwietnia do października, a w zamian uruchomić darmowe autobusy z parkingów na obrzeżach i wydłużyć godziny kursowania tramwajów nocnych.",
    },
    categories: [
      {
        id: "transport",
        name: "Transport publiczny, drogi i parkingi w centrum miasta",
      },
    ],
  },
};

// A link wider than the card breaks inside it.
export const LongLink: Story = {
  args: {
    question: {
      ...QUESTIONS[0],
      text: "Zobacz https://www.sejm.gov.pl/sejm10.nsf/PrzebiegProc.xsp?nr=1234 i oceń projekt.",
    },
  },
};

// Several cards: pressing "Pytanie n" or typing into a text opens that card
// and closes the open one.
export const List: Story = {
  render: () => <QuestionCardList initialExpandedId="q3" />,
};

export const Phone: Story = {
  render: () => <QuestionCardList initialExpandedId="q3" />,
  globals: { viewport: { value: "mobile1", isRotated: false } },
};

// The phone's menu: a sheet from the bottom.
export const PhoneMenu: Story = {
  globals: { viewport: { value: "mobile1", isRotated: false } },
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: "Więcej: pytanie 1" }),
    );
  },
};
