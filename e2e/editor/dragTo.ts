import { expect, type Locator, type Page } from "@playwright/test";

// Drags with the mouse in small steps, as a hand does: the drag starts only
// after the pointer has moved a few pixels.
export const dragTo = async (page: Page, source: Locator, target: Locator) => {
  // Away from the edges of the window, where the page would scroll by itself
  // under what is dragged.
  await target.evaluate((element) =>
    element.scrollIntoView({ block: "center" }),
  );
  const from = await source.boundingBox();
  const to = await target.boundingBox();

  if (!from || !to) throw new Error("Nothing to drag or nowhere to drop");

  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
  await page.mouse.down();
  await page.mouse.move(
    from.x + from.width / 2 + 12,
    from.y + from.height / 2,
    {
      steps: 4,
    },
  );
  await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, {
    steps: 12,
  });
  // It is held over the target until the target shows where it lands.
  await expect(source).toHaveAttribute("aria-pressed", "true");
  await page.mouse.move(to.x + to.width / 2 + 2, to.y + to.height / 2, {
    steps: 2,
  });
  await page.mouse.up();
  await expect(source).not.toHaveAttribute("aria-pressed", "true");
};
