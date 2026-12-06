import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useInViewOnce } from "@/utils/dom/useInViewOnce";

import { loadHomeFirstQuestionMap } from "./loadHomeFirstQuestionMap";
import { useMapPreload } from "./useMapPreload";

vi.mock("@/utils/dom/useInViewOnce", () => ({ useInViewOnce: vi.fn() }));
vi.mock("./loadHomeFirstQuestionMap", () => ({
  loadHomeFirstQuestionMap: vi.fn(),
}));

const Section = () => <section ref={useMapPreload<HTMLElement>()} />;

describe("useMapPreload()", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  describe("given a section not on screen yet", () => {
    it("downloads nothing", () => {
      vi.mocked(useInViewOnce).mockReturnValue([{ current: null }, false]);

      render(<Section />);

      expect(loadHomeFirstQuestionMap).not.toHaveBeenCalled();
    });
  });

  describe("given a section that has been on screen", () => {
    it("downloads the map once", () => {
      vi.mocked(useInViewOnce).mockReturnValue([{ current: null }, true]);
      vi.mocked(loadHomeFirstQuestionMap).mockResolvedValue({
        default: () => <div />,
      });

      const { rerender } = render(<Section />);

      rerender(<Section />);

      expect(loadHomeFirstQuestionMap).toHaveBeenCalledTimes(1);
    });

    it("lets a download that fails go quietly", async () => {
      vi.mocked(useInViewOnce).mockReturnValue([{ current: null }, true]);
      vi.mocked(loadHomeFirstQuestionMap).mockRejectedValue(
        new Error("offline"),
      );

      expect(() => render(<Section />)).not.toThrow();
      await Promise.resolve();
    });
  });
});
