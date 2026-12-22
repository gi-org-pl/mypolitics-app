import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { renderWithI18n } from "@/utils/vitest/renderWithI18n";

import { SurveyResultActions } from "./SurveyResultActions";

const RESULTS = "Zobacz pełne wyniki";
const DOWNLOAD = "Pobierz";

describe("<SurveyResultActions />", () => {
  describe("given nothing to do yet", () => {
    it("draws the way to the full result, then the download, both off", () => {
      renderWithI18n(<SurveyResultActions />);

      const actions = screen.getAllByRole("button");

      expect(actions.map((action) => action.textContent)).toEqual([
        RESULTS,
        DOWNLOAD,
      ]);
      for (const action of actions) expect(action).toBeDisabled();
    });

    it("draws the download with its icon, hidden from assistive technology", () => {
      renderWithI18n(<SurveyResultActions />);

      const [results, download] = screen.getAllByRole("button");

      expect(download.querySelector("[aria-hidden='true']")).toHaveStyle({
        maskImage: expect.stringContaining("download"),
      });
      expect(
        results.querySelector("[aria-hidden='true']"),
      ).not.toBeInTheDocument();
    });

    it("takes no focus", () => {
      renderWithI18n(<SurveyResultActions />);

      const download = screen.getByRole("button", { name: DOWNLOAD });

      download.focus();

      expect(download).not.toHaveFocus();
    });
  });

  describe("given both actions", () => {
    it("calls each when it is pressed", () => {
      const onSeeResults = vi.fn();
      const onDownload = vi.fn();

      renderWithI18n(
        <SurveyResultActions
          onSeeResults={onSeeResults}
          onDownload={onDownload}
        />,
      );
      fireEvent.click(screen.getByRole("button", { name: RESULTS }));

      expect(onSeeResults).toHaveBeenCalledTimes(1);
      expect(onDownload).not.toHaveBeenCalled();

      fireEvent.click(screen.getByRole("button", { name: DOWNLOAD }));

      expect(onDownload).toHaveBeenCalledTimes(1);
    });
  });

  describe("given a picture being made", () => {
    it("takes no second press on the download and keeps the way to the result", () => {
      const onDownload = vi.fn();

      renderWithI18n(
        <SurveyResultActions
          onSeeResults={vi.fn()}
          onDownload={onDownload}
          isDownloading
        />,
      );

      const [results, download] = screen.getAllByRole("button");

      fireEvent.click(download);

      expect(onDownload).not.toHaveBeenCalled();
      expect(results).toBeEnabled();
    });
  });
});
