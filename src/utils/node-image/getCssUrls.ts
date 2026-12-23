const URL_PATTERN = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*?))\s*\)/g;

// The addresses a CSS value names in `url(...)`, in order.
export const getCssUrls = (value: string): string[] =>
  [...value.matchAll(URL_PATTERN)].map(
    ([, double, single, bare]) => double ?? single ?? bare,
  );
