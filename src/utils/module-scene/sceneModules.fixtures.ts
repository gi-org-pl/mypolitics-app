import type { ResolvedModuleOf } from "@/components/results/ModuleDrawing/ModuleDrawing.types";
import { AVATAR_PRESETS } from "@/constants/avatar/avatarPresets";
import type { OrientationIconId } from "@/constants/orientation-icon/orientationIcons";
import type { ResultEntry } from "@/types/results";
import { toOrientationIconUrl } from "@/utils/orientation-icon/toOrientationIconUrl";

// Modules as a quiz sends them, with every name and picture a scene can
// draw, for the stories and tests of the scenes.
const createEntry = (
  name: string,
  value: number,
  color: string,
  icon: OrientationIconId,
): ResultEntry => ({
  orientation: {
    id: name,
    type: "ideology",
    name,
    color,
    imageUrl: toOrientationIconUrl(icon, color),
  },
  value,
});

export const SCENE_COMPASS: ResolvedModuleOf<"nolan_chart"> = {
  type: "nolan_chart",
  id: "scene-compass",
  position: 1,
  column: "start",
  title: "Kompas miasta",
  horizontal: {
    id: "streets",
    name: "Ulice",
    start: createEntry("Ruch pieszy", 76, "#2f9e44", "fa-feather"),
    end: createEntry("Ruch samochodowy", 21, "#c0632b", "fa-gears"),
  },
  vertical: {
    id: "buildings",
    name: "Zabudowa",
    start: createEntry("Niska zabudowa", 34, "#8443e9", "fa-church"),
    end: createEntry("Wysoka zabudowa", 62, "#2f80ed", "fa-crown"),
  },
  labels: {
    centre: "Złoty środek",
    topLeftModerate: "Miasto kompaktowe",
    topLeftExtreme: "Miasto pięciu minut",
    topRightModerate: "Metropolia",
    topRightExtreme: "Miasto wieżowców",
    bottomLeftModerate: "Miasto ogród",
    bottomLeftExtreme: "Zielona osada",
    bottomRightModerate: "Przedmieścia",
    bottomRightExtreme: "Miasto willowe",
    horizontalStartModerate: "raczej pieszo",
    horizontalStartExtreme: "tylko pieszo",
    horizontalEndModerate: "raczej autem",
    horizontalEndExtreme: "tylko autem",
    verticalStartModerate: "raczej niska",
    verticalStartExtreme: "tylko niska",
    verticalEndModerate: "raczej wysoka",
    verticalEndExtreme: "tylko wysoka",
  },
  colors: {},
};

export const SCENE_AXIS: ResolvedModuleOf<"double_axis"> = {
  type: "double_axis",
  id: "scene-axis",
  position: 2,
  column: "start",
  title: "Integracja europejska",
  marker: 50,
  axis: {
    id: "integration",
    start: createEntry("Eurosceptycyzm", 38, "#b57459", "fa-church"),
    end: createEntry("Federalizm", 69, "#1976be", "fa-check-to-slot"),
  },
};

export const SCENE_AVATAR_AXIS: ResolvedModuleOf<"double_axis"> = {
  ...SCENE_AXIS,
  id: "scene-avatar-axis",
  title: "Dwa charaktery",
  axis: {
    id: "characters",
    start: {
      orientation: {
        id: "cyclist",
        type: "character",
        name: "Cyklista",
        color: "#2f9e44",
        avatar: {
          kind: "drawing",
          config: {
            style: "01",
            symbol: "bicycle",
            preset: "m",
            ...AVATAR_PRESETS.m,
          },
        },
      },
      value: 72,
    },
    end: {
      orientation: {
        id: "european",
        type: "character",
        name: "Europejczyk",
        color: "#2f80ed",
        avatar: {
          kind: "drawing",
          config: {
            style: "01",
            symbol: "eu",
            preset: "f",
            ...AVATAR_PRESETS.f,
          },
        },
      },
      value: 41,
    },
  },
};

export const SCENE_ARCHETYPE: ResolvedModuleOf<"archetype"> = {
  type: "archetype",
  id: "scene-archetype",
  position: 3,
  column: "start",
  title: "Kim jesteś w mieście",
  lowMatch: "closest",
  entries: [
    createEntry("Kierowca z zasady", 31, "#c0632b", "fa-gears"),
    createEntry("Miejski ogrodnik", 68, "#2f9e44", "fa-feather"),
    createEntry("Bywalec rynku", 54, "#2f80ed", "fa-crown"),
  ],
};

