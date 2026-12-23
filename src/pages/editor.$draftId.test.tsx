import { screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { GlossaryProvider } from "@/components/shared/GlossaryProvider/GlossaryProvider";
import { createMemoryDraftStore } from "@/services/draft-store/client/createMemoryDraftStore";
import { getDraftStore } from "@/services/draft-store/client/getDraftStore";
import { AuthSessionContext } from "@/utils/auth/authSessionContext";
import { getSiteMeta } from "@/utils/document/getSiteMeta";
import {
  createTestDraft,
  DRAFT_ID,
} from "@/utils/quiz-draft/quizDraft.fixtures";
import { createSessionValue } from "@/utils/vitest/auth/createSessionValue";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import EditorDraftRoute, { meta } from "./editor.$draftId";

vi.mock("@/services/draft-store/client/getDraftStore");

const renderPage = (address: string) => {
  const router = createMemoryRouter(
    [{ path: "/editor/:draftId", element: <EditorDraftRoute /> }],
    { initialEntries: [address] },
  );

  renderWithI18n(
    <AuthSessionContext value={createSessionValue()}>
      <GlossaryProvider sampleQuizHref="/">
        <RouterProvider router={router} />
      </GlossaryProvider>
    </AuthSessionContext>,
  );
};

describe("<EditorDraftRoute />", () => {
  beforeEach(async () => {
    const store = createMemoryDraftStore();

    await store.create(createTestDraft());
    vi.mocked(getDraftStore).mockReturnValue({
      store,
      isPersistent: true,
    });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  describe("given a build with the editor", () => {
    it("opens the draft of the address from the browser's store", async () => {
      vi.stubEnv("VITE_EDITOR", "true");

      renderPage(`/editor/${DRAFT_ID}`);

      expect(
        await screen.findByRole("textbox", { name: "Tytuł quizu" }),
      ).toHaveValue("Jakie miasto chcesz?");
    });

    it("says when there is no such draft", async () => {
      vi.stubEnv("VITE_EDITOR", "true");

      renderPage("/editor/missing");

      expect(
        await screen.findByRole("heading", { name: "Nie ma takiego szkicu" }),
      ).toBeVisible();
    });
  });

  describe("given a build without the editor", () => {
    it("answers as an address the app does not have", () => {
      vi.stubEnv("VITE_EDITOR", "");

      renderPage(`/editor/${DRAFT_ID}`);

      expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
        "To jest błąd 404",
      );
      expect(screen.queryByRole("textbox", { name: "Tytuł quizu" })).toBeNull();
    });
  });

  describe("meta", () => {
    const tags = meta({
      matches: [{ meta: getSiteMeta() }, { meta: [] }],
    } as unknown as Parameters<typeof meta>[0]);

    it("gives the page its own title", () => {
      expect(tags).toContainEqual({ title: "Edycja quizu | myPolitics" });
    });

    it("asks search engines not to index the address", () => {
      expect(tags).toContainEqual({ name: "robots", content: "noindex" });
    });
  });
});
