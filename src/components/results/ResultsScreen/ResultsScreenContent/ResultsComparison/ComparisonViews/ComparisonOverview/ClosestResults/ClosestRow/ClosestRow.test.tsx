import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { namedGroup, unnamedGroup } from "../ClosestResults.fixtures";
import type { ClosestGroup } from "../ClosestResults.types";
import { ClosestRow } from "./ClosestRow";

const renderRow = (group: ClosestGroup) =>
  renderWithI18n(
    <ul>
      <ClosestRow group={group} />
    </ul>,
  );

describe("<ClosestRow />", () => {
  describe("given a result and the people closest to it", () => {
    it("names the result", () => {
      renderRow(namedGroup);

      expect(screen.getByTestId("closest-row-name")).toHaveTextContent(
        "Progresywizm",
      );
    });

    it("lists everyone closest to it, each by name with how close", () => {
      renderRow(namedGroup);

      const people = within(
        screen.getByRole("list", { name: "Progresywizm" }),
      ).getAllByRole("listitem");

      expect(people.map((person) => person.textContent)).toEqual([
        "78%",
        "91%",
        "60%",
      ]);
      expect(
        people.map((person) =>
          within(person).getByRole("img").getAttribute("aria-label"),
        ),
      ).toEqual(["Ty", "Znajomy B", "Znajomy D"]);
    });
  });

  describe("given a result with a drawn avatar", () => {
    it("draws it in place of the image", () => {
      renderRow({
        ...namedGroup,
        orientation: createOrientation("liberal", "Liberał", {
          imageUrl: "/liberal.svg",
          avatar: { kind: "emoji", emoji: "🗽" },
        }),
      });

      expect(screen.getByTestId("avatar-renderer")).toHaveTextContent("🗽");
    });
  });

  describe("given the people closest to no result", () => {
    it("says there is no match, in grey, with no value", () => {
      renderRow(unnamedGroup);

      const name = screen.getByTestId("closest-row-name");

      expect(name).toHaveTextContent("Brak dopasowania");
      expect(name).toHaveClass("text-gi-primary/50");
      expect(
        within(
          screen.getByRole("list", { name: "Brak dopasowania" }),
        ).getByRole("listitem"),
      ).toHaveTextContent(/^$/);
    });
  });
});
