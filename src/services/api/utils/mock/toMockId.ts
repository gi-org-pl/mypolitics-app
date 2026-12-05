const MONGO_ID = /^[\da-f]{24}$/;
const UUID_V4 =
  /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/;
// A UUID made here from a Mongo identifier, with no suffix.
const MOCK_ID =
  /^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-8[\da-f]{3}-[\da-f]{6}0{6}$/;
const SUFFIX_DIGITS = 6;
const MAX_SUFFIX = 0xff_ff_ff;

// A lower-case UUID v4 made from a Mongo identifier of the old site, which can
// be read back: its 24 digits in order, with the version and variant digits
// put between them, and the six digits of the suffix at the end. A record the
// old site does not have is given its parent's identifier with a suffix of
// its own (`MOCK_ID_SUFFIXES`); the parent may be named by its Mongo
// identifier or by the UUID made from it.
//
//   aaaaaaaabbbbcccdddeeeeee -> aaaaaaaa-bbbb-4ccc-8ddd-eeeeee000000
//
// Any other record that already has a UUID (the axes of a compass) keeps it;
// it has no children, so it never takes a suffix. Anything else is an error
// in the data of a quiz and throws.
export const toMockId = (legacyId: string, suffix = 0): string => {
  const id = legacyId.toLowerCase();

  if (!Number.isInteger(suffix) || suffix < 0 || suffix > MAX_SUFFIX) {
    throw new RangeError(`The suffix of a mock id is out of range: ${suffix}`);
  }

  const ending = suffix.toString(16).padStart(SUFFIX_DIGITS, "0");

  if (MOCK_ID.test(id)) return id.slice(0, -SUFFIX_DIGITS) + ending;

  if (UUID_V4.test(id) && suffix === 0) return id;

  if (!MONGO_ID.test(id)) {
    throw new TypeError(`Not an id of the old site: ${legacyId}`);
  }

  return `${id.slice(0, 8)}-${id.slice(8, 12)}-4${id.slice(12, 15)}-8${id.slice(15, 18)}-${id.slice(18, 24)}${ending}`;
};
