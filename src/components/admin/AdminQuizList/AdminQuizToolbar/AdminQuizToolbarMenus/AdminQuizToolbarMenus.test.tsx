import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { DEFAULT_ADMIN_QUIZ_FILTERS } from "@/constants/admin-quizzes";
import type { AdminQuizFilters } from "@/types/admin-quizzes";
import { renderHookWithI18n } from "@/utils/vitest/renderHookWithI18n";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { useAdminQuizFilterGroups } from "../utils/useAdminQuizFilterGroups";
import { AdminQuizToolbarMenus } from "./AdminQuizToolbarMenus";

const FILTERS: AdminQuizFilters = {
  ...DEFAULT_ADMIN_QUIZ_FILTERS,
  topics: ["history"],
};

describe("<AdminQuizToolbarMenus />", () => {
  it.each([
    ["Temat Historia", "Świat", { topics: ["history", "world"] }],
    ["Oznaczenie", "Wyróżnione", { specialTags: ["featured"] }],
    ["Rodzaj", "Oficjalne", { types: ["OFFICIAL"] }],
    ["Brakuje", "Adres", { gaps: ["address"] }],
  ])("adds an option of the menu %s", (menu, option, change) => {
    const onChange = vi.fn();
    const { result } = renderHookWithI18n(() =>
      useAdminQuizFilterGroups(FILTERS, undefined, true),
    );
    renderWithI18n(
      <AdminQuizToolbarMenus
        filters={FILTERS}
        groups={result.current}
        onChange={onChange}
      />,
    );

    fireEvent.click(screen.getByRole("button", { name: menu }));
    fireEvent.click(screen.getByRole("button", { name: option }));

    expect(onChange).toHaveBeenCalledWith(change);
  });
});
