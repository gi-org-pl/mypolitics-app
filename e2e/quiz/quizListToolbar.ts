import { expect, type Locator, type Page, test } from "@playwright/test";

import { expectFocusInside } from "../layout/expectFocusInside";
import type { TestWindow } from "../layout/windows";

export const SEARCH_LABEL = "Szukaj";
const TOPICS = "Temat";
export const ALL_TOPICS = "Wszystkie";
const RESULT_MENU = "Wynik";
const LENGTH_MENU = "Czas";
export const FILTERS = "Filtry";
// The tile that closes the grid of the home page and opens /quizzes.
export const ALL_QUIZZES_TILE = /^Wszystkie quizy/;
// "Filtry" with chosen options; screen readers hear their count.
const toFiltersWithChoices = (count: number) =>
  new RegExp(`^${FILTERS}.*wybrane: ${count}$`);

// One narrowing of a quiz list through every control of its toolbar, and
// what the address holds for it, in the order the app writes it.
export const NARROWING = {
  search: "wybor",
  topic: "Wybory",
  result: "Partie",
  length: "do 10 min",
  sort: "Najkrótsze",
  sortLabel: "Sortuj: Najkrótsze",
  address: "q=wybor&result=party&topic=elections&length=short&sort=shortest",
  // The electoral quizzes with "wybor" in their name that show a party and
  // take up to ten minutes, the shortest first.
  quizzes: ["Warszawski Radar Wyborczy", "Eurowyborczy 2024"],
};

// The same quizzes before the order is chosen: the most popular first.
const NARROWED_POPULAR_QUIZZES = [
  "Eurowyborczy 2024",
  "Warszawski Radar Wyborczy",
];

export const getSearchField = (page: Page) =>
  page.getByRole("main").getByRole("searchbox", { name: SEARCH_LABEL });

export const getTopic = (page: Page, name: string) =>
  page
    .getByRole("main")
    .getByRole("group", { name: TOPICS })
    .getByRole("button", { name, exact: true });

// One topic is chosen at a time, "all quizzes" while none is.
export const expectChosenTopic = async (page: Page, name: string) => {
  await expect(getTopic(page, name)).toHaveAttribute("aria-pressed", "true");
  await expect(
    page
      .getByRole("main")
      .getByRole("group", { name: TOPICS })
      .getByRole("button", { pressed: true }),
  ).toHaveCount(1);
};

// The menu of one filter, from the tablet up. With an option chosen the menu
// is named by the filter and the option.
export const getMenu = (page: Page, filter: string, option = "") =>
  page
    .getByRole("main")
    .getByRole("button", { name: new RegExp(`^${filter}.*${option}$`) });

// The part of the page that holds the quizzes: the whole of /quizzes, a
// section of the home page.
export const getQuizList = (page: Page, path: string) => {
  const main = page.getByRole("main");

  return path === "/" ? main.getByRole("region", { name: "Quizy" }) : main;
};

// The quiz cards of a list in their order. A card has one link to its quiz,
// named by the quiz, whether that link is the whole card or its title.
export const getListedQuizCards = (list: Locator) =>
  list.locator('a[href^="/quizzes/"]');

export const expectListedQuizzes = async (list: Locator, quizzes: string[]) => {
  const cards = getListedQuizCards(list);

  await expect(cards).toHaveCount(quizzes.length);
  for (const [index, name] of quizzes.entries()) {
    await expect(cards.nth(index)).toHaveAccessibleName(name);
  }
};

// The search typed key by key, as a person types: the field must not lose a
// letter while the address follows.
export const typeSearch = async (page: Page, text: string) => {
  await getSearchField(page).pressSequentially(text);
};

// Opens the filters of a phone, a sheet over the page.
const openFilterSheet = async (page: Page) => {
  await page
    .getByRole("main")
    .getByRole("button", { name: new RegExp(`^${FILTERS}`) })
    .click();

  return page.getByRole("dialog", { name: FILTERS });
};

// Opens the filters of a phone, presses each option (the order is among
// them) and closes them with the button that shows the narrowed list.
const chooseInFilterSheet = async (page: Page, options: string[]) => {
  const sheet = await openFilterSheet(page);

  for (const name of options) {
    await sheet.getByRole("button", { name: new RegExp(`^${name}`) }).click();
  }
  await sheet.getByRole("button", { name: /^Pokaż \d/ }).click();
  await expect(sheet).toHaveCount(0);
};

