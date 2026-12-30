import { describe, expect, it } from "vitest";

import { getValidDemographics } from "./getValidDemographics";

describe("getValidDemographics()", () => {
  describe("given values of the lists", () => {
    it("keeps all four fields", () => {
      const values = {
        age: "105",
        gender: "prefer_not_to_share",
        residenceAreaSize: "city_below_200k",
        education: "basic_vocational",
      };

      expect(getValidDemographics(values)).toEqual(values);
    });

    it("keeps the fields that are picked and leaves the others out", () => {
      const validValues = getValidDemographics({ age: "101", gender: "other" });

      expect(validValues).toEqual({ age: "101", gender: "other" });
      expect(Object.keys(validValues)).toEqual(["age", "gender"]);
    });

    it("keeps the first and the last age range of the list", () => {
      expect(getValidDemographics({ age: "101" })).toEqual({ age: "101" });
      expect(getValidDemographics({ age: "107" })).toEqual({ age: "107" });
    });
  });

  describe("given an exact age stored before the ranges", () => {
    it("turns it into the code of its range", () => {
      expect(getValidDemographics({ age: "13" })).toEqual({ age: "101" });
      expect(getValidDemographics({ age: "42", gender: "male" })).toEqual({
        age: "105",
        gender: "male",
      });
      expect(getValidDemographics({ age: "99" })).toEqual({ age: "107" });
    });
  });

  describe("given values that are not in their list", () => {
    it("leaves the field empty", () => {
      expect(
        getValidDemographics({
          age: "12",
          gender: "Kobieta",
          residenceAreaSize: "city",
          education: "",
        }),
      ).toEqual({});
    });

    it("keeps the other fields", () => {
      expect(
        getValidDemographics({
          age: "100",
          gender: "female",
          residenceAreaSize: "village",
          education: "higher",
        }),
      ).toEqual({
        gender: "female",
        residenceAreaSize: "village",
        education: "higher",
      });
    });

    it("does not take a value of another field's list", () => {
      expect(
        getValidDemographics({ gender: "village", education: "female" }),
      ).toEqual({});
    });

    it("drops an age that is not a code or a plain exact age", () => {
      expect(getValidDemographics({ age: 42 })).toEqual({});
      expect(getValidDemographics({ age: " 42" })).toEqual({});
      expect(getValidDemographics({ age: "042" })).toEqual({});
      expect(getValidDemographics({ age: "18_24" })).toEqual({});
    });

    it("drops anything that is not text", () => {
      expect(
        getValidDemographics({
          age: null,
          gender: undefined,
          residenceAreaSize: ["village"],
          education: { value: "higher" },
        }),
      ).toEqual({});
    });
  });

  describe("given fields the card does not have", () => {
    it("leaves them out", () => {
      expect(
        getValidDemographics({ region: "mazowieckie", age: "104" }),
      ).toEqual({ age: "104" });
    });
  });

  describe("given nothing", () => {
    it("returns no values", () => {
      expect(getValidDemographics({})).toEqual({});
    });
  });
});
