import { afterEach, describe, expect, it, vi } from "vitest";

import { sendFileDownloaded } from "./sendFileDownloaded";
import { sendPosthogEvent } from "./sendPosthogEvent";

vi.mock("./sendPosthogEvent", () => ({ sendPosthogEvent: vi.fn() }));

describe("sendFileDownloaded()", () => {
  afterEach(() => window.history.replaceState(null, "", "/"));

  it("tells which file from which page, without the identifier of a result", () => {
    window.history.replaceState(null, "", "/results/6f1c2f0e?compare=a.b");

    sendFileDownloaded("result-picture");

    expect(sendPosthogEvent).toHaveBeenCalledExactlyOnceWith(
      "file_downloaded",
      {
        file: "result-picture",
        page_location: `${window.location.origin}/results/:resultId`,
      },
    );
  });
});
