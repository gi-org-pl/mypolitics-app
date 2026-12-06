import { OWN_IMAGE_ORIGIN } from "@/constants/image";

import { toOwnImageUrl } from "./toOwnImageUrl";

const KEY = "frontend/public/icons/v2/identities/spoleczny-patriota-m.png";
const OWN = `${OWN_IMAGE_ORIGIN}/${KEY}`;

describe("toOwnImageUrl()", () => {
  describe("given an image of a store quizzes keep their images in", () => {
    it.each([
      `https://orlow.fra1.cdn.digitaloceanspaces.com/${KEY}`,
      `https://orlow.fra1.digitaloceanspaces.com/${KEY}`,
      `https://fra1.digitaloceanspaces.com/orlow/${KEY}`,
      `https://fra1.digitaloceanspaces.com/mypolitics-cdn/${KEY}`,
      `https://mypolitics-cdn.s3-eu-central-1.amazonaws.com/${KEY}`,
      `https://files.mypolitics.pl/${KEY}`,
    ])("reads %s from the app's own image host, at the same key", (address) => {
      expect(toOwnImageUrl(address)).toBe(OWN);
    });

    it("keeps an encoded key as it is written", () => {
      expect(
        toOwnImageUrl(
          "https://files.mypolitics.pl/mypolitics-3/public/icons/1617634699622-radi%25C3%25B3wkowizm.png",
        ),
      ).toBe(
        `${OWN_IMAGE_ORIGIN}/mypolitics-3/public/icons/1617634699622-radi%25C3%25B3wkowizm.png`,
      );
    });

    it("leaves out the query and the fragment", () => {
      expect(
        toOwnImageUrl(
          "https://orlow.fra1.digitaloceanspaces.com/mypolitics2/public-pis_5afbad62f5.png?2924721#top",
        ),
      ).toBe(`${OWN_IMAGE_ORIGIN}/mypolitics2/public-pis_5afbad62f5.png`);
    });

    it("reads an http address and one with space around it too", () => {
      expect(
        toOwnImageUrl(
          `  http://orlow.fra1.cdn.digitaloceanspaces.com/${KEY}\n`,
        ),
      ).toBe(OWN);
    });

    it("accepts an upper-case host", () => {
      expect(
        toOwnImageUrl(`https://ORLOW.fra1.cdn.digitaloceanspaces.com/${KEY}`),
      ).toBe(OWN);
    });
  });

  describe("given an address that is not an image of a store", () => {
    it.each([
      ["another site", "https://example.com/zieloni.png"],
      [
        "another space of the same region",
        `https://fra1.digitaloceanspaces.com/other/${KEY}`,
      ],
      ["the root of a store", "https://orlow.fra1.cdn.digitaloceanspaces.com/"],
      [
        "the root of a space of the region",
        "https://fra1.digitaloceanspaces.com/orlow/",
      ],
      ["a file of the app", "/assets/logo.svg"],
      ["an image written into the address", "data:image/svg+xml,%3Csvg%2F%3E"],
      [
        "a store's host in another scheme",
        `ftp://orlow.fra1.digitaloceanspaces.com/${KEY}`,
      ],
      ["text that is no address", "not an address"],
    ])("returns %s as it came", (_, address) => {
      expect(toOwnImageUrl(address)).toBe(address);
    });

    it("returns undefined for no address", () => {
      expect(toOwnImageUrl(undefined)).toBeUndefined();
    });
  });
});
