import { toCacheableImageUrl } from "./toCacheableImageUrl";

const ADDRESS =
  "https://orlow.fra1.digitaloceanspaces.com/mypolitics2/public-pis_5afbad62f5.png";

describe("toCacheableImageUrl()", () => {
  describe("given an address whose query is only a number", () => {
    it("drops the query, whole or with a fraction", () => {
      expect(toCacheableImageUrl(`${ADDRESS}?2924721`)).toBe(ADDRESS);
      expect(toCacheableImageUrl(`${ADDRESS}?315042.1999999881`)).toBe(ADDRESS);
    });
  });

  describe("given any other address", () => {
    it("returns it as it is", () => {
      expect(toCacheableImageUrl(ADDRESS)).toBe(ADDRESS);
      expect(toCacheableImageUrl(`${ADDRESS}?v=2`)).toBe(`${ADDRESS}?v=2`);
      expect(toCacheableImageUrl(`${ADDRESS}?12a`)).toBe(`${ADDRESS}?12a`);
    });
  });
});
