// The radios of a group, in the order of the page; none without a group.
export const getGroupRadios = (group: HTMLElement | null): HTMLElement[] =>
  group ? Array.from(group.querySelectorAll<HTMLElement>("[role=radio]")) : [];
