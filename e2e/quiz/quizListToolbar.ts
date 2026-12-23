import { expect, type Locator, type Page, test } from "@playwright/test";

import { expectFocusInside } from "../layout/expectFocusInside";
import type { TestWindow } from "../layout/windows";

export const SEARCH_LABEL = "Szukaj";
export const TAB_LIST_NAME = "Rodzaje quizów";
export const FILTERS = "Filtry";
// The tile that closes the grid of the home page and opens /quizzes.
export const ALL_QUIZZES_TILE = /^Wszystkie quizy/;
// "Filtry" with chosen options; screen readers hear their count.
export const toFiltersWithChoices = (count: number) =>
  new RegExp(`^${FILTERS}.*wybrane: ${count}$`);

// One narrowing of a quiz list through every control of its toolbar, and
// what the address holds for it, in the order the app writes it.
export const NARROWING = {
  search: "wybor",
  tab: "Wyborcze",
  options: [/^Partie/, /^do 10 min/],
  sort: "Najkrótsze",
  sortLabel: "Sortuj: Najkrótsze",
  address: "q=wybor&category=electoral&result=party&length=short&sort=shortest",
  // The electoral quizzes with "wybor" in their name that show a party and
  // take up to ten minutes, the shortest first.
  quizzes: ["Warszawski Radar Wyborczy", "Eurowyborczy 2024"],
  chips: ["Usuń filtr Wynik: Partie", "Usuń filtr Czas: do 10 min"],
};

// The same quizzes before the order is chosen: the most popular first.
export const NARROWED_POPULAR_QUIZZES = [
  "Eurowyborczy 2024",
  "Warszawski Radar Wyborczy",
];

export const getSearchField = (page: Page) =>
  page.getByRole("main").getByRole("searchbox", { name: SEARCH_LABEL });

export const getTab = (page: Page, name: string) =>
  page.getByRole("tablist", { name: TAB_LIST_NAME }).getByRole("tab", { name });

export const getQuizPanel = (page: Page, tabName: string) =>
  page.getByRole("tabpanel", { name: tabName });

// The quiz cards of a tab's panel in their order. A card has one link to its
// quiz, named by the quiz, whether that link is the whole card or its title.
export const getListedQuizCards = (page: Page, tabName: string) =>
  getQuizPanel(page, tabName).locator('a[href^="/quizzes/"]');

export const expectListedQuizzes = async (
  page: Page,
  tabName: string,
  quizzes: string[],
) => {
  const cards = getListedQuizCards(page, tabName);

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

// The panel of the filters: a sheet on a phone, a group under "Filtry"
// from the tablet up.
const getFilterPanel = (page: Page, window: TestWindow): Locator =>
  window.isPhone
    ? page.getByRole("dialog", { name: FILTERS })
    : page.getByRole("main").getByRole("group", { name: FILTERS });

// Opens the filters, presses each option (on a phone the order is among
// them) and closes them with the button that shows the narrowed list.
export const chooseInFilters = async (
  page: Page,
  window: TestWindow,
  options: (string | RegExp)[],
) => {
  await page
    .getByRole("main")
    .getByRole("button", { name: new RegExp(`^${FILTERS}`) })
    .click();

  const panel = getFilterPanel(page, window);

  for (const name of options) {
    await panel.getByRole("button", { name }).click();
  }
  await panel.getByRole("button", { name: /^Pokaż \d/ }).click();
  await expect(panel).toHaveCount(0);
};

// The order: from the tablet up a select of its own, on a phone a group of
// the filters.
export const chooseSort = async (
  page: Page,
  window: TestWindow,
  name: string,
) => {
  if (window.isPhone) {
    await chooseInFilters(page, window, [new RegExp(`^${name}`)]);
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
  await page
    .getByRole("main")
    .getByRole("button", { name: new RegExp(`^${FILTERS}`) })
    .click();

  const sheet = getFilterPanel(page, window);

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
// its tab selected, "Filtry" counting its options and its order chosen.
export const expectToolbarShowsNarrowing = async (
  page: Page,
  window: TestWindow,
) => {
  await expect(getSearchField(page)).toHaveValue(NARROWING.search);
  await expect(getTab(page, NARROWING.tab)).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(
    page.getByRole("main").getByRole("button", {
      name: toFiltersWithChoices(NARROWING.options.length),
    }),
  ).toBeVisible();
  await expectChosenSort(page, window, NARROWING.sort, NARROWING.sortLabel);
};

// Narrows a quiz list through every control, as steps of the scenario that
// calls it, checking after each that the address took it: a search, a tab,
// two options of the filters and the order.
export const narrowQuizList = async (
  page: Page,
  window: TestWindow,
  path: string,
) => {
  await test.step(`When they search for "${NARROWING.search}"`, async () => {
    await typeSearch(page, NARROWING.search);
  });

  await test.step("Then the address holds the search", async () => {
    await expect(page).toHaveURL(`${path}?q=${NARROWING.search}`);
  });

  await test.step(`When they choose the tab "${NARROWING.tab}"`, async () => {
    await getTab(page, NARROWING.tab).click();
  });

  await test.step("Then the address holds the tab as well", async () => {
    await expect(page).toHaveURL(
      `${path}?q=${NARROWING.search}&category=electoral`,
    );
  });

  await test.step("When they choose a result kind and a length in the filters", async () => {
    await chooseInFilters(page, window, NARROWING.options);
  });

  await test.step("Then the address holds both and the matching quizzes are listed, the most popular first", async () => {
    await expect(page).toHaveURL(
      `${path}?q=${NARROWING.search}&category=electoral&result=party&length=short`,
    );
    await expectListedQuizzes(page, NARROWING.tab, NARROWED_POPULAR_QUIZZES);
  });

  await test.step(`When they order the list "${NARROWING.sort}"`, async () => {
    await chooseSort(page, window, NARROWING.sort);
  });

  await test.step("Then the address holds the order and the shortest quiz comes first", async () => {
    await expect(page).toHaveURL(`${path}?${NARROWING.address}`);
    await expectListedQuizzes(page, NARROWING.tab, NARROWING.quizzes);
  });
};
