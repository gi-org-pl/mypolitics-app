import { readFileSync } from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

import { isMotionReduced } from "@/utils/motion/isMotionReduced";
import { stubReducedMotion } from "@/utils/vitest/stubReducedMotion";

import {
  AMBIENT_PACE_CLASS_NAME,
  FADE_IN_CLASS_NAME,
  FILL_CLASS_NAME,
  FILL_UNCOVER,
  MOTION_AMBIENT_DURATION_MS,
  MOTION_ATTRIBUTE,
  MOTION_DURATION_MS,
  MOTION_EASING,
  MOTION_ENTER_EASING,
  MOTION_EXIT_DURATION_MS,
  MOTION_EXIT_EASING,
  MOTION_LONG_DURATION_MS,
  MOTION_MS_PER_PX,
  MOTION_PAUSE_STORAGE_KEY,
  MOTION_SCRIPT,
  MOVE_CLASS_NAME,
  POP_IN_CLASS_NAME,
  SLIDE_UP_CLASS_NAME,
  TINT_CLASS_NAME,
  TURN_CLASS_NAME,
  VALUE_DURATION_PROPERTY,
} from "./motion";

const MOVING = {
  POP_IN_CLASS_NAME,
  SLIDE_UP_CLASS_NAME,
  TINT_CLASS_NAME,
  TURN_CLASS_NAME,
};

const MOVING_TO_A_VALUE = { FILL_CLASS_NAME, MOVE_CLASS_NAME };

describe("motion", () => {
  describe.each(Object.entries(MOVING))("%s", (_, className) => {
    const classes = className.split(" ");

    it("moves over 300 ms, eased in and out", () => {
      expect(classes).toEqual(
        expect.arrayContaining(["duration-300", "ease-in-out"]),
      );
    });

    it("does not move at all under reduced motion", () => {
      expect(classes).toContain("motion-reduce:transition-none");
    });
  });

  describe.each(Object.entries(MOVING_TO_A_VALUE))("%s", (_, className) => {
    const classes = className.split(" ");

    it("moves at the pace of the place it is in, 300 ms where none is set, eased in and out", () => {
      expect(classes).toEqual(
        expect.arrayContaining([
          `duration-[var(${VALUE_DURATION_PROPERTY},${MOTION_DURATION_MS}ms)]`,
          "ease-in-out",
        ]),
      );
    });

    it("does not move at all under reduced motion", () => {
      expect(classes).toContain("motion-reduce:transition-none");
    });
  });

  describe("given a place whose values change by themselves", () => {
    it("sets the pace of its values to MOTION_AMBIENT_DURATION_MS", () => {
      expect(AMBIENT_PACE_CLASS_NAME).toBe(
        `[${VALUE_DURATION_PROPERTY}:${MOTION_AMBIENT_DURATION_MS}ms]`,
      );
    });

    it("moves them more slowly than a change a person makes", () => {
      expect(MOTION_AMBIENT_DURATION_MS).toBeGreaterThan(MOTION_DURATION_MS);
    });
  });

  describe("given a control that changes state", () => {
    it("moves its colours and opacity, nothing that takes room", () => {
      expect(TINT_CLASS_NAME.split(" ")[0]).toBe(
        "transition-[color,background-color,border-color,outline-color,opacity]",
      );
    });
  });

  describe("given something that appears over other content", () => {
    it("fades it in from 95% of its size", () => {
      expect(POP_IN_CLASS_NAME.split(" ")).toEqual(
        expect.arrayContaining([
          "transition-[opacity,scale]",
          "starting:scale-95",
          "starting:opacity-0",
        ]),
      );
    });
  });

  describe("given a bottom sheet", () => {
    it("brings it up from below its own height", () => {
      expect(SLIDE_UP_CLASS_NAME.split(" ")).toEqual(
        expect.arrayContaining([
          "transition-[translate]",
          "starting:translate-y-full",
        ]),
      );
    });
  });

  describe("given content that takes the place of other content", () => {
    it("fades it in from transparent over 300 ms, eased out, and not at all under reduced motion", () => {
      expect(FADE_IN_CLASS_NAME.split(" ")).toEqual(
        expect.arrayContaining([
          "transition-opacity",
          "starting:opacity-0",
          "duration-300",
          "ease-out",
          "motion-reduce:transition-none",
        ]),
      );
    });

    it("brings the new content in eased out and takes the old one away eased in, so the place never blinks empty", () => {
      expect(MOTION_ENTER_EASING).toBe("ease-out");
      expect(MOTION_EXIT_EASING).toBe("ease-in");
    });
  });

  describe("given a change of height", () => {
    it("takes longer the further it goes, up to twice the time of a click", () => {
      expect(MOTION_MS_PER_PX).toBeGreaterThan(0);
      expect(MOTION_LONG_DURATION_MS).toBe(MOTION_DURATION_MS * 2);
    });
  });

  describe("given a mark or the fill of a bar", () => {
    it("moves only from one value to the next, and has no starting style that would replay it whenever it is drawn", () => {
      expect(MOVE_CLASS_NAME).toContain("transition-[left,right,top,width]");
      expect(FILL_CLASS_NAME).toContain("transition-[width]");
      expect(`${MOVE_CLASS_NAME} ${FILL_CLASS_NAME}`).not.toMatch(
        /starting:|opacity|clip-path/,
      );
    });
  });

  describe("given a fill that appears in an axis already on screen", () => {
    it("is uncovered from its own end over 300 ms", () => {
      expect(FILL_UNCOVER).toEqual({
        durationMs: 300,
        easing: "ease-in-out",
        from: { start: "inset(0 100% 0 0)", end: "inset(0 0 0 100%)" },
        to: "inset(0)",
      });
    });
  });

  describe("given code that animates by itself", () => {
    it("moves and brings content in over the 300 ms of the class names, eased in and out", () => {
      expect(MOTION_DURATION_MS).toBe(300);
      expect(MOTION_EASING).toBe("ease-in-out");
      expect(FADE_IN_CLASS_NAME).toContain(`duration-${MOTION_DURATION_MS}`);
    });

    it("takes content away in half that time", () => {
      expect(MOTION_EXIT_DURATION_MS).toBe(MOTION_DURATION_MS / 2);
    });
  });
});

