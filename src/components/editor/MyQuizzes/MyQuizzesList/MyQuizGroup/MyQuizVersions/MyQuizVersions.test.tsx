import { screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";

import { createMyQuiz } from "@/utils/my-quizzes/myQuizzes.fixtures";
import { createMyQuizHandlers } from "@/utils/vitest/my-quizzes/createMyQuizHandlers";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { MyQuizVersions } from "./MyQuizVersions";

const VERSIONS = [
  createMyQuiz({ id: "a2", source: "account", status: "published" }),
  createMyQuiz({ id: "a1", source: "account", status: "replaced" }),
];

describe("<MyQuizVersions />", () => {
  it("lists the versions from the newest, numbered from the oldest, and marks the current one", () => {
    renderWithI18n(
      <MemoryRouter>
        <MyQuizVersions
          id="versions"
          versions={VERSIONS}
          live={VERSIONS[0]}
          title="Quiz"
          layout="card"
          failures={[{ quizKey: "account-a1", kind: "export", retry: vi.fn() }]}
          busy={{ quizKey: "account-a2", kind: "new-version" }}
          handlers={createMyQuizHandlers()}
          onDismissFailure={vi.fn()}
        />
      </MemoryRouter>,
    );
    const list = screen.getByRole("list", { name: "Quiz" });
    const [second, first] = within(list).getAllByRole("listitem");

    expect(list).toHaveAttribute("id", "versions");
    expect(within(second).getByText("Wersja 2")).toBeVisible();
    expect(within(second).getByText("Aktualna")).toBeVisible();
    expect(
      within(second).getByRole("button", { name: "Więcej: Quiz, wersja 2" }),
    ).toBeDisabled();
    expect(within(second).queryByRole("alert")).toBeNull();
    expect(within(first).getByText("Wersja 1")).toBeVisible();
    expect(within(first).queryByText("Aktualna")).toBeNull();
    expect(within(first).getByRole("alert")).toBeVisible();
  });
});
