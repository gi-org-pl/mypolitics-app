import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { OrientationNameField } from "./OrientationNameField";

const renderField = (
  props: Partial<Parameters<typeof OrientationNameField>[0]> = {},
) => {
  const onChange = vi.fn();

  renderWithI18n(
    <OrientationNameField
      id="name"
      value="Rowerzysta"
      onChange={onChange}
      {...props}
    />,
  );

  return { onChange };
};

describe("<OrientationNameField />", () => {
  describe("when typed in", () => {
    it("changes the name", () => {
      const { onChange } = renderField();

      fireEvent.change(screen.getByRole("textbox"), {
        target: { value: "Piechur" },
      });

      expect(onChange).toHaveBeenCalledWith("Piechur");
      expect(screen.queryByText(/./, { selector: "p" })).toBeNull();
    });
  });

  describe("given a form sent without a name", () => {
    it("says that the name is needed", () => {
      renderField({ value: "", isMissing: true });

      expect(screen.getByRole("textbox")).toHaveAttribute(
        "aria-invalid",
        "true",
      );
      expect(screen.getByText("Podaj nazwę orientacji.")).toBeInTheDocument();
    });
  });

  describe("given a name another orientation has", () => {
    it("says so", () => {
      renderField({ isTaken: true });

      expect(screen.getByRole("textbox")).toHaveAccessibleDescription(
        "Taka nazwa już jest.",
      );
    });
  });

  describe("given a rename of an orientation with gendered forms", () => {
    it("says that the new name replaces both, over the taken name", () => {
      renderField({ isTaken: true, isReplacingForms: true });

      expect(
        screen.getByText(
          "Ta orientacja ma formę męską i żeńską - nowa nazwa zastąpi obie.",
        ),
      ).toBeInTheDocument();
      expect(screen.queryByText("Taka nazwa już jest.")).toBeNull();
    });
  });
});