// The view transitions are styled in the stylesheet, which cannot import the
// motion tokens; the custom properties it times them with are read here.
const stylesheet = readFileSync(
  path.join(process.cwd(), "src/index.css"),
  "utf8",
);

const readProperty = (name: string) =>
  stylesheet.match(new RegExp(`${name}:\s*([^;]+);`))?.[1].trim();

describe("the stylesheet's view transitions", () => {
  describe("given the motion tokens", () => {
    it("bring the new view in over MOTION_DURATION_MS", () => {
      expect(readProperty("--page-transition-duration")).toBe(
        `${MOTION_DURATION_MS}ms`,
      );
    });

    it("take the old view away over MOTION_EXIT_DURATION_MS", () => {
      expect(readProperty("--page-transition-exit-duration")).toBe(
        `${MOTION_EXIT_DURATION_MS}ms`,
      );
    });

    it("ease both with MOTION_EASING", () => {
      expect(readProperty("--page-transition-easing")).toBe(MOTION_EASING);
    });
  });
});

const runScript = () => {
  new Function(MOTION_SCRIPT)();

  return document.documentElement.getAttribute(MOTION_ATTRIBUTE);
};

describe("MOTION_SCRIPT", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    document.documentElement.removeAttribute(MOTION_ATTRIBUTE);
  });

  describe.each([true, false])(
    "given a browser that answers %s to reduced motion",
    (matches) => {
      it.each([undefined, "true", "false"])(
        "marks the document as the app will, with %s stored",
        (stored) => {
          stubReducedMotion(matches);
          if (stored) {
            window.localStorage.setItem(MOTION_PAUSE_STORAGE_KEY, stored);
          }

          expect(runScript()).toBe(isMotionReduced() ? "off" : "on");
        },
      );
    },
  );

  describe("given a browser that refuses the storage", () => {
    it("goes by the setting of the browser", () => {
      stubReducedMotion(false);
      vi.stubGlobal("localStorage", {
        getItem: () => {
          throw new Error("SecurityError");
        },
      });

      expect(runScript()).toBe("on");
    });
  });

  describe("given a browser that cannot be asked", () => {
    it("lets nothing move", () => {
      vi.stubGlobal("matchMedia", undefined);

      expect(runScript()).toBe("off");
    });
  });
});