export const SCENE_AVATAR_ARCHETYPE: ResolvedModuleOf<"archetype"> = {
  ...SCENE_ARCHETYPE,
  id: "scene-avatar-archetype",
  entries: [SCENE_AVATAR_AXIS.axis.start],
};

// The closest one named below a partial match.
export const SCENE_WEAK_ARCHETYPE: ResolvedModuleOf<"archetype"> = {
  ...SCENE_ARCHETYPE,
  id: "scene-weak-archetype",
  entries: [
    createEntry("Miejski ogrodnik", 38, "#2f9e44", "fa-feather"),
    createEntry("Kierowca z zasady", 21, "#c0632b", "fa-gears"),
  ],
};

// Nobody close enough to be named.
export const SCENE_LOW_ARCHETYPE: ResolvedModuleOf<"archetype"> = {
  ...SCENE_ARCHETYPE,
  id: "scene-low-archetype",
  entries: [createEntry("Miejski ogrodnik", 21, "#2f9e44", "fa-feather")],
};

export const SCENE_RANKING: Extract<
  ResolvedModuleOf<"horizontal_bar">,
  { visibleRows: number; entries: unknown }
> = {
  type: "horizontal_bar",
  id: "scene-ranking",
  position: 4,
  column: "start",
  title: "Z kim Ci po drodze",
  visibleRows: 5,
  entries: [
    createEntry("Kierowcy", 38, "#c0632b", "fa-gears"),
    createEntry("Rowerzyści", 71, "#2f9e44", "fa-feather"),
    createEntry("Pasażerowie", 52, "#2f80ed", "fa-crown"),
    createEntry("Piesi", 64, "#8443e9", "fa-church"),
    createEntry("Turyści", 22, "#b57459", "fa-check-to-slot"),
  ].map((entry) => ({ ...entry, isOfficial: false })),
};

export const SCENE_CATEGORY_RANKING: Extract<
  ResolvedModuleOf<"horizontal_bar">,
  { categories: unknown }
> = {
  type: "horizontal_bar",
  id: "scene-category-ranking",
  position: 5,
  column: "start",
  title: "Twoje wyniki w kategoriach",
  visibleRows: 5,
  categories: [
    {
      id: "transport",
      name: "Transport",
      entries: SCENE_RANKING.entries.slice(0, 3),
    },
    {
      id: "greenery",
      name: "Zieleń",
      entries: SCENE_RANKING.entries.slice(2),
    },
  ],
};

export const SCENE_SINGLE_AXIS: ResolvedModuleOf<"single_axis"> = {
  type: "single_axis",
  id: "scene-single-axis",
  position: 6,
  column: "start",
  title: "Zieleń",
  marker: 60,
  entry: createEntry("Życie w zieleni", 44, "#2f9e44", "fa-feather"),
};

export const SCENE_AVATAR_SINGLE_AXIS: ResolvedModuleOf<"single_axis"> = {
  ...SCENE_SINGLE_AXIS,
  id: "scene-avatar-single-axis",
  title: "Na dwóch kółkach",
  entry: SCENE_AVATAR_AXIS.axis.start,
};

export const SCENE_TRAITS: ResolvedModuleOf<"traits"> = {
  type: "traits",
  id: "scene-traits",
  position: 7,
  column: "start",
  title: "Twoje cechy",
  traits: [
    createEntry("Zawsze autem", 0, "#c0632b", "fa-gears").orientation,
    createEntry("Rowerem przez cały rok", 0, "#2f9e44", "fa-feather")
      .orientation,
    createEntry("Bywalec rynku", 0, "#2f80ed", "fa-crown").orientation,
  ],
  earnedIds: ["Rowerem przez cały rok"],
};

