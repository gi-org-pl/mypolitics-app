import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { ManualLink } from "./ManualLink";

const LINK = "https://mypolitics.pl/results/a?porownaj=a.b";

describe("<ManualLink />", () => {
  describe("given a link the browser refused to copy", () => {
    it("writes it out and says to copy it by hand", () => {
      renderWithI18n(<ManualLink link={LINK} />);

      expect(screen.getByText(LINK)).toBeVisible();
      expect(screen.getByRole("status")).toHaveTextContent(
        "Nie udało się skopiować. Zaznacz link i skopiuj go ręcznie.",
      );
    });
  });
});
