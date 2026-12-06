import { screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { MyQuizzesPage } from "@/components/editor/MyQuizzesPage/MyQuizzesPage";
import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import { getDraftStore } from "@/services/draft-store/client/getDraftStore";
import { getSiteMeta } from "@/utils/document/getSiteMeta";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import EditorIndexRoute, { meta } from "./editor._index";

vi.mock("@/services/draft-store/client/getDraftStore");
vi.mock("@/components/editor/MyQuizzesPage/MyQuizzesPage", () => ({
  MyQuizzesPage: vi.fn(() => <p>Lista quizów</p>),
}));

const STORE = createMemoryDraftStore();

const renderPage = () => {
  const router = createMemoryRouter(
    [{ path: "/editor", element: <EditorIndexRoute /> }],
    { initialEntries: ["/editor"] },
  );

  renderWithI18n(<RouterProvider router={router} />);
};

describe("<EditorIndexRoute />", () => {
  beforeEach(() => {
    vi.mocked(getDraftStore).mockReturnValue({
      store: STORE,
      isPersistent: true,
    });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  describe("given a build with the editor", () => {
    it("shows the author's list on the app's draft store", () => {
      vi.stubEnv("VITE_EDITOR", "true");

      renderPage();

      expect(screen.getByText("Lista quizów")).toBeVisible();
      expect(vi.mocked(MyQuizzesPage).mock.calls[0][0]).toEqual({
        store: STORE,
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
      expect(screen.queryByText("Lista quizów")).toBeNull();
    });
  });
});

describe("meta of the author's list", () => {
  const tags = meta({
    matches: [{ meta: getSiteMeta() }, { meta: [] }],
  } as unknown as Parameters<typeof meta>[0]);

  it("gives it its own title", () => {
    expect(tags).toContainEqual({ title: "Moje quizy | myPolitics" });
  });

  it("asks search engines not to index it", () => {
    expect(tags).toContainEqual({ name: "robots", content: "noindex" });
  });
});
