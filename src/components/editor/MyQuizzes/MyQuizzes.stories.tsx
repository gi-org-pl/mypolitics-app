import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { MemoryRouter } from "react-router";
import { expect, fn, userEvent, within } from "storybook/test";
import { INITIAL_VIEWPORTS } from "storybook/viewport";

import { MyQuizzes } from "./MyQuizzes";
import {
  createStoryState,
  loadStoryPreview,
  STORY_QUIZZES,
  STORY_SEND_QUIZZES,
  STORY_VERSION_QUIZZES,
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

// The versions of one quiz under its newest one, closed.
export const Versions: Story = {
  args: { state: createStoryState({ quizzes: STORY_VERSION_QUIZZES }) },
};

export const VersionsOpen: Story = {
  ...Versions,
  play: async ({ canvasElement }) => {
    const buttons = within(canvasElement).getAllByRole("button", {
      name: /^Wersje/,
    });

    for (const button of buttons) await userEvent.click(button);
    await expect(within(canvasElement).getAllByText("Aktualna")).toHaveLength(
      2,
    );
  },
};

export const VersionMenu: Story = {
  ...Versions,
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: "Wersje: 3" }),
    );
    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "Więcej: Samorząd od podszewki, wersja 2",
      }),
    );
  },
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

// A draft of this browser waiting for review: taken back or deleted.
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

// A draft waiting for review: its submission and the account's copy go too.
export const DeleteWaitingDraft: Story = {
  ...DeleteDraft,
  args: {
    state: createStoryState({
      quizzes: STORY_QUIZZES.map((quiz) =>
        quiz.title === "Szkoła marzeń"
          ? { ...quiz, status: "in-review", hasAccountCopy: true }
          : quiz,
      ),
    }),
  },
};

export const DeleteWaitingDraftPhone: Story = {
  ...DeleteWaitingDraft,
  globals: { viewport: { value: "mobile1" } },
};

// The draft is gone, but the API refused to delete the account's copy: said
// above the list, with the copy listed as a quiz of the account.
export const DeletedCopyKept: Story = {
  render: function DeletedCopyKeptStory(args) {
    const [isDeleted, setIsDeleted] = useState(false);
    const quizzes = args.state.quizzes.map((quiz) =>
      quiz.title === "Szkoła marzeń" && isDeleted
        ? { ...quiz, id: "mq-kept", source: "account" as const }
        : quiz,
    );

    return (
      <MyQuizzes
        {...args}
        state={{ ...args.state, quizzes }}
        operations={{
          ...args.operations,
          remove: async () => {
            setIsDeleted(true);

            return { keptCopy: "refused" };
          },
        }}
      />
    );
  },
  play: async ({ canvasElement }) => {
    const page = within(canvasElement.ownerDocument.body);

    await userEvent.click(
      page.getByRole("button", { name: "Więcej: Szkoła marzeń" }),
    );
    await userEvent.click(page.getByRole("menuitem", { name: "Usuń" }));
    (await page.findByRole("slider")).focus();
    await userEvent.keyboard("{End}");
    await page.findByRole("alert");
  },
};

export const DeletedCopyKeptPhone: Story = {
  ...DeletedCopyKept,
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

// Several quizzes sent for review together: one lacks three things, one waits
// for a choice only the editor offers.
const sendArgs = {
  state: createStoryState({ quizzes: STORY_SEND_QUIZZES }),
  operations: {
    ...meta.args.operations,
    checkDraft: fn(async (id: string) => ({
      blockingCount: id === "mq-tydzien" ? 3 : 0,
      needsChoice: id === "mq-transport",
    })),
  },
};

const openQuestion = async (canvasElement: HTMLElement) => {
  const canvas = within(canvasElement);

  await userEvent.click(canvas.getByRole("button", { name: "Wyślij kilka" }));
  await userEvent.click(
    await canvas.findByRole("checkbox", { name: "Wszystkie" }),
  );
  await userEvent.click(canvas.getByRole("button", { name: "Wyślij 3" }));

  return within(canvasElement.ownerDocument.body).findByRole("dialog");
};

const sendAll = async (canvasElement: HTMLElement) => {
  await userEvent.click(
    within(await openQuestion(canvasElement)).getByRole("button", {
      name: "Wyślij do sprawdzenia",
    }),
  );
};

export const SendSeveral: Story = {
  args: sendArgs,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole("button", { name: "Wyślij kilka" }));
    await userEvent.click(
      await canvas.findByRole("checkbox", { name: "Szkoła marzeń" }),
    );
  },
};

export const SendSeveralPhone: Story = {
  ...SendSeveral,
  globals: { viewport: { value: "mobile1" } },
};

export const SendSeveralQuestion: Story = {
  args: sendArgs,
  play: async ({ canvasElement }) => {
    await openQuestion(canvasElement);
  },
};

// The second quiz never gets its answer, so the batch stays on it.
export const SendSeveralSending: Story = {
  args: {
    ...sendArgs,
    operations: {
      ...sendArgs.operations,
      sendDraft: fn((id: string) =>
        id === "mq-las"
          ? new Promise<never>(() => undefined)
          : Promise.resolve(true),
      ),
    },
  },
  play: async ({ canvasElement }) => {
    await sendAll(canvasElement);
    await expect(
      await within(canvasElement).findByRole("status"),
    ).toHaveTextContent("Wysyłanie: 2 z 3");
  },
};

// The connection is gone after the first quiz: the rest stays chosen.
export const SendSeveralStopped: Story = {
  args: {
    ...sendArgs,
    operations: {
      ...sendArgs.operations,
      sendDraft: fn(async (id: string) =>
        id === "mq-las" ? ("unreachable" as const) : true,
      ),
    },
  },
  play: async ({ canvasElement }) => {
    await sendAll(canvasElement);
    await within(canvasElement).findByRole("alert");
  },
};

// The batch is over: the sent quizzes wait for review, one was refused.
export const SendSeveralRefused: Story = {
  args: sendArgs,
  render: function SendSeveralRefusedStory(args) {
    const [sentIds, setSentIds] = useState<string[]>([]);
    const quizzes = args.state.quizzes.map((quiz) =>
      sentIds.includes(quiz.id)
        ? { ...quiz, status: "in-review" as const }
        : quiz,
    );

    return (
      <MyQuizzes
        {...args}
        state={{ ...args.state, quizzes }}
        operations={{
          ...args.operations,
          sendDraft: async (id) => {
            if (id === "mq-las") return "in-use";

            setSentIds((current) => [...current, id]);

            return true;
          },
        }}
      />
    );
  },
  play: async ({ canvasElement }) => {
    await sendAll(canvasElement);
    await within(canvasElement).findByRole("alert");
  },
};
