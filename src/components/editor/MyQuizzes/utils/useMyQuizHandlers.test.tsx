import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { MyQuiz, MyQuizOperations } from "@/types/my-quizzes";
import { sendPosthogEvent } from "@/utils/analytics/sendPosthogEvent";
import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";

import { useMyQuizHandlers } from "./useMyQuizHandlers";

const navigate = vi.fn();

vi.mock("react-router", async (importOriginal) => ({
  ...(await importOriginal<typeof import("react-router")>()),
  useNavigate: () => navigate,
}));

vi.mock("@/utils/analytics/sendPosthogEvent", () => ({
  sendPosthogEvent: vi.fn(),
}));

const wrapper = ({ children }: { children: ReactNode }) => (
  <MemoryRouter>{children}</MemoryRouter>
);

const DEVICE_DRAFT = createMyQuiz({ id: "d1", title: "Szkoła marzeń" });
const DEVICE_WAITING = createMyQuiz({ id: "d2", status: "in-review" });
const ACCOUNT_DRAFT = createMyQuiz({
  id: "a1",
  source: "account",
  status: "draft",
});
const ACCOUNT_WAITING = createMyQuiz({
  id: "a2",
  source: "account",
  status: "in-review",
});
const QUIZZES = [DEVICE_DRAFT, DEVICE_WAITING, ACCOUNT_DRAFT, ACCOUNT_WAITING];

const createOperations = (
  overrides: Partial<MyQuizOperations> = {},
): MyQuizOperations => ({
  duplicate: vi.fn().mockResolvedValue(true),
  exportFile: vi.fn().mockResolvedValue(true),
  remove: vi.fn().mockResolvedValue(true),
  withdrawDraft: vi.fn().mockResolvedValue(true),
  changeStatus: vi.fn().mockResolvedValue({
    ok: true,
    status: "READY_FOR_REVIEW",
    reviewNote: null,
  }),
  deleteQuiz: vi.fn().mockResolvedValue({ ok: true }),
  checkDraft: vi.fn(),
  sendDraft: vi.fn(),
  checkAccount: vi.fn(),
  importFile: vi.fn(),
  ...overrides,
});

const render = ({
  quizzes = QUIZZES,
  copyToDevice = vi.fn().mockResolvedValue("new-draft"),
  startNewVersion = vi.fn().mockResolvedValue("version-draft"),
  operations = createOperations(),
  onStale = vi.fn(),
}: {
  quizzes?: MyQuiz[];
  copyToDevice?: (quizId: string) => Promise<string | undefined>;
  startNewVersion?: (quizId: string) => Promise<string | undefined>;
  operations?: MyQuizOperations;
  onStale?: () => void;
} = {}) => ({
  ...renderHook(
    () =>
      useMyQuizHandlers({
        quizzes,
        copyToDevice,
        startNewVersion,
        operations,
        onStale,
      }),
    { wrapper },
  ),
  copyToDevice,
  startNewVersion,
  operations,
  onStale,
});

