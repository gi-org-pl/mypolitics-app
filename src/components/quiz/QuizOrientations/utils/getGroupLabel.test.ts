import { i18n } from "@lingui/core";
import { describe, expect, it } from "vitest";

import { createResultModule } from "../QuizOrientations.fixtures";
import { getGroupLabel } from "./getGroupLabel";

const header = createResultModule("header", ["a"]);

describe("getGroupLabel()", () => {
  it("names identities by their type, whatever the title of their module", () => {
    const module = createResultModule("archetype", ["a"], {
      copies: { title: "Do kogo jest Ci najbliżej?" },
    });

    expect(
      getGroupLabel({ id: "a", type: "identity" }, module, [module], i18n),
    ).toBe("Tożsamości");
  });

  it("names a group by the title of its module", () => {
    const module = createResultModule("multi_axis", [], {
      copies: { title: "Gust muzyczny" },
    });

    expect(
      getGroupLabel({ id: "a", type: "ideology" }, module, [module], i18n),
    ).toBe("Gust muzyczny");
  });

  it("takes the title of a ranking that lists it, before one of an archetype", () => {
    const modules = [
      header,
      createResultModule("archetype", ["a"], { copies: { title: "Państwo" } }),
      createResultModule("horizontal_bar", ["b"], {
        copies: { title: "Inne" },
      }),
      createResultModule("horizontal_bar", ["a"], {
        copies: { title: "Państwa" },
      }),
    ];

    expect(
      getGroupLabel({ id: "a", type: "party" }, header, modules, i18n),
    ).toBe("Państwa");
  });

  it("falls back to the name of the type when no module has a title", () => {
    const ranking = createResultModule("horizontal_bar", ["a"], {
      copies: { title: "  " },
    });

    expect(
      getGroupLabel(
        { id: "a", type: "party" },
        header,
        [header, ranking],
        i18n,
      ),
    ).toBe("Partie");
  });
});