// More traits than the picker shows at once, one with a long name.
export const MANY_TRAITS: ResolvedModuleOf<"traits"> = {
  ...SCENE_TRAITS,
  id: "scene-many-traits",
  traits: [
    ...SCENE_TRAITS.traits,
    createEntry("Nocny marek", 0, "#8443e9", "fa-crown").orientation,
    createEntry(
      "Osoba, która zna po imieniu wszystkich z klatki schodowej",
      0,
      "#b57459",
      "fa-check-to-slot",
    ).orientation,
    createEntry("Pierwszy na pikniku", 0, "#2f9e44", "fa-feather").orientation,
    createEntry("Zbieracz deszczówki", 0, "#1976be", "fa-gears").orientation,
    createEntry("Obrońca starych drzew", 0, "#2f9e44", "fa-church").orientation,
    createEntry("Czytelnik rozkładów jazdy", 0, "#c0632b", "fa-gears")
      .orientation,
    createEntry("Ranny ptaszek", 0, "#2f80ed", "fa-feather").orientation,
    createEntry("Złota rączka", 0, "#c0632b", "fa-gears").orientation,
    createEntry("Królowa działek", 0, "#8443e9", "fa-crown").orientation,
  ],
};

export const SCENE_MULTI_AXIS: ResolvedModuleOf<"multi_axis"> = {
  type: "multi_axis",
  id: "scene-multi-axis",
  position: 8,
  column: "start",
  title: "Miasto w szczegółach",
  marker: 50,
  groups: [
    {
      name: "Transport",
      axes: [
        {
          id: "transport",
          start: createEntry("Autobus", 38, "#2f9e44", "fa-feather"),
          end: createEntry("Samochód", 69, "#c0632b", "fa-gears"),
        },
      ],
    },
    {
      name: "Zieleń",
      axes: [
        {
          id: "greenery",
          start: createEntry("Parki", 72, "#1976be", "fa-crown"),
          end: createEntry("Parkingi", 24, "#b57459", "fa-gears"),
        },
      ],
    },
    {
      name: "Zabudowa",
      axes: [
        {
          id: "buildings",
          start: createEntry("Kamienice", 55, "#8443e9", "fa-church"),
          end: createEntry("Wieżowce", 41, "#2f80ed", "fa-check-to-slot"),
        },
      ],
    },
  ],
};

// The same axes in the only group of the module, which has no name.
export const SCENE_ONE_GROUP: ResolvedModuleOf<"multi_axis"> = {
  ...SCENE_MULTI_AXIS,
  id: "scene-one-group",
  groups: [{ axes: SCENE_MULTI_AXIS.groups.flatMap(({ axes }) => axes) }],
};

// More axes than a phone shows names of: groups of several, whose axes are
// called by their sides, and one group with a single axis.
export const SCENE_MANY_AXES: ResolvedModuleOf<"multi_axis"> = {
  ...SCENE_MULTI_AXIS,
  id: "scene-many-axes",
  groups: [
    {
      name: "Transport",
      axes: [
        ...SCENE_MULTI_AXIS.groups[0].axes,
        {
          id: "cycling",
          start: createEntry("Drogi rowerowe", 50, "#2f9e44", "fa-feather"),
          end: createEntry("Szersze jezdnie", 50, "#c0632b", "fa-gears"),
        },
        {
          id: "fares",
          start: createEntry("Darmowe przejazdy", 50, "#2f9e44", "fa-crown"),
          end: createEntry("Droższe bilety", 50, "#c0632b", "fa-church"),
        },
      ],
    },
    {
      name: "Zieleń",
      axes: [
        ...SCENE_MULTI_AXIS.groups[1].axes,
        {
          id: "river",
          start: createEntry("Dzikie brzegi", 50, "#1976be", "fa-feather"),
          end: createEntry("Bulwary", 50, "#b57459", "fa-crown"),
        },
      ],
    },
    {
      name: "Zabudowa",
      axes: [
        ...SCENE_MULTI_AXIS.groups[2].axes,
        {
          id: "housing",
          start: createEntry(
            "Mieszkania komunalne",
            50,
            "#8443e9",
            "fa-check-to-slot",
          ),
          end: createEntry(
            "Mieszkania własnościowe",
            50,
            "#2f80ed",
            "fa-crown",
          ),
        },
      ],
    },
    {
      name: "Kultura",
      axes: [
        {
          id: "culture",
          start: createEntry("Festyny osiedlowe", 50, "#ad3f73", "fa-feather"),
          end: createEntry("Wielkie koncerty", 50, "#0b7285", "fa-crown"),
        },
      ],
    },
  ],
};
