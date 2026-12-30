import { vi } from "vitest";

// Answers the media queries of a computer, with a mouse or a trackpad
// (`fine`), or of a phone (`coarse`). Every other query does not match.
export const stubPointer = (pointer: "fine" | "coarse") => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn((media: string) => ({
      media,
      matches: media.includes(`(pointer: ${pointer})`),
      addEventListener: () => {},
      removeEventListener: () => {},
    })),
  );
};
