import { fireEvent, screen } from "@testing-library/react";
import { createMemoryRouter, Outlet, RouterProvider } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ACCOUNT } from "@/services/auth/utils/account/readAccount.fixtures";
import type { AdminOutletContext } from "@/types/admin";
import type { Account } from "@/types/auth";
import { useAdminQuiz } from "@/utils/admin/quizzes/useAdminQuiz";
import { useAdminQuizActions } from "@/utils/admin/quizzes/useAdminQuizActions";
import { useAdminQuizSlugs } from "@/utils/admin/quizzes/useAdminQuizSlugs";
import { useAdminQuizTags } from "@/utils/admin/quizzes/useAdminQuizTags";
import { useHeroElsewhere } from "@/utils/admin/quizzes/useHeroElsewhere";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import AdminQuizRoute, { meta } from "./admin.quizzes.$surveyId";

vi.mock("@/utils/admin/quizzes/useAdminQuiz");
vi.mock("@/utils/admin/quizzes/useAdminQuizActions");
vi.mock("@/utils/admin/quizzes/useAdminQuizTags");
vi.mock("@/utils/admin/quizzes/useAdminQuizSlugs");
vi.mock("@/utils/admin/quizzes/useHeroElsewhere");

const quiz = {
  state: {
    kind: "ready" as const,
    status: "READY_FOR_REVIEW" as const,
    details: {
      survey: createSurvey({ name: "Jak oszczędzać wodę w mieście?" }),
      isPublic: true,
      slugs: ["woda"],
    },
    tags: ["history"],
  },
  reload: vi.fn(),
  applyChange: vi.fn(),
};

const actions = (dialog?: "approve" | "owner") => ({
  dialog,
  isSending: false,
  failure: undefined,
  notice: undefined,
  open: vi.fn(),
  close: vi.fn(),
  move: vi.fn(),
  assignOwner: vi.fn(),
});

// Fictional moderators signed in with Google.
const ADMIN: Account = {
  ...ACCOUNT,
  signedInWith: "google",
  roles: ["CREATOR", "REVIEWER", "ADMIN"],
};
const REVIEWER: Account = { ...ADMIN, roles: ["CREATOR", "REVIEWER"] };

// The page inside the /admin layout, which tells it who the moderator is.
const renderAt = (
  address: string,
  account: Account = ADMIN,
  onRefusal = vi.fn(),
) => {
  const context: AdminOutletContext = { onRefusal, account };

  renderWithI18n(
    <RouterProvider
      router={createMemoryRouter(
        [
          {
            element: <Outlet context={context} />,
            children: [
              { path: "/admin/quizzes/:surveyId", element: <AdminQuizRoute /> },
            ],
          },
        ],
        { initialEntries: [address] },
      )}
    />,
  );
};

