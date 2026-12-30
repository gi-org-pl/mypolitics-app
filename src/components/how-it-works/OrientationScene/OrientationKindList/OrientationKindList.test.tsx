import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationKindList } from "./OrientationKindList";

describe("<OrientationKindList />", () => {
  it("lists the orientations under the name of their type", () => {
    renderWithI18n(
      <OrientationKindList
        type="place"
        orientations={[
          { id: "mountains", name: "Góry", type: "place" },
          { id: "sea", name: "Morze", type: "place" },
        ]}
      />,
    );

    expect(
      within(screen.getByRole("list", { name: "Miejsca" }))
        .getAllByRole("listitem")
        .map(({ textContent }) => textContent),
    ).toEqual(["Góry", "Morze"]);
  });
});