describe("useMyQuizHandlers()", () => {
  beforeEach(() => {
    navigate.mockClear();
    vi.mocked(sendPosthogEvent).mockClear();
  });

  describe("when a quiz of the account is copied", () => {
    it("copies it into this browser and opens the copy", async () => {
      const { result, copyToDevice } = render();

      await act(async () => result.current.handlers.onCopy("a1"));

      expect(copyToDevice).toHaveBeenCalledWith("a1");
      expect(navigate).toHaveBeenCalledWith("/editor/new-draft");
      expect(sendPosthogEvent).toHaveBeenCalledExactlyOnceWith(
        "editor_draft_created",
        { way: "account-copy" },
      );
    });

    it("opens the copy this browser already has instead", async () => {
      const { result, copyToDevice } = render({
        quizzes: [...QUIZZES, createMyQuiz({ id: "a1" })],
      });

      await act(async () => result.current.handlers.onCopy("a1"));

      expect(copyToDevice).not.toHaveBeenCalled();
      expect(navigate).toHaveBeenCalledWith("/editor/a1");
      expect(sendPosthogEvent).not.toHaveBeenCalled();
    });

    it("opens nothing when the author has left the list meanwhile", async () => {
      let finish: (draftId: string) => void = () => undefined;
      const copyToDevice = vi.fn(
        () =>
          new Promise<string>((resolve) => {
            finish = resolve;
          }),
      );
      const { result, unmount } = render({ copyToDevice });

      let copying: void | Promise<void> = undefined;
      act(() => {
        copying = result.current.handlers.onCopy("a1");
      });
      unmount();
      await act(async () => {
        finish("new-draft");
        await copying;
      });

      expect(navigate).not.toHaveBeenCalled();
    });

    it("leaves a failure on the account's quiz when no copy is made", async () => {
      const { result } = render({
        copyToDevice: vi.fn().mockResolvedValue(undefined),
      });

      await act(async () => result.current.handlers.onCopy("a1"));

      expect(navigate).not.toHaveBeenCalled();
      expect(result.current.failure).toMatchObject({
        quizKey: "account-a1",
        kind: "copy",
      });
    });
  });

  describe.each([
    ["onDuplicate", "duplicate"],
    ["onExport", "exportFile"],
  ] as const)("when %s is chosen", (handler, operation) => {
    it("runs it on the draft of this browser", async () => {
      const { result, operations } = render();

      await act(async () => result.current.handlers[handler]("d1"));

      expect(operations[operation]).toHaveBeenCalledWith("d1");
      expect(result.current.failure).toBeUndefined();
    });
  });

  describe("when a published quiz of the account is edited as a new version", () => {
    const PUBLISHED = createMyQuiz({
      id: "a3",
      source: "account",
      status: "published",
    });

    it("starts the version, reads the list again and opens its draft", async () => {
      const { result, startNewVersion, onStale } = render({
        quizzes: [...QUIZZES, PUBLISHED],
      });

      await act(async () => result.current.handlers.onNewVersion(PUBLISHED));

      expect(startNewVersion).toHaveBeenCalledWith("a3");
      expect(onStale).toHaveBeenCalledTimes(1);
      expect(navigate).toHaveBeenCalledWith("/editor/version-draft");
    });

    it("starts it from the account's quiz when it is listed as a draft of this browser", async () => {
      const quiz = createMyQuiz({
        id: "d3",
        status: "published",
        publishedId: "a3",
      });
      const { result, startNewVersion } = render({
        quizzes: [...QUIZZES, quiz],
      });

      await act(async () => result.current.handlers.onNewVersion(quiz));

      expect(startNewVersion).toHaveBeenCalledWith("a3");
      expect(navigate).toHaveBeenCalledWith("/editor/version-draft");
    });

    it("leaves a failure on the quiz when no version is made", async () => {
      const { result } = render({
        quizzes: [...QUIZZES, PUBLISHED],
        startNewVersion: vi.fn().mockResolvedValue(undefined),
      });

      await act(async () => result.current.handlers.onNewVersion(PUBLISHED));

      expect(result.current.failure).toMatchObject({
        quizKey: "account-a3",
        kind: "new-version",
      });
      expect(navigate).not.toHaveBeenCalled();
    });

    it("opens nothing when the author has left the list meanwhile", async () => {
      let finish: (id: string) => void = () => undefined;
      const { result, unmount } = render({
        startNewVersion: vi.fn(
          () =>
            new Promise<string>((resolve) => {
              finish = resolve;
            }),
        ),
      });

      let started: Promise<void> | undefined;
      act(() => {
        started = Promise.resolve(
          result.current.handlers.onNewVersion(PUBLISHED),
        );
      });
      unmount();
      await act(async () => {
        finish("version-draft");
        await started;
      });

      expect(navigate).not.toHaveBeenCalled();
    });
  });

  describe("when a duplicate does not work", () => {
    it("leaves a failure on that draft that can run it again", async () => {
      const duplicate = vi.fn().mockResolvedValue(false);
      const { result } = render({
        operations: createOperations({ duplicate }),
      });

      await act(async () => result.current.handlers.onDuplicate("d1"));
      expect(result.current.failure).toMatchObject({
        quizKey: "device-d1",
        kind: "duplicate",
      });

      await act(async () => result.current.failure?.retry());
      expect(duplicate).toHaveBeenCalledTimes(2);

      act(() => result.current.dismissFailure());
      expect(result.current.failure).toBeUndefined();
    });
  });

  describe("when deleting a draft is asked", () => {
    it("names the draft and deletes it only once confirmed", async () => {
      const { result, operations } = render();

      act(() => result.current.handlers.onDelete(DEVICE_DRAFT));
      expect(result.current.deleting).toEqual(DEVICE_DRAFT);
      expect(operations.remove).not.toHaveBeenCalled();

      await act(async () => result.current.confirmDelete());

      expect(operations.remove).toHaveBeenCalledWith("d1");
      expect(result.current.deleting).toBeUndefined();
    });

    it("reads the account's quizzes again, as the draft's copy there is gone too", async () => {
      const { result, onStale } = render();

      act(() => result.current.handlers.onDelete(DEVICE_DRAFT));
      await act(async () => result.current.confirmDelete());

      expect(onStale).toHaveBeenCalledTimes(1);
      expect(result.current.failure).toBeUndefined();
    });

    it("leaves a failure on a draft that was not deleted, and reads nothing", async () => {
      const { result, onStale } = render({
        operations: createOperations({
          remove: vi.fn().mockResolvedValue(false),
        }),
      });

      act(() => result.current.handlers.onDelete(DEVICE_DRAFT));
      await act(async () => result.current.confirmDelete());

      expect(result.current.failure).toMatchObject({
        quizKey: "device-d1",
        kind: "delete",
      });
      expect(onStale).not.toHaveBeenCalled();
    });

    it("says when the account did not answer about the draft's copy", async () => {
      const { result, onStale } = render({
        operations: createOperations({
          remove: vi.fn().mockResolvedValue("unreachable"),
        }),
      });

      act(() => result.current.handlers.onDelete(DEVICE_DRAFT));
      await act(async () => result.current.confirmDelete());

      expect(result.current.failure).toMatchObject({
        quizKey: "device-d1",
        kind: "delete",
        reason: "unreachable",
      });
      expect(result.current.keptCopy).toBeUndefined();
      expect(onStale).not.toHaveBeenCalled();
    });

    it("tells which draft left its copy on the account, until put away", async () => {
      const { result, onStale } = render({
        operations: createOperations({
          remove: vi.fn().mockResolvedValue({ keptCopy: "forbidden" }),
        }),
      });

      act(() => result.current.handlers.onDelete(DEVICE_DRAFT));
      await act(async () => result.current.confirmDelete());

      expect(result.current.failure).toBeUndefined();
      expect(result.current.keptCopy).toEqual({
        quiz: DEVICE_DRAFT,
        reason: "forbidden",
      });
      expect(onStale).toHaveBeenCalledTimes(1);

      act(() => result.current.dismissKeptCopy());
      expect(result.current.keptCopy).toBeUndefined();
    });

    it("deletes a draft of the account on the API and reads the list again", async () => {
      const { result, operations, onStale } = render();

      act(() => result.current.handlers.onDelete(ACCOUNT_DRAFT));
      expect(result.current.deleting).toEqual(ACCOUNT_DRAFT);

      await act(async () => result.current.confirmDelete());

      expect(operations.deleteQuiz).toHaveBeenCalledWith("a1");
      expect(operations.remove).not.toHaveBeenCalled();
      expect(onStale).toHaveBeenCalledTimes(1);
      expect(onStale).toHaveBeenCalledWith("a1");
      expect(result.current.failure).toBeUndefined();
    });

    it("counts a quiz the API no longer has as deleted", async () => {
      const { result, onStale } = render({
        operations: createOperations({
          deleteQuiz: vi
            .fn()
            .mockResolvedValue({ ok: false, error: "not-found" }),
        }),
      });

      act(() => result.current.handlers.onDelete(ACCOUNT_DRAFT));
      await act(async () => result.current.confirmDelete());

      expect(result.current.failure).toBeUndefined();
      expect(onStale).toHaveBeenCalledTimes(1);
    });

    it.each([
      ["conflict", "conflict", 1],
      ["signed-out", undefined, 1],
      ["forbidden", "forbidden", 0],
      ["unreachable", "unreachable", 0],
      ["failed", undefined, 0],
    ] as const)(
      "leaves a failure when the API answers %s",
      async (error, reason, reads) => {
        const { result, onStale } = render({
          operations: createOperations({
            deleteQuiz: vi.fn().mockResolvedValue({ ok: false, error }),
          }),
        });

        act(() => result.current.handlers.onDelete(ACCOUNT_DRAFT));
        await act(async () => result.current.confirmDelete());

        expect(result.current.failure).toMatchObject({
          quizKey: "account-a1",
          kind: "delete",
        });
        expect(result.current.failure?.reason).toBe(reason);
        expect(onStale).toHaveBeenCalledTimes(reads);
      },
    );

    it("does nothing for a quiz that left the list meanwhile", async () => {
      const operations = createOperations();
      const { result, rerender } = renderHook(
        ({ quizzes }) =>
          useMyQuizHandlers({
            quizzes,
            copyToDevice: vi.fn(),
            startNewVersion: vi.fn(),
            operations,
            onStale: vi.fn(),
          }),
        { wrapper, initialProps: { quizzes: QUIZZES } },
      );

      act(() => result.current.handlers.onDelete(ACCOUNT_DRAFT));
      rerender({ quizzes: [DEVICE_DRAFT] });
      await act(async () => result.current.confirmDelete());

      expect(operations.deleteQuiz).not.toHaveBeenCalled();
      expect(operations.remove).not.toHaveBeenCalled();
    });

    it("keeps the draft when cancelled", () => {
      const { result, operations } = render();

      act(() => result.current.handlers.onDelete(DEVICE_DRAFT));
      act(() => result.current.cancelDelete());

      expect(result.current.deleting).toBeUndefined();
      expect(operations.remove).not.toHaveBeenCalled();
    });
  });

  describe("when a draft of the account is sent for review", () => {
    it("asks the API once and shows it waiting, in place", async () => {
      const { result, operations } = render();

      await act(async () => result.current.handlers.onSend(ACCOUNT_DRAFT));

      expect(operations.changeStatus).toHaveBeenCalledTimes(1);
      expect(operations.changeStatus).toHaveBeenCalledWith(
        "a1",
        "READY_FOR_REVIEW",
      );
      expect(result.current.quizzes.find(({ id }) => id === "a1")?.status).toBe(
        "in-review",
      );
    });
  });

  describe("when a quiz is taken back from review", () => {
    it("takes back a draft of this browser in the store", async () => {
      const { result, operations } = render();

      await act(async () => result.current.handlers.onWithdraw(DEVICE_WAITING));

      expect(operations.withdrawDraft).toHaveBeenCalledWith("d2");
      expect(operations.changeStatus).not.toHaveBeenCalled();
    });

    it("takes back a quiz of the account on the API", async () => {
      const changeStatus = vi
        .fn()
        .mockResolvedValue({ ok: true, status: "DRAFT", reviewNote: null });
      const { result } = render({
        operations: createOperations({ changeStatus }),
      });

      await act(async () =>
        result.current.handlers.onWithdraw(ACCOUNT_WAITING),
      );

      expect(changeStatus).toHaveBeenCalledWith("a2", "DRAFT");
      expect(result.current.quizzes.find(({ id }) => id === "a2")?.status).toBe(
        "draft",
      );
    });
  });

  describe("when the API says the session has ended", () => {
    it("reads the account's quizzes again and leaves a failure", async () => {
      const { result, onStale } = render({
        operations: createOperations({
          changeStatus: vi
            .fn()
            .mockResolvedValue({ ok: false, error: "signed-out" }),
        }),
      });

      await act(async () => result.current.handlers.onSend(ACCOUNT_DRAFT));

      expect(onStale).toHaveBeenCalledTimes(1);
      expect(result.current.failure).toMatchObject({
        kind: "send",
        reason: "signed-out",
      });
    });
  });

  describe("when the API says the status had changed meanwhile", () => {
    it("reads the account's quizzes again and shows no failure", async () => {
      const { result, onStale } = render({
        operations: createOperations({
          changeStatus: vi
            .fn()
            .mockResolvedValue({ ok: false, error: "conflict" }),
        }),
      });

      await act(async () => result.current.handlers.onSend(ACCOUNT_DRAFT));

      expect(onStale).toHaveBeenCalledTimes(1);
      expect(result.current.failure).toBeUndefined();
    });
  });

  describe("when the API refuses the status change for a known reason", () => {
    it.each([
      ["onSend", { ok: false, error: "not-ready", problems: [] }],
      ["onSend", { ok: false, error: "forbidden" }],
      ["onWithdraw", { ok: false, error: "forbidden" }],
    ] as const)(
      "leaves a failure of %s with the reason of %o",
      async (handler, answer) => {
        const { result, onStale } = render({
          operations: createOperations({
            changeStatus: vi.fn().mockResolvedValue(answer),
          }),
        });

        await act(async () => result.current.handlers[handler](ACCOUNT_DRAFT));

        expect(result.current.failure).toMatchObject({
          quizKey: "account-a1",
          reason: answer.error,
        });
        expect(onStale).not.toHaveBeenCalled();
      },
    );
  });

  describe("when the API refuses the status change", () => {
    it("leaves a failure on the quiz", async () => {
      const { result } = render({
        operations: createOperations({
          changeStatus: vi
            .fn()
            .mockResolvedValue({ ok: false, error: "failed" }),
        }),
      });

      await act(async () => result.current.handlers.onSend(ACCOUNT_DRAFT));

      expect(result.current.failure).toMatchObject({
        quizKey: "account-a1",
        kind: "send",
      });
      expect(result.current.failure?.reason).toBeUndefined();
      expect(result.current.quizzes.find(({ id }) => id === "a1")?.status).toBe(
        "draft",
      );
    });
  });
});
