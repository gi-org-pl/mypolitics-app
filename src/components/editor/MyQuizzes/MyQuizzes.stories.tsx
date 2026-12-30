import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";
import { fn, userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { MyQuizzes } from "./MyQuizzes";
import {
  createStoryState,
  loadStoryPreview,
  STORY_QUIZZES,
} from "./MyQuizzes.fixtures";

const meta = {
  title: "Editor/MyQuizzes",
  component: MyQuizzes,
  args: {
    state: createStoryState(),
    loadPreview: loadStoryPreview,
    copyToDevice: fn(async () => undefined),
    startNewVersion: fn(async () => undefined),
    operations: {
      duplicate: fn(async () => true),
      exportFile: fn(async () => true),
      remove: fn(async () => true),
      withdrawDraft: fn(async () => true),
      checkDraft: fn(async () => ({ blockingCount: 0, needsChoice: false })),
      sendDraft: fn(async () => true),
      checkAccount: fn(async () => "signed-in" as const),
      changeStatus: fn(async () => ({
        ok: true as const,
        status: "READY_FOR_REVIEW" as const,
        reviewNote: null,
      })),
      deleteQuiz: fn(async () => ({ ok: true as const })),
      importFile: fn(async () => ({
        ok: false as const,
        error: "not-json" as const,
      })),
    },
  },
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={["/editor"]}>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: { viewport: { options: INITIAL_VIEWPORTS } },
} satisfies Meta<typeof MyQuizzes>;

export default meta;

type Story = StoryObj<typeof meta>;

// Every status, the device drafts among the account's quizzes.
export const List: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: "mobile1" } },
};

export const FilterReturned: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: /^Do poprawy/ }),
    );
  },
};

export const MenuOfDraft: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "Więcej: Szkoła marzeń",
      }),
    );
  },
};

export const MenuOfReturned: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "Więcej: Miasto, w którym chcę żyć",
      }),
    );
  },
};

export const DeleteReturned: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "Więcej: Miasto, w którym chcę żyć",
      }),
    );
    await userEvent.click(
      within(canvasElement.ownerDocument.body).getByRole("menuitem", {
        name: "Usuń",
      }),
    );
  },
};

export const MenuOfWaiting: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "Więcej: Klimat i Ty",
      }),
    );
  },
};

// A draft of this browser waiting for review: taken back instead of deleted.
export const MenuOfWaitingDraft: Story = {
  args: {
    state: createStoryState({
      quizzes: STORY_QUIZZES.map((quiz) =>
        quiz.title === "Szkoła marzeń"
          ? { ...quiz, status: "in-review" }
          : quiz,
      ),
    }),
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "Więcej: Szkoła marzeń",
      }),
    );
  },
};

export const MenuOfPublished: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "Więcej: Samorząd od podszewki",
      }),
    );
  },
};

export const PhoneSheet: Story = {
  globals: { viewport: { value: "mobile1" } },
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "Więcej: Szkoła marzeń",
      }),
    );
  },
};

export const Empty: Story = {
  args: { state: createStoryState({ quizzes: [], account: "ready" }) },
};

export const EmptyPhone: Story = {
  ...Empty,
  globals: { viewport: { value: "mobile1" } },
};

export const Loading: Story = {
  args: {
    state: createStoryState({
      isLoading: true,
      quizzes: [],
      account: "loading",
    }),
  },
};

export const SignedOut: Story = {
  args: {
    state: createStoryState({
      quizzes: STORY_QUIZZES.filter(({ source }) => source === "device"),
      account: "signed-out",
    }),
  },
};

export const AccountFailed: Story = {
  args: {
    state: createStoryState({
      quizzes: STORY_QUIZZES.filter(({ source }) => source === "device"),
      account: "failed",
    }),
  },
};

// The account's quizzes on their way after the drafts.
export const AccountLoading: Story = {
  args: {
    state: createStoryState({
      quizzes: STORY_QUIZZES.filter(({ source }) => source === "device"),
      account: "loading",
    }),
  },
};

// Quizzes whose pictures could not be read keep the plain dark card.
export const NoPreviews: Story = {
  args: { loadPreview: async () => undefined },
};

// The delete item asks with the editor's slider first.
export const DeleteDraft: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "Więcej: Szkoła marzeń",
      }),
    );
    await userEvent.click(
      within(canvasElement.ownerDocument.body).getByRole("menuitem", {
        name: "Usuń",
      }),
    );
  },
};

export const DeleteDraftPhone: Story = {
  ...DeleteDraft,
  globals: { viewport: { value: "mobile1" } },
};

// The API did not take the quiz: the card says so, with the retry button.
export const SendFailed: Story = {
  args: {
    operations: {
      ...meta.args.operations,
      changeStatus: fn(async () => ({
        ok: false as const,
        error: "failed" as const,
      })),
    },
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "Więcej: Miasto, w którym chcę żyć",
      }),
    );
    await userEvent.click(
      within(canvasElement.ownerDocument.body).getByRole("menuitem", {
        name: "Wyślij ponownie",
      }),
    );
  },
};

export const DuplicateFailedPhone: Story = {
  globals: { viewport: { value: "mobile1" } },
  args: {
    operations: {
      ...meta.args.operations,
      duplicate: fn(async () => false),
    },
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "Więcej: Szkoła marzeń",
      }),
    );
    await userEvent.click(
      within(canvasElement.ownerDocument.body).getByRole("menuitem", {
        name: "Duplikuj",
      }),
    );
  },
};

// A file that is not a quiz of the editor: said under the title.
export const ImportNotAQuiz: Story = {
  play: async ({ canvasElement }) => {
    const picker =
      canvasElement.querySelector<HTMLInputElement>("input[type=file]");

    if (picker) {
      await userEvent.upload(
        picker,
        new File(["notatki"], "notatki.json", { type: "application/json" }),
      );
    }
  },
};

// Several files at once, some of them not quizzes: named under the title.
export const ImportSeveralFiles: Story = {
  play: async ({ canvasElement }) => {
    const picker =
      canvasElement.querySelector<HTMLInputElement>("input[type=file]");

    if (picker) {
      await userEvent.upload(
        picker,
        ["notatki.json", "lista-pytan.json"].map(
          (name) => new File(["notatki"], name, { type: "application/json" }),
        ),
      );
    }
  },
};
