const ROW_LENGTH = 6;
const BLOCK_COLUMNS = 2;
const BLOCK_ROWS = 3;

const toShare = (index: number, count: number) =>
  Math.round(((index + 0.5) / count) * 1000) / 1000;

const toPercent = (share: number) => `${Math.round(share * 1000) / 10}%`;

// Where a person stands before the walk: in one row under the result on a
// phone, in rows of two beside it from the tablet up. Given as the custom
// properties the person is placed by.
export const getCrowdPlace = (index: number): Record<string, string> => ({
  "--row-left": toPercent(toShare(index, ROW_LENGTH)),
  "--row-top": "calc(100% - var(--foot) / 2)",
  "--block-left": `calc((100% - 21rem) * ${toShare(index % BLOCK_COLUMNS, BLOCK_COLUMNS)})`,
  "--block-top": toPercent(
    toShare(Math.floor(index / BLOCK_COLUMNS), BLOCK_ROWS),
  ),
});
