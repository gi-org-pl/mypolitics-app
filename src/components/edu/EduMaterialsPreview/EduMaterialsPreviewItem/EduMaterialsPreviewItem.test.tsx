import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { EduMaterialsPreviewItem } from "./EduMaterialsPreviewItem";

describe("<EduMaterialsPreviewItem />", () => {
  describe("given a page and its caption", () => {
    it("shows the page with the caption under it", () => {
      render(
        <ul>
          <EduMaterialsPreviewItem caption="Karta pracy do każdego scenariusza.">
            <p>Strona</p>
          </EduMaterialsPreviewItem>
        </ul>,
      );

      expect(screen.getByRole("listitem")).toHaveTextContent(
        "StronaKarta pracy do każdego scenariusza.",
      );
    });
  });
});
