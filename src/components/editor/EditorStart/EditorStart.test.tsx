import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { quizCatalogueStore } from "@/services/api/quizCatalogueStore";
import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import type { QuizDraftStore } from "@/types/draft-store";
import {
  createAiDocument,
  toReplyText,
} from "@/utils/quiz-draft/ai/aiReply.fixtures";
import { createReadySampleQuiz } from "@/utils/quiz-draft/sampleQuiz";
import { getPreparedQuizEntries } from "@/utils/vitest/getPreparedQuizEntries.fixtures";
import { mockResizeObserver } from "@/utils/vitest/mockResizeObserver";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EditorStart } from "./EditorStart";

vi.mock("@/services/api/quizCatalogueStore", async () => {
  const { createSilentQuizCatalogueStore } = await import(
    "@/utils/vitest/createSilentQuizCatalogueStore"
  );

  return { quizCatalogueStore: createSilentQuizCatalogueStore() };
});

const renderStart = (
  store: QuizDraftStore = createMemoryDraftStore(),
  readProject = vi.fn(async () => ({
    ok: false as const,
    error: "failed" as const,
  })),
) => {
  const onCreated = vi.fn();

  renderWithI18n(
    <EditorStart
      store={store}
      onCreated={onCreated}
      readProject={readProject}
    />,
  );

  return { store, onCreated, readProject, user: userEvent.setup() };
};

const summaryValue = (name: string) => {
  const summary = screen.getByRole("region", {
    name: /Nowy quiz dostanie|Podgląd szkicu/,
  });
  const term = within(summary).getByText(name, { selector: "span" });

  return term.closest("div")?.querySelector("dd")?.textContent;
};

