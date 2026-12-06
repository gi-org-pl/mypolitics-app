const NUMBER_QUERY = /\?\d+(?:\.\d+)?$/;

// The address of an image without a query that is only a number - a
// timestamp the old site added to fetch the file anew. The same picture with
// and without one is two downloads, so a page that shows it twice fetches it
// once only without it. Any other query is part of the address and stays.
export const toCacheableImageUrl = (address: string): string =>
  address.replace(NUMBER_QUERY, "");
