import { afterEach, describe, expect, it, vi } from "vitest";

import { readUrlAsDataUri } from "../readUrlAsDataUri";
import { createStandaloneClone } from "./createStandaloneClone";

vi.mock("../readUrlAsDataUri");

const render = (html: string, selector: string): HTMLElement => {
  document.body.innerHTML = html;

  return document.querySelector(selector) as HTMLElement;
};

describe("createStandaloneClone()", () => {
  afterEach(() => {
    vi.resetAllMocks();
    document.body.replaceChildren();
  });

  it("writes on the copy what the element takes from around it", async () => {
    const node = render(
      '<main style="color: rgb(1, 2, 3)"><p>Tekst</p></main>',
      "p",
    );
    const clone = await createStandaloneClone(node);

    expect(clone).not.toBe(node);
    expect(clone).toHaveTextContent("Tekst");
    expect(clone.style.color).toBe("rgb(1, 2, 3)");
    expect(node).not.toHaveAttribute("style");
  });

  it("puts the images in it, of a tag and of a style", async () => {
    vi.mocked(readUrlAsDataUri).mockResolvedValue("data:,file");
    const clone = await createStandaloneClone(
      render(
        `<div><img src="https://example.com/a.png" alt=""><span style="background-image: url('https://example.com/b.png')"></span></div>`,
        "div",
      ),
    );

    expect(clone.querySelector("img")).toHaveAttribute("src", "data:,file");
    expect(clone.querySelector("span")?.style.backgroundImage).toBe(
      'url("data:,file")',
    );
  });
});
