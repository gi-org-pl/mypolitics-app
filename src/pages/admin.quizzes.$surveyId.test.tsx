import { act, fireEvent, screen, waitFor } from "@testing-library/react";
import { createMemoryRouter, Outlet, RouterProvider } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ACCOUNT } from "@/services/auth/utils/account/readAccount.fixtures";
import type { AdminOutletContext } from "@/types/admin";
import type { Account } from "@/types/auth";
import { useAdminQuizType } from "@/utils/admin/quizzes/quiz-type/useAdminQuizType";
import { useQuizVersions } from "@/utils/admin/quizzes/quiz-versions/useQuizVersions";
import { useAdminQuiz } from "@/utils/admin/quizzes/useAdminQuiz";
import { useAdminQuizActions } from "@/utils/admin/quizzes/useAdminQuizActions";
import { useAdminQuizSlugs } from "@/utils/admin/quizzes/useAdminQuizSlugs";
import {
  type SaveSurveyTags,
  useAdminQuizTags,
} from "@/utils/admin/quizzes/useAdminQuizTags";
import { useHeroElsewhere } from "@/utils/admin/quizzes/useHeroElsewhere";
import { useQuizOwner } from "@/utils/admin/quizzes/useQuizOwner";
import { useSaveQuizTags } from "@/utils/admin/quizzes/useSaveQuizTags";
import { useProjectStatistics } from "@/utils/admin/statistics/project-statistics/useProjectStatistics";
import { createProjectStatistics } from "@/utils/admin/statistics/statistics.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { createSurvey } from "@/utils/vitest/survey/createSurvey";

import AdminQuizRoute, { meta } from "./admin.quizzes.$surveyId";

vi.mock("@/utils/admin/quizzes/quiz-type/useAdminQuizType");
vi.mock("@/utils/admin/quizzes/quiz-versions/useQuizVersions");
vi.mock("@/utils/admin/quizzes/useAdminQuiz");
vi.mock("@/utils/admin/quizzes/useAdminQuizActions");
vi.mock("@/utils/admin/quizzes/useAdminQuizTags");
vi.mock("@/utils/admin/quizzes/useSaveQuizTags");
vi.mock("@/utils/admin/quizzes/useAdminQuizSlugs");
vi.mock("@/utils/admin/quizzes/useHeroElsewhere");
vi.mock("@/utils/admin/quizzes/useQuizOwner");
vi.mock("@/utils/admin/statistics/project-statistics/useProjectStatistics");

