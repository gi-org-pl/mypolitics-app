import { fireEvent, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { EDU_SCENARIOS } from "@/constants/edu";
import { PATHS } from "@/constants/paths";
import type { EduDownload } from "@/types/edu";
import { sendFileDownloaded } from "@/utils/analytics/sendFileDownloaded";
import { createMessage } from "@/utils/vitest/createMessage";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { EduGuideTeaser } from "./EduGuideTeaser";

vi.mock("@/utils/analytics/sendFileDownloaded", () => ({
  sendFileDownloaded: vi.fn(),
}));

const GUIDE_URL = "https://assets.mypolitics.pl/assets/library/edu/guide.pdf";

const renderTeaser = (guideFile?: EduDownload) =>
  renderWithI18n(
    <MemoryRouter>
      <EduGuideTeaser
        scenarios={EDU_SCENARIOS.slice(0, 3)}
        guidePath={PATHS.eduGuide}
        guideFile={guideFile}
      />
    </MemoryRouter>,
  );

describe("<EduGuideTeaser />", () => {
  describe("given three scenarios", () => {
    it("is a section named by its heading, listing them", () => {
      renderTeaser();

      const section = screen.getByRole("region", {
        name: "Dla nauczycieli i liderów",
      });

      expect(within(section).getAllByRole("listitem")).toHaveLength(3);
    });

    it("leads to the guide's page", () => {
      renderTeaser();

      expect(
        screen.getByRole("link", { name: "Zobacz wszystkie materiały" }),
      ).toHaveAttribute("href", PATHS.eduGuide);
    });
  });

  describe("given the guide's file", () => {
    it("offers its download", () => {
      renderTeaser({
        id: "guide",
        name: createMessage("Poradnik"),
        format: "PDF",
        sizeBytes: 22_453_008,
        url: GUIDE_URL,
      });

      const link = screen.getByRole("link", { name: /Pobierz poradnik/ });

      expect(link).toHaveAttribute("href", GUIDE_URL);
      expect(link).toHaveAttribute("download");
      expect(link).toHaveTextContent(/PDF, 21[,.]4 MB/);

      fireEvent.click(link);

      expect(sendFileDownloaded).toHaveBeenCalledExactlyOnceWith("guide");
    });
  });

  describe("given no file of the guide yet", () => {
    it("offers no download", () => {
      renderTeaser();

      expect(
        screen.queryByRole("link", { name: "Pobierz poradnik" }),
      ).not.toBeInTheDocument();
    });
  });
});
