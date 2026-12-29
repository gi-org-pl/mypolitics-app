// Maps a list with an asynchronous function, with at most `limit` calls at
// the same time, and gives the results in the order of the list. The first
// call that fails fails the whole.
export const mapWithLimit = async <Item, Result>(
  items: readonly Item[],
  limit: number,
  map: (item: Item) => Promise<Result>,
): Promise<Result[]> => {
  const results = new Array<Result>(items.length);
  const queue = items.entries();

  const work = async () => {
    for (const [index, item] of queue) {
      results[index] = await map(item);
    }
  };

  await Promise.all(Array.from({ length: limit }, work));

  return results;
};