const quiz = {
  state: {
    kind: "ready" as const,
    status: "READY_FOR_REVIEW" as const,
    type: "COMMUNITY" as const,
    details: {
      survey: createSurvey({ name: "Jak oszczędzać wodę w mieście?" }),
      isPublic: true,
      slugs: ["woda"],
    },
    tags: ["history"],
    ownerAccountId: "acc-1",
  },
  reload: vi.fn(),
  applyChange: vi.fn(),
  applyType: vi.fn(),
  applyOwner: vi.fn(),
  applyPublic: vi.fn(),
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
  const saveTags = vi.fn();
  const slugs = {
    slugs: ["woda", "deszczowka"],
    isSaving: false,
    failure: undefined,
    change: vi.fn(async () => true),
  };

  const type = { isSaving: false, change: vi.fn(), sendAgain: vi.fn() };

  beforeEach(() => {
    vi.mocked(useAdminQuizType).mockReturnValue(type);
    vi.mocked(useQuizVersions).mockReturnValue([]);
    vi.mocked(useAdminQuiz).mockReturnValue(quiz);
    vi.mocked(useAdminQuizTags).mockReturnValue(tags);
    vi.mocked(useSaveQuizTags).mockReturnValue(saveTags);
    vi.mocked(useAdminQuizSlugs).mockReturnValue(slugs);
    vi.mocked(useHeroElsewhere).mockReturnValue([]);
    vi.mocked(useProjectStatistics).mockReturnValue({
      state: { kind: "ready", statistics: createProjectStatistics(1240) },
      retry: vi.fn(),
    });
    vi.mocked(useQuizOwner).mockReturnValue({
      kind: "account",
      account: {
        id: "acc-1",
        email: "jan.kowalski@example.com",
        name: "Jan Kowalski",
      },
    });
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
        onOwnerChanged: quiz.applyOwner,
        onConflict: quiz.reload,
      });

      fireEvent.click(screen.getByRole("button", { name: "Opublikuj" }));

      expect(current.open).toHaveBeenCalledWith("approve");
      expect(
        screen.getByRole("button", { name: "Zmień konto" }),
      ).toBeInTheDocument();
    });
  });

  describe("given the statistics of the quiz", () => {
    it("reads them for its project once their tab is open", () => {
      const survey = createSurvey({ projectId: "p1" });

      vi.mocked(useAdminQuizActions).mockReturnValue(actions());
      vi.mocked(useAdminQuiz).mockReturnValue({
        ...quiz,
        state: {
          ...quiz.state,
          details: { ...quiz.state.details, survey },
        },
      });
      renderAt("/admin/quizzes/s1");

      expect(useProjectStatistics).toHaveBeenLastCalledWith(undefined);

      fireEvent.click(screen.getByRole("tab", { name: "Statystyki" }));

      expect(useProjectStatistics).toHaveBeenLastCalledWith({
        projectId: "p1",
      });
      expect(
        screen.getByRole("tabpanel", { name: "Statystyki" }),
      ).toHaveTextContent(/1\s?240/);
    });
  });

  describe("given an admin", () => {
    it("shows the account of the quiz, with a link to it", () => {
      vi.mocked(useAdminQuizActions).mockReturnValue(actions());
      renderAt("/admin/quizzes/s1");

      expect(useQuizOwner).toHaveBeenLastCalledWith({
        ownerAccountId: "acc-1",
      });
      expect(
        screen.getByRole("link", { name: /Jan Kowalski/ }),
      ).toHaveAttribute("href", "/admin/accounts/acc-1");
    });
  });

  describe("given the tags of the quiz", () => {
    it("edits the tags of the quiz read and wires the chips to them", () => {
      vi.mocked(useAdminQuizActions).mockReturnValue(actions());
      renderAt("/admin/quizzes/s1", REVIEWER);

      expect(useAdminQuizTags).toHaveBeenCalledWith(
        "s1",
        ["history"],
        saveTags,
      );

      fireEvent.click(screen.getByRole("button", { name: "Rozrywka" }));

      expect(tags.toggle).toHaveBeenCalledWith("entertainment");
    });

    it.each([
      ["an admin and a quiz not public yet", ADMIN, false, true],
      ["an admin and a public quiz", ADMIN, true, false],
      ["a reviewer and a quiz not public yet", REVIEWER, false, false],
    ])(
      "knows for %s whether a special tag may make the quiz public",
      (_, account, isPublic, expected) => {
        vi.mocked(useAdminQuizActions).mockReturnValue(actions());
        vi.mocked(useAdminQuiz).mockReturnValue({
          ...quiz,
          state: {
            ...quiz.state,
            details: { ...quiz.state.details, isPublic },
          },
        });
        renderAt("/admin/quizzes/s1", account);

        expect(useSaveQuizTags).toHaveBeenLastCalledWith(
          expected,
          quiz.applyPublic,
        );
      },
    );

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

  describe("given the type of the quiz", () => {
    it("lets an admin change it, and the hook change the quiz in place", () => {
      vi.mocked(useAdminQuizActions).mockReturnValue(actions());
      renderAt("/admin/quizzes/s1");

      expect(useAdminQuizType).toHaveBeenCalledWith({
        surveyId: "s1",
        status: "READY_FOR_REVIEW",
        onSaved: quiz.applyType,
        onStatusChanged: quiz.applyChange,
      });
      expect(
        screen.getByRole("radio", { name: "Społecznościowy" }),
      ).toBeChecked();

      fireEvent.click(screen.getByRole("radio", { name: "Oficjalny" }));

      expect(type.change).toHaveBeenCalledWith("OFFICIAL");
    });

    it("shows the type asked for while it is saved", () => {
      vi.mocked(useAdminQuizActions).mockReturnValue(actions());
      vi.mocked(useAdminQuizType).mockReturnValue({
        ...type,
        wanted: "OFFICIAL",
        isSaving: true,
      });
      renderAt("/admin/quizzes/s1");

      expect(screen.getByRole("radio", { name: "Oficjalny" })).toBeChecked();
    });

    it("only shows it once the quiz is published", () => {
      vi.mocked(useAdminQuizActions).mockReturnValue(actions());
      vi.mocked(useAdminQuiz).mockReturnValue({
        ...quiz,
        state: { ...quiz.state, status: "PUBLISHED" },
      });
      renderAt("/admin/quizzes/s1");

      expect(screen.getByRole("radio", { name: "Oficjalny" })).toBeDisabled();
    });

    it("sends a quiz left a draft for review again", () => {
      vi.mocked(useAdminQuizActions).mockReturnValue(actions());
      vi.mocked(useAdminQuizType).mockReturnValue({
        ...type,
        failure: { kind: "withdrawn", isTypeSaved: true },
      });
      renderAt("/admin/quizzes/s1");
      fireEvent.click(
        screen.getByRole("button", { name: "Wyślij do sprawdzenia" }),
      );

      expect(type.sendAgain).toHaveBeenCalledTimes(1);
    });

    it("hands a refused save to the layout", () => {
      const onRefusal = vi.fn();

      vi.mocked(useAdminQuizActions).mockReturnValue(actions());
      vi.mocked(useAdminQuizType).mockReturnValue({
        ...type,
        failure: { kind: "signed-out" },
      });
      renderAt("/admin/quizzes/s1", ADMIN, onRefusal);

      expect(onRefusal).toHaveBeenCalledWith("signed-out");
    });
  });

  describe("given a reviewer who is not an admin", () => {
    it("shows the account the API gives them, only to see", () => {
      vi.mocked(useAdminQuizActions).mockReturnValue(actions());
      renderAt("/admin/quizzes/s1", REVIEWER);

      expect(useQuizOwner).toHaveBeenLastCalledWith({
        ownerAccountId: "acc-1",
      });
      expect(screen.getByRole("region", { name: "Konto" })).toHaveTextContent(
        "Jan Kowalski",
      );
      expect(screen.queryByRole("link", { name: /Jan Kowalski/ })).toBeNull();
      expect(screen.queryByRole("button", { name: /konto$/ })).toBeNull();
    });

    it("offers the moves alone when the API refuses the account, without its dialog", () => {
      const onRefusal = vi.fn();

      vi.mocked(useAdminQuizActions).mockReturnValue(actions("owner"));
      vi.mocked(useQuizOwner).mockReturnValue({
        kind: "unknown",
        accountId: "acc-1",
      });
      renderAt("/admin/quizzes/s1", REVIEWER, onRefusal);

      expect(onRefusal).not.toHaveBeenCalled();
      expect(screen.queryByRole("region", { name: "Konto" })).toBeNull();
      expect(screen.getByRole("button", { name: "Opublikuj" })).toBeTruthy();
      expect(screen.queryByRole("radio", { name: "Oficjalny" })).toBeNull();
      expect(
        screen.queryByRole("button", { name: /konto$/ }),
      ).not.toBeInTheDocument();
      expect(
        screen.queryByText("Ustaw", { selector: "button" }),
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
    it("shows it, with no account as a choice for a quiz that has one, and sends that choice", () => {
      const current = actions("owner");

      vi.mocked(useAdminQuizActions).mockReturnValue(current);
      renderAt("/admin/quizzes/s1");

      expect(screen.getByText("Ustaw", { selector: "button" })).toBeTruthy();
      fireEvent.click(
        screen.getAllByRole("button", { name: "Bez konta" }).at(-1) as Element,
      );
      fireEvent.change(screen.getByRole("textbox", { name: "Powód" }), {
        target: { value: "Zwrot autorowi." },
      });
      fireEvent.click(screen.getByText("Ustaw", { selector: "button" }));

      expect(current.assignOwner).toHaveBeenCalledWith(null, "Zwrot autorowi.");
    });
  });

  describe("given another quiz opened from the review", () => {
    const openOther = async (link: HTMLElement) => {
      fireEvent.click(link);
      await waitFor(() => expect(link).not.toBeInTheDocument());
    };

    beforeEach(() => {
      vi.mocked(useAdminQuizActions).mockReturnValue(actions());
      vi.mocked(useHeroElsewhere).mockImplementation((surveyId) =>
        surveyId === "s1"
          ? [{ id: "s2", title: "Quiz Tożsamościowy", status: "PUBLISHED" }]
          : [],
      );
    });

    it("saves the tags of each quiz onto that quiz, also while a save runs", async () => {
      const actual = await vi.importActual<
        typeof import("@/utils/admin/quizzes/useAdminQuizTags")
      >("@/utils/admin/quizzes/useAdminQuizTags");
      const answers: (() => void)[] = [];
      const save = vi.fn<SaveSurveyTags>(
        (_, sent) =>
          new Promise((resolve) => {
            answers.push(() => resolve({ kind: "saved", tags: [...sent] }));
          }),
      );

      vi.mocked(useAdminQuizTags).mockImplementation((surveyId, saved) =>
        actual.useAdminQuizTags(surveyId, saved, save),
      );
      renderAt("/admin/quizzes/s1", REVIEWER);
      fireEvent.click(screen.getByRole("button", { name: "Rozrywka" }));
      await openOther(screen.getByRole("link", { name: "Quiz Tożsamościowy" }));
      fireEvent.click(screen.getByRole("button", { name: "Rozrywka" }));
      await act(async () => answers[0]());

      expect(save.mock.calls).toEqual([
        ["s1", ["history", "entertainment"]],
        ["s2", ["history", "entertainment"]],
      ]);
    });

    it("leaves the open dialog behind", async () => {
      const actual = await vi.importActual<
        typeof import("@/utils/admin/quizzes/useAdminQuizActions")
      >("@/utils/admin/quizzes/useAdminQuizActions");
      const publishButtons = () =>
        screen.getAllByText("Opublikuj", { selector: "button" });

      vi.mocked(useAdminQuizActions).mockImplementation(
        actual.useAdminQuizActions,
      );
      renderAt("/admin/quizzes/s1");

      const link = screen.getByRole("link", { name: "Quiz Tożsamościowy" });

      fireEvent.click(publishButtons()[0]);
      expect(publishButtons()).toHaveLength(2);

      await openOther(link);

      expect(publishButtons()).toHaveLength(1);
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