describe("the /admin/quizzes/:surveyId page", () => {
  const tags = { tags: ["history"], failure: undefined, toggle: vi.fn() };
  const slugs = {
    slugs: ["woda", "deszczowka"],
    isSaving: false,
    failure: undefined,
    change: vi.fn(async () => true),
  };

  beforeEach(() => {
    vi.mocked(useAdminQuiz).mockReturnValue(quiz);
    vi.mocked(useAdminQuizTags).mockReturnValue(tags);
    vi.mocked(useAdminQuizSlugs).mockReturnValue(slugs);
    vi.mocked(useHeroElsewhere).mockReturnValue([]);
  });

  describe("given a quiz in review", () => {
    it("reads it in the language of the page and wires the moves to it", () => {
      const current = actions();

      vi.mocked(useAdminQuizActions).mockReturnValue(current);
      renderAt("/admin/quizzes/s1");

      expect(useAdminQuiz).toHaveBeenCalledWith("s1", "pl");
      expect(useAdminQuizActions).toHaveBeenCalledWith({
        surveyId: "s1",
        onChanged: quiz.applyChange,
        onConflict: quiz.reload,
      });

      fireEvent.click(screen.getByRole("button", { name: "Opublikuj" }));

      expect(current.open).toHaveBeenCalledWith("approve");
      expect(
        screen.getByRole("button", { name: "Przypisz autora" }),
      ).toBeInTheDocument();
    });
  });

  describe("given the tags of the quiz", () => {
    it("edits the tags of the quiz read and wires the chips to them", () => {
      vi.mocked(useAdminQuizActions).mockReturnValue(actions());
      renderAt("/admin/quizzes/s1", REVIEWER);

      expect(useAdminQuizTags).toHaveBeenCalledWith("s1", ["history"]);

      fireEvent.click(screen.getByRole("button", { name: "Rozrywka" }));

      expect(tags.toggle).toHaveBeenCalledWith("entertainment");
    });

    it("names the quiz tagged hero elsewhere, read in the language of the page", () => {
      vi.mocked(useAdminQuizActions).mockReturnValue(actions());
      vi.mocked(useHeroElsewhere).mockReturnValue([
        { id: "s2", title: "Quiz Tożsamościowy", status: "PUBLISHED" },
      ]);
      renderAt("/admin/quizzes/s1", REVIEWER);

      expect(useHeroElsewhere).toHaveBeenCalledWith("s1", "pl");
      expect(
        screen.getByRole("link", { name: "Quiz Tożsamościowy" }),
      ).toHaveAttribute("href", "/admin/quizzes/s2");
    });
  });

  describe("given a save of the tags the API refused", () => {
    it("hands the refusal to the layout", () => {
      const onRefusal = vi.fn();

      vi.mocked(useAdminQuizTags).mockReturnValue({
        ...tags,
        failure: { kind: "signed-out" },
      });
      vi.mocked(useAdminQuizActions).mockReturnValue(actions());
      renderAt("/admin/quizzes/s1", ADMIN, onRefusal);

      expect(onRefusal).toHaveBeenCalledWith("signed-out");
    });
  });

  describe("given the slugs of the quiz", () => {
    it("edits the slugs of the quiz read and wires the list to them", () => {
      vi.mocked(useAdminQuizActions).mockReturnValue(actions());
      renderAt("/admin/quizzes/s1", REVIEWER);

      expect(useAdminQuizSlugs).toHaveBeenCalledWith("s1", ["woda"]);

      fireEvent.click(
        screen.getByRole("button", { name: "Usuń: /quizzes/woda" }),
      );

      expect(slugs.change).toHaveBeenCalledWith(["deszczowka"]);
    });
  });

  describe("given a save of the slugs the API refused", () => {
    it("hands the refusal to the layout", () => {
      const onRefusal = vi.fn();

      vi.mocked(useAdminQuizSlugs).mockReturnValue({
        ...slugs,
        failure: { kind: "google-required" },
      });
      vi.mocked(useAdminQuizActions).mockReturnValue(actions());
      renderAt("/admin/quizzes/s1", ADMIN, onRefusal);

      expect(onRefusal).toHaveBeenCalledWith("google-required");
    });
  });

  describe("given a reviewer who is not an admin", () => {
    it("offers the moves without assigning an author, nor its dialog", () => {
      vi.mocked(useAdminQuizActions).mockReturnValue(actions("owner"));
      renderAt("/admin/quizzes/s1", REVIEWER);

      expect(screen.getByRole("button", { name: "Opublikuj" })).toBeTruthy();
      expect(
        screen.queryByRole("button", { name: "Przypisz autora" }),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByText("Przypisz", { selector: "button" }),
      ).not.toBeInTheDocument();
    });
  });

  describe("given the approve dialog open", () => {
    it("sends the move with the reason", () => {
      const current = actions("approve");

      vi.mocked(useAdminQuizActions).mockReturnValue(current);
      renderAt("/admin/quizzes/s1");
      fireEvent.click(
        screen.getAllByRole("button", { name: "Opublikuj" }).at(-1) as Element,
      );

      expect(current.move).toHaveBeenCalledWith(
        "approve",
        "Zgodny z zasadami myPolitics.",
      );
    });
  });

  describe("given the owner dialog open", () => {
    it("shows it", () => {
      vi.mocked(useAdminQuizActions).mockReturnValue(actions("owner"));
      renderAt("/admin/quizzes/s1");

      expect(screen.getByText("Przypisz", { selector: "button" })).toBeTruthy();
    });
  });

  describe("given a reading the API refused", () => {
    it("hands the refusal to the layout", () => {
      const onRefusal = vi.fn();

      vi.mocked(useAdminQuiz).mockReturnValue({
        ...quiz,
        state: { kind: "failed", refusal: "signed-out" },
      });
      vi.mocked(useAdminQuizActions).mockReturnValue(actions());
      renderAt("/admin/quizzes/s1", ADMIN, onRefusal);

      expect(onRefusal).toHaveBeenCalledWith("signed-out");
    });
  });

  describe("the meta", () => {
    it("names the panel without a quiz id too", () => {
      const tags = meta({ matches: [], params: {} } as never);

      expect(tags).toContainEqual(expect.objectContaining({ name: "robots" }));
    });

    it("is never indexed", () => {
      const tags = meta({
        matches: [],
        params: { surveyId: "s1" },
      } as never);

      expect(tags).toContainEqual(expect.objectContaining({ name: "robots" }));
    });
  });
});