describe("<EditorStart />", () => {
  // The parts' ticks are Athena's Checkbox, which measures a hidden input
  // inside a form with a ResizeObserver, which jsdom does not have.
  beforeEach(() => {
    mockResizeObserver();
  });

  describe("given no way chosen yet", () => {
    it("shows the four ways, a dash in every row of the preview and no button", () => {
      renderStart();

      expect(screen.getAllByRole("radio")).toHaveLength(4);
      expect(
        screen.getByRole("heading", { name: "Podgląd szkicu" }),
      ).toBeVisible();
      expect(summaryValue("Pytania")).toBe("-");
      expect(summaryValue("Język")).toBe("-");
      expect(screen.queryByRole("button", { name: "Utwórz szkic" })).toBeNull();
    });
  });

  describe("when the author starts on their own", () => {
    it("lists an empty quiz in Polish and creates it with its title", async () => {
      const { store, onCreated, user } = renderStart();

      await user.click(screen.getByRole("radio", { name: /Samodzielnie/ }));
      await user.type(
        screen.getByRole("textbox", { name: "Tytuł quizu" }),
        "Budżet obywatelski 2026{Enter}",
      );

      expect(
        screen.getByRole("heading", { name: "Nowy quiz dostanie" }),
      ).toBeVisible();
      expect(summaryValue("Pytania")).toBe("0");
      expect(summaryValue("Język")).toBe("polski");
      await waitFor(() => expect(onCreated).toHaveBeenCalledTimes(1));

      const [summary] = await store.list();

      expect(onCreated).toHaveBeenCalledWith(summary.id);
      expect(summary).toMatchObject({
        title: "Budżet obywatelski 2026",
        questionCount: 0,
        status: "draft",
      });
    });
  });

  describe("when the author copies parts of the sample quiz", () => {
    it("lists what the ticked parts bring and creates the draft with them", async () => {
      const sample = createReadySampleQuiz();
      const { store, onCreated, user } = renderStart();

      await user.click(screen.getByRole("radio", { name: /Z innego quizu/ }));

      expect(
        screen.getByRole("button", { name: "Utwórz szkic" }),
      ).toBeDisabled();

      await user.click(screen.getByRole("radio", { name: /Przykładowy quiz/ }));
      await user.click(
        screen.getByRole("checkbox", { name: /Orientacje z typami/ }),
      );

      expect(summaryValue("Pytania")).toBe(String(sample.questions.length));
      expect(summaryValue("Orientacje")).toBe("0");

      await user.type(
        screen.getByRole("textbox", { name: "Tytuł nowego quizu" }),
        "Moje miasto",
      );
      await user.click(screen.getByRole("button", { name: "Utwórz szkic" }));
      await waitFor(() => expect(onCreated).toHaveBeenCalledTimes(1));

      const stored = await store.load(onCreated.mock.calls[0][0]);

      expect(stored.ok && stored.draft.orientations).toEqual([]);
      expect(stored.ok && stored.draft.questions).toHaveLength(
        sample.questions.length,
      );
      expect(stored.ok && stored.draft.source?.kind).toBe("copy");
    });
  });

  describe("when a public quiz cannot be read", () => {
    it("says so and offers no parts", async () => {
      const [quiz] = getPreparedQuizEntries();

      vi.mocked(quizCatalogueStore.read).mockResolvedValueOnce([
        { ...quiz, projectId: "project-1" },
      ]);

      const { readProject, user } = renderStart();

      await user.click(screen.getByRole("radio", { name: /Z innego quizu/ }));
      await user.click(
        await screen.findByRole("radio", { name: /Quiz Prezydencki 2025/ }),
      );

      expect(
        await screen.findByText(
          "Nie udało się wczytać tego quizu. Wybierz inny.",
        ),
      ).toBeVisible();
      expect(readProject).toHaveBeenCalledWith("project-1");
      expect(screen.queryByRole("group", { name: "Co skopiować?" })).toBeNull();
    });
  });

  describe("when the author pastes a draft file", () => {
    it("says why text that is not a draft cannot be read", async () => {
      const { user } = renderStart();

      await user.click(screen.getByRole("radio", { name: /Z pliku/ }));
      await user.type(
        screen.getByRole("textbox", { name: "albo wklej treść pliku" }),
        "nie json",
      );

      expect(screen.getByRole("alert")).toHaveTextContent(
        "To nie jest plik szkicu",
      );
      expect(
        screen.getByRole("button", { name: "Utwórz szkic" }),
      ).toBeDisabled();
    });

    it("lists the draft in the text and stores it as a new draft", async () => {
      const sample = createReadySampleQuiz();
      const { store, onCreated, user } = renderStart();

      await user.click(screen.getByRole("radio", { name: /Z pliku/ }));
      await user.click(
        screen.getByRole("textbox", { name: "albo wklej treść pliku" }),
      );
      await user.paste(JSON.stringify(sample));

      expect(summaryValue("Osie")).toBe(String(sample.axes.length));

      await user.click(screen.getByRole("button", { name: "Utwórz szkic" }));
      await waitFor(() => expect(onCreated).toHaveBeenCalledTimes(1));

      const [summary] = await store.list();

      expect(summary.id).not.toBe(sample.id);
      expect(onCreated).toHaveBeenCalledWith(summary.id);
    });
  });

  describe("when the author starts with an AI assistant", () => {
    it("says what is wrong with a reply that is not a quiz, and creates nothing", async () => {
      const { user } = renderStart();

      await user.click(screen.getByRole("radio", { name: /Z pomocą AI/ }));
      await user.click(
        screen.getByRole("textbox", { name: "Wklej odpowiedź AI" }),
      );
      await user.paste("Zacznijmy od tematu. O czym ma być quiz?");

      expect(screen.getByRole("alert")).toHaveTextContent(
        "W tej odpowiedzi nie ma quizu zapisanego w JSON.",
      );
      expect(
        screen.getByRole("button", { name: "Utwórz szkic" }),
      ).toBeDisabled();
    });

    it("previews the pasted quiz, counts it and stores it as a new draft", async () => {
      const { store, onCreated, user } = renderStart();

      await user.click(screen.getByRole("radio", { name: /Z pomocą AI/ }));
      await user.click(
        screen.getByRole("textbox", { name: "Wklej odpowiedź AI" }),
      );
      await user.paste(toReplyText(createAiDocument()));

      expect(
        screen.getByRole("region", { name: "Podgląd quizu z odpowiedzi AI" }),
      ).toHaveTextContent("Jakie miasto chcesz?");
      expect(summaryValue("Pytania")).toBe("3");
      expect(summaryValue("Orientacje")).toBe("2");

      await user.click(screen.getByRole("button", { name: "Utwórz szkic" }));
      await waitFor(() => expect(onCreated).toHaveBeenCalledTimes(1));

      const stored = await store.load(onCreated.mock.calls[0][0]);

      expect(stored.ok && stored.draft.questions).toHaveLength(3);
      expect(stored.ok && stored.draft.status).toBe("draft");
    });
  });

  describe("when the store refuses the draft", () => {
    it("says the draft was not saved and stays on the page", async () => {
      const store = createMemoryDraftStore();
      const refusing: QuizDraftStore = {
        ...store,
        create: async () => ({ ok: false, error: "storage" }),
      };
      const { onCreated, user } = renderStart(refusing);

      await user.click(screen.getByRole("radio", { name: /Samodzielnie/ }));
      await user.click(screen.getByRole("button", { name: "Utwórz szkic" }));

      expect(await screen.findByRole("alert")).toHaveTextContent(
        "Nie udało się zapisać szkicu",
      );
      expect(onCreated).not.toHaveBeenCalled();
    });
  });
});
