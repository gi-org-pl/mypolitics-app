// An axis name as a heading: its first letter capitalised.
export const toHeading = (name: string): string =>
  name.charAt(0).toLocaleUpperCase() + name.slice(1);
