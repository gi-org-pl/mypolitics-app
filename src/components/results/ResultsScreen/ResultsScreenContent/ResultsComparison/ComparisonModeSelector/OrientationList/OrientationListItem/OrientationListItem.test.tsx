import { fireEvent, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { Orientation } from "@/types/orientation";
import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationListItem } from "./OrientationListItem";

const ORIENTATION: Orientation = {
  id: "progressivism",
  type: "ideology",
  name: "Progresywizm",
  color: "#9b59b6",
  imageUrl: "https://example.org/progressivism.svg",
};

const renderItem = (orientation: Orientation = ORIENTATION) => {
  const onPick = vi.fn();

  renderWithI18n(
    <OrientationListItem orientation={orientation} onPick={onPick} />,
  );

  return { onPick };
};

const getMark = () => screen.getByTestId("orientation-avatar");

describe("<OrientationListItem />", () => {
  describe("given an orientation", () => {
    it("is a control named by the orientation", () => {
      renderItem();

      expect(
        screen.getByRole("button", { name: "Progresywizm" }),
      ).toBeEnabled();
    });

    it("draws its mark before the name: the small disc in its colour, with its image", () => {
      renderItem();

      expect(screen.getByRole("button").firstElementChild).toBe(getMark());
      expect(getMark()).toHaveClass("size-6");
      expect(getMark()).toHaveStyle({ "--avatar-color": "#9b59b6" });
      expect(getMark().querySelector("img")).toHaveAttribute(
        "src",
        ORIENTATION.imageUrl,
      );
    });

    it("writes the name in full, on as many lines as it takes", () => {
      renderItem({
        ...ORIENTATION,
        name: "Orientacja o wyjątkowo długiej nazwie",
      });

      const name = screen.getByText("Orientacja o wyjątkowo długiej nazwie");

      expect(name).toHaveClass("wrap-break-word");
      expect(name).not.toHaveClass("truncate");
    });

    it("writes a name with line breaks on one run of text", () => {
      renderItem({ ...ORIENTATION, name: "Wolny\n  rynek" });

      expect(
        screen.getByRole("button", { name: "Wolny rynek" }),
      ).toBeInTheDocument();
    });
  });

  describe("when it is pressed", () => {
    it("picks the orientation", () => {
      const { onPick } = renderItem();

      fireEvent.click(screen.getByRole("button", { name: "Progresywizm" }));

      expect(onPick).toHaveBeenCalledExactlyOnceWith("progressivism");
    });
  });

  describe("given the agreement and the coverage", () => {
    const PARTIAL = { answered: 5, total: 10, share: 0.5 };
    const FULL = { answered: 10, total: 10, share: 1 };
    const getRow = () => screen.getByRole("button", { name: "Progresywizm" });

    it("describes the row by both the coverage and the agreement when it answers too little", () => {
      renderWithI18n(
        <OrientationListItem
          orientation={ORIENTATION}
          score={60}
          coverage={PARTIAL}
          onPick={vi.fn()}
        />,
      );

      expect(getRow()).toHaveAccessibleDescription(
        "Odpowiedzi na 5 z 10 pytań 60%",
      );
    });

    it("describes the row by the agreement alone when it answers enough", () => {
      renderWithI18n(
        <OrientationListItem
          orientation={ORIENTATION}
          score={60}
          coverage={FULL}
          onPick={vi.fn()}
        />,
      );

      expect(getRow()).toHaveAccessibleDescription("60%");
    });

    it("describes the row by the coverage alone when there is no agreement", () => {
      renderWithI18n(
        <OrientationListItem
          orientation={ORIENTATION}
          coverage={PARTIAL}
          onPick={vi.fn()}
        />,
      );

      expect(getRow()).toHaveAccessibleDescription(
        "Odpowiedzi na 5 z 10 pytań",
      );
    });

    it("counts the only question of a quiz in the singular", () => {
      renderWithI18n(
        <OrientationListItem
          orientation={ORIENTATION}
          coverage={{ answered: 0, total: 1, share: 0 }}
          onPick={vi.fn()}
        />,
      );

      expect(getRow()).toHaveAccessibleDescription(
        "Odpowiedzi na 0 z 1 pytania",
      );
    });

    it("has no description when neither is known", () => {
      renderItem();

      expect(getRow()).not.toHaveAttribute("aria-describedby");
    });
  });

  describe("given an orientation with no colour and no image", () => {
    it("draws the mark alone, in the grey of a bar", () => {
      renderItem({ ...ORIENTATION, color: undefined, imageUrl: undefined });

      expect(getMark()).toHaveClass("bg-gi-dark-gray");
      expect(getMark().querySelector("img")).not.toBeInTheDocument();
    });
  });

  describe("given avatar keys", () => {
    it("draws the avatar in its mark", () => {
      renderItem({
        ...ORIENTATION,
        avatar: { kind: "drawing", config: AVATAR_IDENTITIES[0].config },
      });

      expect(within(getMark()).getByTestId("avatar-renderer")).toBeTruthy();
    });
  });
});
