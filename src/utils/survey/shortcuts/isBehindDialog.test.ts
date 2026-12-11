import { afterEach, describe, expect, it } from "vitest";

import { isBehindDialog } from "./isBehindDialog";

const add = (html: string): HTMLElement => {
  const container = document.createElement("div");

  container.innerHTML = html;
  document.body.append(container);

  return container;
};

describe("isBehindDialog()", () => {
  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("is false with no dialog open", () => {
    const list = add("<ul></ul>");

    expect(isBehindDialog(list)).toBe(false);
  });

  it.each([["dialog"], ["alertdialog"]])(
    "is true with a %s open elsewhere",
    (role) => {
      const list = add("<ul></ul>");

      add(`<div role="${role}"></div>`);

      expect(isBehindDialog(list)).toBe(true);
    },
  );

  it("is false for a list inside the open dialog", () => {
    const dialog = add('<div role="dialog"><ul></ul></div>');

    expect(isBehindDialog(dialog.querySelector("ul") as Element)).toBe(false);
  });
});
