import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { DEFAULT_ADMIN_QUIZ_FILTERS } from "@/constants/admin-quizzes";
import type { AdminQuizFilters } from "@/types/admin-quizzes";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { useAdminQuizFilterGroups } from "../../utils/useAdminQuizFilterGroups";
import { AdminQuizFilterSet } from "./AdminQuizFilterSet";

const FILTERS: AdminQuizFilters = {
  ...DEFAULT_ADMIN_QUIZ_FILTERS,
  query: "klimat",
  topics: ["history"],
};

const renderSet = () => {
  const onChange = vi.fn();
  const { result } = renderHookWithI18n(() =>
    useAdminQuizFilterGroups(FILTERS, undefined, true),
  );
  renderWithI18n(
    <AdminQuizFilterSet
      filters={FILTERS}
      groups={result.current}
      resultCount={2}
      onChange={onChange}
      onDone={vi.fn()}
    />,
  );

  return onChange;
};

describe("<AdminQuizFilterSet />", () => {
  it.each([
    ["Historia", { topics: [] }],
    ["Wyróżnione", { specialTags: ["featured"] }],
    ["Społecznościowe", { types: ["COMMUNITY"] }],
    ["Adres", { gaps: ["address"] }],
    ["Najstarsze", { sort: "oldest" }],
  ])("passes the choice of %s on", (option, change) => {
    const onChange = renderSet();

    fireEvent.click(screen.getByRole("button", { name: option }));

    expect(onChange).toHaveBeenCalledWith(change);
  });

  describe("when the choices are cleared", () => {
    it("keeps the status and the search", () => {
      const onChange = renderSet();

      fireEvent.click(screen.getByRole("button", { name: "Wyczyść" }));

      expect(onChange).toHaveBeenCalledWith({
        topics: [],
        specialTags: [],
        types: [],
        gaps: [],
        sort: "newest",
      });
    });
  });
});
