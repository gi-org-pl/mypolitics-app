import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { useStickyRoom } from "./useStickyRoom";

describe("useStickyRoom()", () => {
  it("adds the room to the page while it is there, and takes it back when left", () => {
    const { unmount } = renderHook(() => useStickyRoom("max-md:pb-[73px]"));

    expect(document.body).toHaveClass("max-md:pb-[73px]");

    unmount();

    expect(document.body).not.toHaveClass("max-md:pb-[73px]");
  });
});
