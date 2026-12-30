import { describe, expect, it } from "vitest";

import type { OrientationType, QuizOrientation } from "@/types/orientation";
import type { ResultModule } from "@/types/results";

import { getModuleResultKinds } from "./getModuleResultKinds";

const orientation = (id: string, type: OrientationType): QuizOrientation =>
  ({ id, name: id, type }) as QuizOrientation;

const module = (
  type: ResultModule["type"],
  orientationIds: string[],
  title?: string,
): ResultModule => ({
  id: `${type}-${orientationIds.join("")}-${title ?? ""}`,
  type,
  position: 0,
  column: "start",
  orientationIds,
  axisIds: [],
  config: {},
  copies: title === undefined ? {} : { title },
});

const PARTIES = [orientation("p1", "party"), orientation("p2", "party")];
const IDEOLOGIES = [
  orientation("i1", "ideology"),
  orientation("i2", "ideology"),
];
const IDENTITIES = [
  orientation("d1", "identity"),
  orientation("d2", "identity"),
];
const ALL = [...PARTIES, ...IDEOLOGIES, ...IDENTITIES];

describe("getModuleResultKinds()", () => {
  describe("given modules with a title that names what they show", () => {
    it.each([
      ["Kandydaci", "candidate"],
      ["Twoi kandydaci", "candidate"],
      ["Partie", "party"],
      ["Komitety wyborcze", "party"],
      ["Ideologie", "ideology"],
      ["Najbliższa ideologia", "ideology"],
      ["Twoja tożsamość", "identity"],
    ])(
      "reads %j as %s whatever the type of its orientations",
      (title, kind) => {
        expect(
          getModuleResultKinds(
            [module("horizontal_bar", ["p1", "p2"], title)],
            PARTIES,
          ),
        ).toEqual([kind]);
      },
    );

    it("reads a title that names two kinds as both, in the fixed order", () => {
      expect(
        getModuleResultKinds(
          [module("horizontal_bar", ["p1"], "Partie i ideologie")],
          PARTIES,
        ),
      ).toEqual(["ideology", "party"]);
    });

    it("tells ideologies from parties by the titles of two rankings of the same type", () => {
      expect(
        getModuleResultKinds(
          [
            module("horizontal_bar", ["p1", "p2"], "Ideologie"),
            module("horizontal_bar", ["p1"], "Partie"),
          ],
          PARTIES,
        ),
      ).toEqual(["ideology", "party"]);
    });

    it("does not read a word inside another word: the title names no party", () => {
      expect(
        getModuleResultKinds(
          [module("horizontal_bar", ["p1"], "Departament")],
          PARTIES,
        ),
      ).toEqual(["identity"]);
    });
  });

  describe("given modules without a title", () => {
    it.each([
      ["identity", IDENTITIES, ["d1"], ["identity"]],
      ["ideology", IDEOLOGIES, ["i1"], ["ideology"]],
      ["party", PARTIES, ["p1"], ["party"]],
      ["person", [orientation("x", "person")], ["x"], ["candidate"]],
    ])("goes by the type of the orientations: %s", (_, known, ids, kinds) => {
      expect(
        getModuleResultKinds([module("horizontal_bar", ids)], known),
      ).toEqual(kinds);
    });
  });

  describe("given a title that says something else", () => {
    it("counts party-typed orientations as an identity: a result about the person, not a party", () => {
      expect(
        getModuleResultKinds(
          [
            module("archetype", ["p1"], "Typy męskości"),
            module("horizontal_bar", ["p1", "p2"], "Orientacja"),
          ],
          PARTIES,
        ),
      ).toEqual(["identity"]);
    });

    it("keeps the other types: an ideology stays an ideology, an identity an identity", () => {
      expect(
        getModuleResultKinds(
          [
            module("horizontal_bar", ["i1"], "Nurty filozoficzne"),
            module("archetype", ["d1"], "Do kogo jest Ci najbliżej?"),
          ],
          [...IDEOLOGIES, ...IDENTITIES],
        ),
      ).toEqual(["identity", "ideology"]);
    });
  });

  describe("given a ranking whose title says something else over orientations that another module names", () => {
    it("adds nothing: it is another view of the same candidates", () => {
      expect(
        getModuleResultKinds(
          [
            module("header", ["p1", "p2"]),
            module("horizontal_bar", ["p1", "p2"], "Kandydaci"),
            module("horizontal_bar", ["p1", "p2"], "Kategorie"),
          ],
          PARTIES,
        ),
      ).toEqual(["candidate"]);
    });

    it("counts when it shows an orientation the named module does not", () => {
      expect(
        getModuleResultKinds(
          [
            module("horizontal_bar", ["p1"], "Kandydaci"),
            module("horizontal_bar", ["p1", "p2"], "Kategorie"),
          ],
          PARTIES,
        ),
      ).toEqual(["identity", "candidate"]);
    });
  });

  describe('given "Prezydent" in a title', () => {
    it("reads it as a candidate", () => {
      expect(
        getModuleResultKinds(
          [module("archetype", ["d1"], "Prezydent")],
          IDENTITIES,
        ),
      ).toEqual(["candidate"]);
    });
  });

  describe("given a header", () => {
    it("follows the ranking with the same orientations: its title, not the type", () => {
      expect(
        getModuleResultKinds(
          [
            module("header", ["p1", "p2"]),
            module("horizontal_bar", ["p1", "p2"], "Kandydaci"),
          ],
          PARTIES,
        ),
      ).toEqual(["candidate"]);
    });

    it("follows a ranking whose title says something else: the party type is then an identity", () => {
      expect(
        getModuleResultKinds(
          [
            module("header", ["p1"]),
            module("archetype", ["p1"], "Typy męskości"),
          ],
          PARTIES,
        ),
      ).toEqual(["identity"]);
    });

    it("goes by the types of its own orientations when no ranking shares them", () => {
      expect(
        getModuleResultKinds(
          [
            module("header", ["i1"]),
            module("horizontal_bar", ["p1"], "Partie"),
          ],
          ALL,
        ),
      ).toEqual(["ideology", "party"]);
    });
  });

  describe("given a module of another kind with a title of its own", () => {
    it("counts it only by the title: axes grouped by ideology name ideologies", () => {
      expect(
        getModuleResultKinds(
          [
            module("header", ["d1"]),
            module("archetype", ["d1"], "Tożsamość"),
            module("multi_axis", [], "Ideologie"),
            module("multi_axis", [], "Osie poglądów"),
          ],
          IDENTITIES,
        ),
      ).toEqual(["identity", "ideology"]);
    });

    it("names the kind even where there is no header, ranking or archetype", () => {
      expect(
        getModuleResultKinds([module("multi_axis", [], "Ideologie")], ALL),
      ).toEqual(["ideology"]);
    });
  });

  describe("given no module at all", () => {
    it("has nothing to go by: the caller reads the orientations", () => {
      expect(getModuleResultKinds([], ALL)).toBeUndefined();
    });
  });

  describe("given modules that are there and name no kind", () => {
    it.each([
      [[module("double_axis", [])]],
      [[module("multi_axis", [], "Osie poglądów")]],
      [[module("traits", ["p1"])]],
      [[module("header", [])]],
    ])("means no kind, not a kind from the orientations: %j", (modules) => {
      expect(getModuleResultKinds(modules, ALL)).toEqual([]);
    });
  });
});
