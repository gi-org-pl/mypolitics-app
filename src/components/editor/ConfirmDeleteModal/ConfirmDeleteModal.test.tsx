import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ConfirmDeleteModal } from "./ConfirmDeleteModal";

const setup = (consequences?: string[]) => {
  const props = { onConfirm: vi.fn(), onCancel: vi.fn() };

  renderWithI18n(
    <ConfirmDeleteModal
      isOpen
      title="Usunąć oś „Transport”?"
      consequences={consequences}
      {...props}
    />,
  );

  return props;
};

describe("<ConfirmDeleteModal />", () => {
  describe("given what is deleted and where it is used", () => {
    it("names it and lists each place", () => {
      setup(["moduł „Osie miasta”", "kompas „Centrum”"]);

      expect(screen.getByText("Usunąć oś „Transport”?")).toBeTruthy();
      expect(
        screen.getAllByRole("listitem").map((item) => item.textContent),
      ).toEqual(["moduł „Osie miasta”", "kompas „Centrum”"]);
    });
  });

  describe("given two places with the same name", () => {
    it("lists both", () => {
      setup(["pytanie „Transport”", "pytanie „Transport”"]);

      expect(screen.getAllByRole("listitem")).toHaveLength(2);
    });
  });

  describe("given nothing else uses it", () => {
    it("lists nothing", () => {
      setup();

      expect(screen.queryByRole("list")).toBeNull();
    });
  });

  describe("when Usuń is pressed", () => {
    it("confirms", () => {
      const { onConfirm, onCancel } = setup();

      fireEvent.click(screen.getByRole("button", { name: "Usuń" }));

      expect(onConfirm).toHaveBeenCalledTimes(1);
      expect(onCancel).not.toHaveBeenCalled();
    });
  });

  describe("when Anuluj is pressed", () => {
    it("cancels", () => {
      const { onConfirm, onCancel } = setup();

      fireEvent.click(screen.getByRole("button", { name: "Anuluj" }));

      expect(onCancel).toHaveBeenCalledTimes(1);
      expect(onConfirm).not.toHaveBeenCalled();
    });
  });
});
