import { screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import { getDraftStore } from "@/services/draft-store/client/getDraftStore";
import type { QuizDraftStore } from "@/types/draft-store";
import { getSiteMeta } from "@/utils/document/getSiteMeta";
import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import EditorTryRoute, { meta } from "./editor.$draftId_.try";

vi.mock("@/services/draft-store/client/getDraftStore");

const renderPage = (address: string) => {
  const router = createMemoryRouter(
    [{ path: "/editor/:draftId/try", element: <EditorTryRoute /> }],
    { initialEntries: [address] },
  );

  return renderWithI18n(<RouterProvider router={router} />);
};

const useStore = (store: QuizDraftStore) =>
  vi.mocked(getDraftStore).mockReturnValue({ store, isPersistent: true });

describe("<EditorTryRoute />", () => {
  beforeEach(async () => {
    const store = createMemoryDraftStore();

    await store.create(createTestDraft());
    useStore(store);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    sessionStorage.clear();
  });

  describe("given a build with the editor", () => {
    beforeEach(() => {
      vi.stubEnv("VITE_EDITOR", "true");
    });

    it("shows the loading skeleton while the draft is read", () => {
      renderPage(`/editor/${DRAFT_ID}/try`);

      expect(
        screen.queryByRole("heading", { name: "Jakie miasto chcesz?" }),
      ).toBeNull();
      expect(screen.getByRole("status")).toHaveTextContent(
        "Wczytywanie szkicu",
      );
    });

    it("runs the draft of the address, titled with the quiz title", async () => {
      renderPage(`/editor/${DRAFT_ID}/try`);

      expect(
        await screen.findByRole("heading", {
          level: 1,
          name: "Jakie miasto chcesz?",
        }),
      ).toBeVisible();
      expect(screen.getByText("Nieopublikowany")).toBeVisible();
    });

    it("leads the way back to the tab named in the address", async () => {
      renderPage(`/editor/${DRAFT_ID}/try?tab=results`);

      expect(
        await screen.findByRole("link", { name: "Wróć do edycji" }),
      ).toHaveAttribute("href", `/editor/${DRAFT_ID}?tab=results`);
    });

    it("says when there is no such draft", async () => {
      renderPage("/editor/missing/try");

      expect(
        await screen.findByRole("heading", { name: "Nie ma takiego szkicu" }),
      ).toBeVisible();
    });
  });

  describe("given a build without the editor", () => {
    it("answers as an address the app does not have", () => {
      vi.stubEnv("VITE_EDITOR", "");

      renderPage(`/editor/${DRAFT_ID}/try`);

      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        "To jest błąd 404",
      );
      expect(
        screen.queryByRole("heading", { name: "Jakie miasto chcesz?" }),
      ).toBeNull();
    });
  });

  describe("meta", () => {
    const tags = meta({
      matches: [{ meta: getSiteMeta() }, { meta: [] }],
    } as unknown as Parameters<typeof meta>[0]);

    it("gives the page its own title", () => {
      expect(tags).toContainEqual({ title: "Wypróbuj quiz | myPolitics" });
    });

    it("asks search engines not to index the address", () => {
      expect(tags).toContainEqual({ name: "robots", content: "noindex" });
    });
  });
});
