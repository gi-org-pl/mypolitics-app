import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";
import type { QuizOrientation } from "@/types/orientation";
import type { ResultModule } from "@/types/results";
import type { SurveyAxis } from "@/types/survey";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { createSurveyAxis } from "@/utils/vitest/survey/createSurveyAxis";

import { createResultModule } from "../QuizOrientations.fixtures";
import { getOrientationGroups } from "./getOrientationGroups";

const getNames = (
  orientations: QuizOrientation[],
  resultModules: ResultModule[],
  axes: SurveyAxis[] = [],
) =>
  getOrientationGroups({ orientations, axes, resultModules }, i18n).map(
    ({ label, orientations: group }) => [
      label,
      ...group.map(({ name }) => name),
    ],
  );

const party = (id: string, name: string, overrides = {}) =>
  createOrientation(id, name, { type: "party", ...overrides });

describe("getOrientationGroups()", () => {
  it("puts the main result first, then the other lists, then the sides of the axes", () => {
    expect(
      getNames(
        [
          createOrientation("left", "Lewica"),
          createOrientation("right", "Prawica"),
          createOrientation("trait", "Pacyfista"),
          party("b", "Zieloni"),
          party("a", "Partia Pracy"),
        ],
        [
          createResultModule("multi_axis", [], {
            axisIds: ["axis"],
            copies: { title: "Poglądy" },
          }),
          createResultModule("traits", ["trait"], {
            copies: { title: "Cechy" },
          }),
          createResultModule("header", ["a", "b"]),
        ],
        [createSurveyAxis("axis", ["left"], ["right"])],
      ),
    ).toEqual([
      ["Partie", "Partia Pracy", "Zieloni"],
      ["Cechy", "Pacyfista"],
      ["Poglądy", "Lewica", "Prawica"],
    ]);
  });

  it("lists an orientation once, in the first group that has it", () => {
    expect(
      getNames(
        [party("a", "Zieloni"), party("b", "Razem")],
        [
          createResultModule("header", ["a"]),
          createResultModule("horizontal_bar", ["a", "b"], {
            copies: { title: "Komitety" },
          }),
        ],
      ),
    ).toEqual([["Komitety", "Zieloni", "Razem"]]);
  });

  it("leaves out hidden and nameless orientations, and ones no module shows", () => {
    expect(
      getNames(
        [
          party("a", "Zieloni"),
          party("hidden", "Ukryta", { isHidden: true }),
          party("nameless", " "),
          party("unused", "Nieużyta"),
        ],
        [createResultModule("header", ["a", "hidden", "nameless", "unknown"])],
      ),
    ).toEqual([["Partie", "Zieloni"]]);
  });

  it("has no group for a module that adds nothing to see", () => {
    expect(
      getNames(
        [party("hidden", "Ukryta", { isHidden: true }), party("n", "")],
        [
          createResultModule("header", ["hidden"]),
          createResultModule("traits", ["n"]),
        ],
      ),
    ).toEqual([]);
  });

  it("lists variants of one name in a group once", () => {
    expect(
      getNames(
        [
          party("a", "Ideowy reformator", { description: "Najpierw idea." }),
          party("b", "Ideowy  reformator", { description: "Najpierw zmiana." }),
        ],
        [createResultModule("header", ["a", "b"])],
      ),
    ).toEqual([["Partie", "Ideowy reformator"]]);
  });

  it("lists one name in two groups only when the descriptions differ", () => {
    expect(
      getNames(
        [
          party("a", "Lewica", { description: "Komitet." }),
          party("b", "Prawica", { description: "To samo." }),
          createOrientation("c", "Lewica", { description: "Pogląd." }),
          createOrientation("d", "Prawica", { description: "To samo." }),
        ],
        [
          createResultModule("header", ["a", "b"]),
          createResultModule("horizontal_bar", ["c", "d"]),
        ],
      ),
    ).toEqual([
      ["Partie", "Lewica", "Prawica"],
      ["Ideologie", "Lewica"],
    ]);
  });

  it("shows the female and the male form of names in turn", () => {
    const orientations = ["a", "b", "c"].map((id) => ({
      id,
      type: "identity" as const,
      nameForms: { feminine: `Liberałka ${id}`, masculine: `Liberał ${id}` },
    }));

    expect(
      getNames(orientations, [createResultModule("header", ["a", "b", "c"])]),
    ).toEqual([["Tożsamości", "Liberałka a", "Liberał b", "Liberałka c"]]);
  });
});