// Opens the menu of a filter and presses one of its options.
export const pressInMenu = async (
  page: Page,
  filter: string,
  option: string,
) => {
  await getMenu(page, filter).click();
  await page
    .getByRole("main")
    .getByRole("group", { name: filter })
    .getByRole("button", { name: new RegExp(`^${option}`) })
    .click();
};

// Chooses an option in the menu of a filter and closes the menu, which gives
// the focus back to its button.
export const chooseInMenu = async (
  page: Page,
  filter: string,
  option: string,
) => {
  await pressInMenu(page, filter, option);
  await page.keyboard.press("Escape");
  await expect(getMenu(page, filter, option)).toBeFocused();
};

// The order: from the tablet up a select of its own, on a phone a group of
// the filters.
export const chooseSort = async (
  page: Page,
  window: TestWindow,
  name: string,
) => {
  if (window.isPhone) {
    await chooseInFilterSheet(page, [name]);
    return;
  }
  await page
    .getByRole("main")
    .getByRole("button", { name: /^Sortuj:/ })
    .click();
  await page.getByRole("menuitemradio", { name }).click();
};

// Where the chosen order is shown: on the select from the tablet up, as the
// pressed option of the filters on a phone.
export const expectChosenSort = async (
  page: Page,
  window: TestWindow,
  name: string,
  label: string,
) => {
  if (!window.isPhone) {
    await expect(
      page.getByRole("main").getByRole("button", { name: label }),
    ).toBeVisible();
    return;
  }

  const sheet = await openFilterSheet(page);

  await expect(
    sheet
      .getByRole("group", { name: "Sortuj" })
      .getByRole("button", { name: new RegExp(`^${name}`) }),
  ).toHaveAttribute("aria-pressed", "true");
  await expectFocusInside(sheet);
  await page.keyboard.press("Escape");
  await expect(sheet).toHaveCount(0);
};

// Every control of the toolbar shows the narrowing: the search in its field,
// its topic pressed, its options on their menus - or counted by the button
// of a phone's filters - and its order chosen.
export const expectToolbarShowsNarrowing = async (
  page: Page,
  window: TestWindow,
) => {
  await expect(getSearchField(page)).toHaveValue(NARROWING.search);
  await expectChosenTopic(page, NARROWING.topic);
  if (window.isPhone) {
    await expect(
      page
        .getByRole("main")
        .getByRole("button", { name: toFiltersWithChoices(2) }),
    ).toBeVisible();
  } else {
    await expect(getMenu(page, RESULT_MENU, NARROWING.result)).toBeVisible();
    await expect(getMenu(page, LENGTH_MENU, NARROWING.length)).toBeVisible();
  }
  await expectChosenSort(page, window, NARROWING.sort, NARROWING.sortLabel);
};

// Narrows a quiz list through every control, as steps of the scenario that
// calls it, checking after each that the address took it: a search, a topic,
// a kind of result, a length and the order.
export const narrowQuizList = async (
  page: Page,
  window: TestWindow,
  path: string,
) => {
  const list = getQuizList(page, path);

  await test.step(`When they search for "${NARROWING.search}"`, async () => {
    await typeSearch(page, NARROWING.search);
  });

  await test.step("Then the address holds the search", async () => {
    await expect(page).toHaveURL(`${path}?q=${NARROWING.search}`);
  });

  await test.step(`When they choose the topic "${NARROWING.topic}"`, async () => {
    await getTopic(page, NARROWING.topic).click();
  });

  await test.step("Then the address holds the topic as well", async () => {
    await expect(page).toHaveURL(
      `${path}?q=${NARROWING.search}&topic=elections`,
    );
  });

  await test.step("When they choose a result kind and a length", async () => {
    if (window.isPhone) {
      await chooseInFilterSheet(page, [NARROWING.result, NARROWING.length]);
      return;
    }
    await chooseInMenu(page, RESULT_MENU, NARROWING.result);
    await chooseInMenu(page, LENGTH_MENU, NARROWING.length);
  });

  await test.step("Then the address holds both and the matching quizzes are listed, the most popular first", async () => {
    await expect(page).toHaveURL(
      `${path}?q=${NARROWING.search}&result=party&topic=elections&length=short`,
    );
    await expectListedQuizzes(list, NARROWED_POPULAR_QUIZZES);
  });

  await test.step(`When they order the list "${NARROWING.sort}"`, async () => {
    await chooseSort(page, window, NARROWING.sort);
  });

  await test.step("Then the address holds the order and the shortest quiz comes first", async () => {
    await expect(page).toHaveURL(`${path}?${NARROWING.address}`);
    await expectListedQuizzes(list, NARROWING.quizzes);
  });
};
