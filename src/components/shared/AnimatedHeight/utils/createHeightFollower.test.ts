import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { createHeightFollower } from "./createHeightFollower";

interface MovementStub {
  playState: string;
  effect: { getKeyframes: () => Record<string, unknown>[] };
  finished: Promise<void>;
  end: () => Promise<void>; // it reached its end
  callOff: () => Promise<void>; // it was cancelled on the way
}

const createMovement = (property = "height"): MovementStub => {
  let settle = { resolve: () => {}, reject: () => {} };
  const finished = new Promise<void>((resolve, reject) => {
    settle = { resolve, reject: () => reject(new Error("aborted")) };
  });
  const movement: MovementStub = {
    playState: "running",
    effect: { getKeyframes: () => [{ [property]: "0px" }] },
    finished,
    end: async () => {
      movement.playState = "finished";
      settle.resolve();
      await finished;
    },
    callOff: async () => {
      movement.playState = "idle";
      settle.reject();
      await finished.catch(() => undefined);
    },
  };

  return movement;
};

const createContent = (...movements: MovementStub[]) => {
  const content = document.createElement("div");

  content.getAnimations = (() => movements) as never;

  return content;
};

describe("createHeightFollower()", () => {
  let frames: FrameRequestCallback[];

  const drawFrame = () => {
    for (const callback of frames.splice(0)) callback(0);
  };

  beforeEach(() => {
    frames = [];
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) =>
      frames.push(callback),
    );
  });

  afterEach(() => vi.unstubAllGlobals());

  describe("given nothing that moves a height", () => {
    it("says no", () => {
      expect(createHeightFollower(createContent())()).toBe(false);
      expect(
        createHeightFollower(createContent(createMovement("opacity")))(),
      ).toBe(false);
    });
  });

  describe("given a movement of a height", () => {
    it("says yes while it goes on", () => {
      const isFollowing = createHeightFollower(createContent(createMovement()));

      expect(isFollowing()).toBe(true);
      expect(isFollowing()).toBe(true);
    });

    it("says yes in the frame it ends in, and no from the next one on", async () => {
      const movement = createMovement();
      const isFollowing = createHeightFollower(createContent(movement));

      isFollowing();
      isFollowing();
      await movement.end();
      drawFrame();

      expect(isFollowing()).toBe(true);

      drawFrame();

      expect(isFollowing()).toBe(false);
    });

    it("says no as soon as it is called off", async () => {
      const movement = createMovement();
      const isFollowing = createHeightFollower(createContent(movement));

      isFollowing();
      await movement.callOff();

      expect(isFollowing()).toBe(false);
    });
  });

  describe("given two movements that end one after the other", () => {
    it("says yes until the last step of the later one", async () => {
      const [first, second] = [createMovement(), createMovement()];
      const isFollowing = createHeightFollower(createContent(first, second));

      isFollowing();
      await first.end();
      drawFrame();
      await second.end();
      drawFrame();

      expect(isFollowing()).toBe(true);

      drawFrame();

      expect(isFollowing()).toBe(false);
    });
  });
});
