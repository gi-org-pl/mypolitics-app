import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { AdminQuizType } from "./AdminQuizType";
import type { AdminQuizTypeProps } from "./AdminQuizType.types";

const setup = (props: Partial<AdminQuizTypeProps> = {}) => {
  const handlers = { onChange: vi.fn(), onSendAgain: vi.fn() };

  renderWithI18n(
    <AdminQuizType
      type="COMMUNITY"
      isLocked={false}
      isSaving={false}
      {...handlers}
      {...props}
    />,
  );

  return {
    ...handlers,
    official: screen.getByRole("radio", { name: "Oficjalny" }),
    community: screen.getByRole("radio", { name: "Społecznościowy" }),
  };
};

describe("<AdminQuizType />", () => {
  describe("given a quiz of the community", () => {
    it("has it chosen, and hands on that it is to be official", () => {
      const { official, community, onChange } = setup();

      expect(community).toBeChecked();
      expect(official).not.toBeChecked();

      fireEvent.click(official);

      expect(onChange).toHaveBeenCalledWith("OFFICIAL");
      expect(screen.queryByRole("alert")).toBeNull();
    });
  });

  describe("given a type the app does not know", () => {
    it("has nothing chosen", () => {
      const { official, community } = setup({ type: undefined });

      expect(official).not.toBeChecked();
      expect(community).not.toBeChecked();
    });
  });

  describe("given a save running, or a status that allows no change", () => {
    it.each([{ isSaving: true }, { isLocked: true }])(
      "shows the type and takes no other (%o)",
      (props) => {
        const { official, community } = setup(props);

        expect(community).toBeChecked();
        expect(official).toBeDisabled();
      },
    );
  });

  describe("given a save that failed", () => {
    it("says why", () => {
      setup({ failure: { kind: "failed" } });

      expect(screen.getByRole("alert")).toHaveTextContent(
        "Nie udało się. Spróbuj ponownie.",
      );
      expect(screen.queryByRole("button")).toBeNull();
    });
  });

  describe("given a quiz left a draft", () => {
    it("says so and sends it for review again", () => {
      const { onSendAgain } = setup({
        failure: { kind: "withdrawn", isTypeSaved: true },
      });

      expect(screen.getByRole("alert")).toHaveTextContent(
        "Quiz jest teraz szkicem.",
      );

      fireEvent.click(
        screen.getByRole("button", { name: "Wyślij do sprawdzenia" }),
      );

      expect(onSendAgain).toHaveBeenCalledTimes(1);
    });
  });
});
