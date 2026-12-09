// The parts of a view that fade as a whole when it comes or goes: the
// largest elements under `root` that neither are a part kept across views
// (matched by `keptSelector`) nor hold one. A kept part moves to its new
// place instead, and an element that holds one is split into its children,
// so that the kept part is never faded together with its surroundings.
export const getFadeTargets = (
  root: Element,
  keptSelector: string,
): HTMLElement[] => {
  const targets: HTMLElement[] = [];
  const visit = (node: Element) => {
    for (const child of Array.from(node.children)) {
      if (!(child instanceof HTMLElement) || child.matches(keptSelector)) {
        continue;
      }

      if (child.querySelector(keptSelector)) visit(child);
      else targets.push(child);
    }
  };

  visit(root);

  return targets;
};
