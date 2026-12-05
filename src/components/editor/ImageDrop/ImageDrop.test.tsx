import { fireEvent, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ImageDrop } from "./ImageDrop";

const RULES = { types: ["image/png"], maxBytes: 10, width: 1200, height: 630 };

const setup = (size = { width: 1200, height: 630 }) => {
  const onFile = vi.fn();

  renderWithI18n(
    <ImageDrop
      label="Baner"
      requirements="PNG · 1200 × 630 px"
      rules={RULES}
      onFile={onFile}
      readSize={async () => size}
    />,
  );

  return onFile;
};

const choose = (file: File) =>
  fireEvent.change(screen.getByLabelText("Baner"), {
    target: { files: [file] },
  });

describe("<ImageDrop />", () => {
  describe("given two fields on a page", () => {
    it("names each file input by its own label, described by its requirements", () => {
      setup();

      const input = screen.getByLabelText("Baner");

      expect(input.getAttribute("type")).toBe("file");
      expect(
        document.getElementById(input.getAttribute("aria-describedby") ?? "")
          ?.textContent,
      ).toBe("PNG · 1200 × 630 px");
    });
  });

  describe("given no image", () => {
    it("shows the field with its requirements inside", () => {
      setup();

      expect(screen.getByText("PNG · 1200 × 630 px")).toBeTruthy();
    });
  });

  describe("when a file that keeps the rules is chosen", () => {
    it("hands it on with its size", async () => {
      const onFile = setup();
      const file = new File(["png"], "a.png", { type: "image/png" });

      choose(file);

      await waitFor(() =>
        expect(onFile).toHaveBeenCalledWith(file, { width: 1200, height: 630 }),
      );
    });
  });

  describe("when a file breaks a rule", () => {
    it("says why and takes nothing", async () => {
      const onFile = setup({ width: 10, height: 10 });

      choose(new File(["png"], "a.png", { type: "image/png" }));

      expect(await screen.findByRole("alert")).toBeTruthy();
      expect(screen.getByTestId("image-drop").className).toContain(
        "border-gi-red",
      );
      expect(onFile).not.toHaveBeenCalled();
    });
  });

  describe("when a file is dragged over and dropped", () => {
    it("marks the field, then takes the file", async () => {
      const onFile = setup();
      const field = screen.getByTestId("image-drop");
      const file = new File(["png"], "a.png", { type: "image/png" });

      fireEvent.dragOver(field);
      expect(field.getAttribute("data-over")).toBe("true");

      fireEvent.drop(field, { dataTransfer: { files: [file] } });

      await waitFor(() => expect(onFile).toHaveBeenCalled());
      expect(field.getAttribute("data-over")).toBeNull();
    });

    it("does nothing when nothing is dropped", () => {
      const onFile = setup();

      fireEvent.drop(screen.getByTestId("image-drop"), {
        dataTransfer: { files: [] },
      });

      expect(onFile).not.toHaveBeenCalled();
      expect(screen.queryByRole("alert")).toBeNull();
    });

    it("keeps marking it while the file moves over its own texts", () => {
      setup();
      const field = screen.getByTestId("image-drop");

      fireEvent.dragOver(field);
      // jsdom builds drag events without a related target: a mouse event of
      // the same type carries it.
      field.dispatchEvent(
        new MouseEvent("dragleave", {
          bubbles: true,
          relatedTarget: screen.getByText("Wybierz plik"),
        }),
      );

      expect(field.getAttribute("data-over")).toBe("true");
    });

    it("stops marking it when the file leaves", () => {
      setup();
      const field = screen.getByTestId("image-drop");

      fireEvent.dragOver(field);
      fireEvent.dragLeave(field);

      expect(field.getAttribute("data-over")).toBeNull();
    });
  });

  describe("given a chosen image", () => {
    it("shows it with a way to remove it", () => {
      const onRemove = vi.fn();

      renderWithI18n(
        <ImageDrop
          label="Baner"
          requirements=""
          rules={RULES}
          onFile={vi.fn()}
          previewUrl="data:,"
          onRemove={onRemove}
        />,
      );
      fireEvent.click(screen.getByRole("button", { name: "Usuń obraz" }));

      expect(onRemove).toHaveBeenCalledTimes(1);
      expect(screen.getByRole("img", { name: "Baner" })).toBeTruthy();
    });
  });
});
