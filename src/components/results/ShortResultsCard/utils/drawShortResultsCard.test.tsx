import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { renderNodeToPng } from "@/utils/node-image/renderNodeToPng";
import {
  knowledgeShortResults,
  shortResultsBackground,
} from "@/utils/short-results/shortResults.fixtures";

import { drawShortResultsCard } from "./drawShortResultsCard";
import { waitForCard } from "./waitForCard";

vi.mock("@/utils/node-image/renderNodeToPng");
vi.mock("./waitForCard");

const draw = (results = knowledgeShortResults) =>
  drawShortResultsCard({
    results,
    quizName: "Test",
    background: shortResultsBackground,
  }).catch((error: Error) => error);

describe("drawShortResultsCard", () => {
  // The card is rendered by the function itself, in a root of its own, so
  // nothing here holds the render back until a test asks for it.
  beforeEach(() => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", false);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    vi.resetAllMocks();
  });

  it("draws the card once it is ready, out of reach, and takes it away", async () => {
    const blob = new Blob();

    vi.mocked(renderNodeToPng).mockImplementation(async (card) => {
      expect(waitForCard).toHaveBeenCalledWith(card);
      expect(card).toBeInTheDocument();
      expect(card).toHaveTextContent("Znawca Polski");
      expect(card.closest("[inert][aria-hidden=true]")).not.toBeNull();

      return blob;
    });

    expect(await draw()).toBe(blob);
    expect(document.body).toBeEmptyDOMElement();
  });

  it("takes the card away when it could not be drawn", async () => {
    vi.mocked(renderNodeToPng).mockRejectedValue(new Error("No canvas"));

    expect(await draw()).toEqual(new Error("No canvas"));
    expect(document.body).toBeEmptyDOMElement();
  });

  it("fails when the card itself breaks", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);

    expect(
      await draw({ ...knowledgeShortResults, axes: [null as never] }),
    ).toBeInstanceOf(Error);
    expect(renderNodeToPng).not.toHaveBeenCalled();
    expect(document.body).toBeEmptyDOMElement();
  });
});
