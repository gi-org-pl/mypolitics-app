import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import { getDraftStore } from "@/services/draft-store/client/getDraftStore";
import type { QuizDraftStore } from "@/types/draft-store";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import EditorNewRoute, { meta } from "./editor.new";

vi.mock("@/services/draft-store/client/getDraftStore");

let store: QuizDraftStore;

const renderPage = () => {
  const router = createMemoryRouter(
    [
      { path: "/editor/new", element: <EditorNewRoute /> },
      { path: "/editor/:draftId", element: <p>draft page</p> },
    ],
    { initialEntries: ["/editor", "/editor/new"], initialIndex: 1 },
  );

  renderWithI18n(<RouterProvider router={router} />);

  return router;
};

describe("<EditorNewRoute />", () => {
  beforeEach(() => {
    store = createMemoryDraftStore();
    vi.mocked(getDraftStore).mockReturnValue({ store, isPersistent: true });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  describe("given a build with the editor", () => {
    describe("when a quiz is started on its own", () => {
      it("stores the draft in the app's store and opens it in place of the start page", async () => {
        vi.stubEnv("VITE_EDITOR", "true");
        const user = userEvent.setup();
        const router = renderPage();

        await user.click(screen.getByRole("radio", { name: /Samodzielnie/ }));
        await user.type(
          screen.getByRole("textbox", { name: "Tytuł quizu" }),
          "Budżet 2026",
        );
        await user.click(screen.getByRole("button", { name: "Utwórz szkic" }));

        expect(await screen.findByText("draft page")).toBeVisible();

        const [summary] = await store.list();

        expect(summary.title).toBe("Budżet 2026");
        expect(router.state.location.pathname).toBe(`/editor/${summary.id}`);
        expect(router.state.historyAction).toBe("REPLACE");
      });
    });
  });

  describe("given a build without the editor", () => {
    it("answers as an address the app does not have", () => {
      vi.stubEnv("VITE_EDITOR", "");

      renderPage();

      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        "To jest błąd 404",
      );
      expect(screen.queryByRole("radio", { name: /Samodzielnie/ })).toBeNull();
    });
  });

  describe("meta", () => {
    it("asks search engines not to index the address, and keeps the title of the app", () => {
      expect(
        meta({
          matches: [{ meta: [{ title: "myPolitics" }] }, { meta: [] }],
        } as unknown as Parameters<typeof meta>[0]),
      ).toEqual([
        { title: "myPolitics" },
        { name: "robots", content: "noindex" },
      ]);
    });
  });
});
