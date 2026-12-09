// The first element under `root` that matches `selector` and is live: not in
// content that is on its way out (marked `inert` while it leaves).
export const queryLive = (
  root: ParentNode | null | undefined,
  selector: string,
): HTMLElement | null =>
  Array.from(root?.querySelectorAll<HTMLElement>(selector) ?? []).find(
    (element) => !element.closest("[inert]"),
  ) ?? null;
