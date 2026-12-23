import { act, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useInViewOnce } from "./useInViewOnce";

type Callback = (
  entries: { isIntersecting: boolean; intersectionRatio: number }[],
) => void;

// A stand-in IntersectionObserver whose sightings a test reports.
const mockIntersectionObserver = () => {
  const observers: {
    callback: Callback;
    options?: IntersectionObserverInit;
    isDisconnected: boolean;
  }[] = [];

  vi.stubGlobal(
    "IntersectionObserver",
    class {
      private readonly record;

      constructor(callback: Callback, options?: IntersectionObserverInit) {
        this.record = { callback, options, isDisconnected: false };
        observers.push(this.record);
      }

      observe() {}

      disconnect() {
        this.record.isDisconnected = true;
      }
    },
  );

  return {
    observers,
    report: (
      isIntersecting: boolean,
      intersectionRatio = isIntersecting ? 0.5 : 0,
    ) =>
      act(() =>
        observers.at(-1)?.callback([{ isIntersecting, intersectionRatio }]),
      ),
  };
};

const Probe = () => {
  const [ref, isSeen] = useInViewOnce<HTMLDivElement>();

  return <div ref={ref}>{isSeen ? "seen" : "not seen"}</div>;
};

describe("useInViewOnce()", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("before the element is on screen", () => {
    it("is not seen, and watches for half of it", () => {
      const { observers } = mockIntersectionObserver();
      const { container } = render(<Probe />);

      expect(container).toHaveTextContent("not seen");
      expect(observers[0].options?.threshold).toBe(0.5);
    });
  });

  describe("when half of it comes on screen", () => {
    it("is seen and stops watching", () => {
      const { observers, report } = mockIntersectionObserver();
      const { container } = render(<Probe />);

      report(false);

      expect(container).toHaveTextContent("not seen");

      report(true);

      expect(container).toHaveTextContent("seen");
      expect(observers[0].isDisconnected).toBe(true);
    });
  });

  describe("when less than half of it comes on screen", () => {
    it("is not seen yet, and keeps watching", () => {
      const { observers, report } = mockIntersectionObserver();
      const { container } = render(<Probe />);

      report(true, 0.2);

      expect(container).toHaveTextContent("not seen");
      expect(observers[0].isDisconnected).toBe(false);
    });
  });

  describe("when it leaves the screen after being seen", () => {
    it("stays seen", () => {
      const { report } = mockIntersectionObserver();
      const { container } = render(<Probe />);

      report(true);
      report(false);

      expect(container).toHaveTextContent("seen");
    });
  });

  describe("when the page scrolls to it before the first report arrives", () => {
    it("is seen, as the later of the two reports says", () => {
      const { observers } = mockIntersectionObserver();
      const { container } = render(<Probe />);

      act(() =>
        observers[0].callback([
          { isIntersecting: false, intersectionRatio: 0 },
          { isIntersecting: true, intersectionRatio: 1 },
        ]),
      );

      expect(container).toHaveTextContent(/^seen$/);
    });
  });

  describe("where the browser cannot tell", () => {
    it("counts the element as seen", () => {
      vi.stubGlobal("IntersectionObserver", undefined);

      const { container } = render(<Probe />);

      expect(container).toHaveTextContent("seen");
    });
  });
});
