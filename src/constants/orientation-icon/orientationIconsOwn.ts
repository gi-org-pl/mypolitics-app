import type { OwnIcon } from "@/types/orientation-icon";

import { FONT_AWESOME_ICONS } from "./orientationIconsFontAwesome";

// The icons of the set that Font Awesome Free does not have, drawn for the app
// in the style of its "solid" icons: on the same grid (512 high), in solid
// shapes with rounded ends, strokes 40-60 units wide and gaps of about 32
// where two shapes cross. Each follows the motif of the picture an old quiz
// had for it. The "-slash" ones are a Font Awesome icon crossed out the way
// Font Awesome crosses out its own.

const COLOR = "currentColor";

// Font Awesome's slash, across a box 640 wide, and the gap cut around it.
const SLASH = "M24 24L616 488";
const SLASH_WIDTH = 48;
const SLASH_GAP_WIDTH = 128;

const withSlash = (icon: { width: number; path: string }): OwnIcon => ({
  width: 640,
  body:
    `<mask id="slash"><rect width="640" height="512" fill="#fff"/><path d="${SLASH}" stroke="#000" stroke-width="${SLASH_GAP_WIDTH}" stroke-linecap="round"/></mask>` +
    `<g mask="url(#slash)"><path transform="translate(${(640 - icon.width) / 2} 0)" fill="${COLOR}" d="${icon.path}"/></g>` +
    `<path d="${SLASH}" stroke="${COLOR}" stroke-width="${SLASH_WIDTH}" stroke-linecap="round"/>`,
});

// A Font Awesome icon with a second one beside it, as the identity quiz's own
// icons pair them: each placed by a transform on a box of the given width,
// and the main one cut around the second with a gap.
const withBadge = (
  width: number,
  main: { path: string; transform: string },
  badge: { path: string; transform: string },
): OwnIcon => ({
  width,
  body:
    `<mask id="badge"><rect width="${width}" height="512" fill="#fff"/><path transform="${badge.transform}" d="${badge.path}" stroke="#000" stroke-width="72" stroke-linejoin="round"/></mask>` +
    `<g mask="url(#badge)"><path transform="${main.transform}" fill="${COLOR}" d="${main.path}"/></g>` +
    `<path transform="${badge.transform}" fill="${COLOR}" d="${badge.path}"/>`,
});

const round = (value: number) => Math.round(value * 10) / 10;

// A five-pointed star with its centre and its outer radius, as a path.
const toStarPath = (x: number, y: number, radius: number) => {
  const points = Array.from({ length: 10 }, (_, index) => {
    const angle = -Math.PI / 2 + (index * Math.PI) / 5;
    const distance = index % 2 === 0 ? radius : radius * 0.42;

    return `${round(x + distance * Math.cos(angle))} ${round(y + distance * Math.sin(angle))}`;
  });

  return `M${points.join("L")}Z`;
};

// The twelve stars of the European flag in their ring.
const EU_STARS = `<path fill="${COLOR}" stroke="${COLOR}" stroke-width="12" stroke-linejoin="round" d="${Array.from(
  { length: 12 },
  (_, index) =>
    toStarPath(
      256 + 194 * Math.cos((index * Math.PI) / 6),
      256 + 194 * Math.sin((index * Math.PI) / 6),
      50,
    ),
).join("")}"/>`;

// One branch of the laurel wreath, on the left (-1) or the right (1): a stem
// along an arc from the bottom up the side, with a pair of leaves at each of
// six points of it.
const toLaurelBranch = (side: -1 | 1) => {
  const pointAt = (share: number) => {
    const angle = Math.PI / 2 + side * share * ((164 * Math.PI) / 180);

    return {
      angle,
      x: 256 + 200 * Math.cos(angle),
      y: 232 + 200 * Math.sin(angle),
    };
  };
  const stem = Array.from({ length: 25 }, (_, index) => {
    const { x, y } = pointAt(index / 24);

    return `${index === 0 ? "M" : "L"}${round(x)} ${round(y)}`;
  }).join("");
  const leaves = Array.from({ length: 6 }, (_, index) => {
    const { angle, x, y } = pointAt((index + 1) / 6.4);
    const tilt = (angle * 180) / Math.PI + side * 50;

    return [1, -1]
      .map((direction) => {
        const leafX = round(x + direction * 34 * Math.cos(angle));
        const leafY = round(y + direction * 34 * Math.sin(angle));
        const leafTilt = round(direction === 1 ? tilt : tilt - side * 100);

        return `<ellipse cx="${leafX}" cy="${leafY}" rx="46" ry="22" transform="rotate(${leafTilt} ${leafX} ${leafY})" fill="${COLOR}"/>`;
      })
      .join("");
  }).join("");

  return `<path d="${stem}" fill="none" stroke="${COLOR}" stroke-width="22" stroke-linecap="round"/>${leaves}`;
};

export const OWN_ICONS = {
  "mp-arrows-to-corners": {
    width: 512,
    body:
      `<circle cx="256" cy="256" r="44" fill="${COLOR}"/>` +
      `<path d="M206 206L136 136M306 206L376 136M206 306L136 376M306 306L376 376" stroke="${COLOR}" stroke-width="44" stroke-linecap="round"/>` +
      `<path d="M104 104H184L104 184ZM408 104V184L328 104ZM104 408V328L184 408ZM408 408H328L408 328Z" fill="${COLOR}" stroke="${COLOR}" stroke-width="24" stroke-linejoin="round"/>` +
      `<circle cx="48" cy="48" r="40" fill="${COLOR}"/><circle cx="464" cy="48" r="40" fill="${COLOR}"/><circle cx="48" cy="464" r="40" fill="${COLOR}"/><circle cx="464" cy="464" r="40" fill="${COLOR}"/>`,
  },
  "mp-earth-thermometer": withBadge(
    640,
    {
      path: FONT_AWESOME_ICONS["fa-earth-americas"].path,
      transform: "translate(0 48) scale(0.82)",
    },
    {
      path: FONT_AWESOME_ICONS["fa-temperature-half"].path,
      transform: "translate(400 32) scale(0.875)",
    },
  ),
  // The euro sign in a ring, crossed out, as the old picture drew it.
  "mp-euro-slash": {
    width: 512,
    body:
      `<mask id="cross"><rect width="512" height="512" fill="#fff"/><path d="M96 96L416 416" stroke="#000" stroke-width="96"/></mask>` +
      `<circle cx="256" cy="256" r="228" fill="none" stroke="${COLOR}" stroke-width="48"/>` +
      `<g mask="url(#cross)"><path transform="translate(144 77) scale(0.7)" fill="${COLOR}" d="${FONT_AWESOME_ICONS["fa-euro-sign"].path}"/></g>` +
      `<path d="M96 96L416 416" stroke="${COLOR}" stroke-width="48"/>`,
  },
  "mp-industry-leaf": withBadge(
    640,
    {
      path: FONT_AWESOME_ICONS["fa-industry"].path,
      transform: "translate(0 16) scale(0.82)",
    },
    {
      path: FONT_AWESOME_ICONS["fa-leaf"].path,
      transform: "translate(312 168) scale(0.64)",
    },
  ),
  "mp-paneuropean": {
    width: 512,
    body:
      EU_STARS +
      `<rect x="228" y="164" width="56" height="184" rx="16" fill="${COLOR}"/><rect x="164" y="228" width="184" height="56" rx="16" fill="${COLOR}"/>`,
  },
  "mp-anarchy": {
    width: 512,
    body:
      `<circle cx="256" cy="268" r="206" fill="none" stroke="${COLOR}" stroke-width="48"/>` +
      `<path d="M72 488L256 32L440 488M146 336H366" fill="none" stroke="${COLOR}" stroke-width="52" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  "mp-antlers": {
    width: 576,
    body:
      `<path d="M240 400C200 340 164 300 128 220C110 180 100 130 112 64M146 280L56 232M120 180L48 120M120 136L176 60M336 400C376 340 412 300 448 220C466 180 476 130 464 64M430 280L520 232M456 180L528 120M456 136L400 60" fill="none" stroke="${COLOR}" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="M208 384C208 364 226 352 246 352H330C350 352 368 364 368 384L344 472C338 492 322 504 304 504H272C254 504 238 492 232 472Z" fill="${COLOR}"/>`,
  },
  "mp-ballot-slash": withSlash(FONT_AWESOME_ICONS["fa-check-to-slot"]),
  "mp-bow-tie": {
    width: 640,
    body:
      `<path d="M256 200L72 104C48 92 24 108 24 136V376C24 404 48 420 72 408L256 312ZM384 200L568 104C592 92 616 108 616 136V376C616 404 592 420 568 408L384 312Z" fill="${COLOR}"/>` +
      `<rect x="280" y="184" width="80" height="144" rx="28" fill="${COLOR}"/>`,
  },
  "mp-cassette": {
    width: 576,
    body:
      `<mask id="window"><rect width="576" height="512" fill="#fff"/><rect x="128" y="160" width="320" height="128" rx="64" fill="#000"/><path d="M144 448L184 376H392L432 448Z" fill="#000"/></mask>` +
      `<rect x="16" y="64" width="544" height="400" rx="48" fill="${COLOR}" mask="url(#window)"/>` +
      `<circle cx="224" cy="224" r="40" fill="${COLOR}"/><circle cx="352" cy="224" r="40" fill="${COLOR}"/>` +
      `<path d="M192 448L216 408H360L384 448Z" fill="${COLOR}"/>`,
  },
  "mp-church-slash": withSlash(FONT_AWESOME_ICONS["fa-church"]),
  "mp-copyleft": {
    width: 512,
    body: `<path transform="matrix(-1 0 0 1 512 0)" fill="${COLOR}" d="${FONT_AWESOME_ICONS["fa-copyright"].path}"/>`,
  },
  "mp-empty-set": {
    width: 512,
    body:
      `<circle cx="256" cy="256" r="172" fill="none" stroke="${COLOR}" stroke-width="56"/>` +
      `<path d="M96 488L416 24" stroke="${COLOR}" stroke-width="56" stroke-linecap="round"/>`,
  },
  "mp-eu-stars": { width: 512, body: EU_STARS },
  "mp-eu-stars-slash": {
    width: 640,
    body:
      `<mask id="slash"><rect width="640" height="512" fill="#fff"/><path d="${SLASH}" stroke="#000" stroke-width="${SLASH_GAP_WIDTH}" stroke-linecap="round"/></mask>` +
      `<g mask="url(#slash)"><g transform="translate(64 0)">${EU_STARS}</g></g>` +
      `<path d="${SLASH}" stroke="${COLOR}" stroke-width="${SLASH_WIDTH}" stroke-linecap="round"/>`,
  },
  "mp-fasces": {
    width: 448,
    body:
      `<mask id="rods"><rect width="448" height="512" fill="#fff"/><path d="M216 40V472M280 40V472" stroke="#000" stroke-width="20"/><path d="M120 128H376M120 384H376" stroke="#000" stroke-width="88"/></mask>` +
      `<rect x="152" y="16" width="192" height="480" rx="32" fill="${COLOR}" mask="url(#rods)"/>` +
      `<rect x="136" y="148" width="224" height="48" rx="16" fill="${COLOR}"/>` +
      `<rect x="136" y="316" width="224" height="48" rx="16" fill="${COLOR}"/>` +
      `<path d="M120 36C56 52 16 96 16 152C16 208 56 252 120 268Z" fill="${COLOR}"/><rect x="112" y="128" width="56" height="48" fill="${COLOR}"/>`,
  },
  "mp-fence": {
    width: 512,
    body:
      `<path d="M24 96L64 48L104 96V480H24ZM152 96L192 48L232 96V480H152ZM280 96L320 48L360 96V480H280ZM408 96L448 48L488 96V480H408Z" fill="${COLOR}"/>` +
      `<rect x="8" y="176" width="496" height="56" rx="16" fill="${COLOR}"/>` +
      `<rect x="8" y="352" width="496" height="56" rx="16" fill="${COLOR}"/>`,
  },
  "mp-gear-slash": withSlash(FONT_AWESOME_ICONS["fa-gear"]),
  "mp-gun-slash": withSlash(FONT_AWESOME_ICONS["fa-gun"]),
  "mp-hammer-sickle": {
    width: 512,
    body:
      `<mask id="hammer"><rect width="512" height="512" fill="#fff"/><path d="M168 176L424 432" stroke="#000" stroke-width="120" stroke-linecap="round"/><path d="M84 248L248 84" stroke="#000" stroke-width="152" stroke-linecap="round"/></mask>` +
      `<g mask="url(#hammer)"><path d="M150 96A180 180 0 1 1 212 414" fill="none" stroke="${COLOR}" stroke-width="60" stroke-linecap="round"/><path d="M212 414L76 476" stroke="${COLOR}" stroke-width="56" stroke-linecap="round"/></g>` +
      `<path d="M168 176L424 432" stroke="${COLOR}" stroke-width="56" stroke-linecap="round"/>` +
      `<path d="M96 236L236 96" stroke="${COLOR}" stroke-width="88" stroke-linecap="round"/>`,
  },
  "mp-lambda-shield": {
    width: 512,
    body:
      `<mask id="lambda"><rect width="512" height="512" fill="#fff"/><path d="M152 388L256 112L360 388" fill="none" stroke="#000" stroke-width="64" stroke-linecap="round" stroke-linejoin="round"/></mask>` +
      `<circle cx="256" cy="256" r="240" fill="${COLOR}" mask="url(#lambda)"/>`,
  },
  "mp-laurel-wreath": {
    width: 512,
    body: toLaurelBranch(-1) + toLaurelBranch(1),
  },
  "mp-music-slash": withSlash(FONT_AWESOME_ICONS["fa-music"]),
  "mp-pyramid": {
    width: 512,
    body:
      `<mask id="layers"><rect width="512" height="512" fill="#fff"/><path d="M0 184H512M0 330H512" stroke="#000" stroke-width="36"/></mask>` +
      `<path d="M228 52C240 30 272 30 284 52L500 440C512 462 498 480 474 480H38C14 480 0 462 12 440Z" fill="${COLOR}" mask="url(#layers)"/>`,
  },
  "mp-rose": {
    width: 448,
    body:
      `<mask id="petals"><rect width="448" height="512" fill="#fff"/><path d="M226 104C196 98 176 122 190 146C206 172 250 164 254 132M150 132C142 196 190 232 240 222C286 212 304 170 290 128" fill="none" stroke="#000" stroke-width="24" stroke-linecap="round"/></mask>` +
      `<circle cx="224" cy="152" r="136" fill="${COLOR}" mask="url(#petals)"/>` +
      `<path d="M224 304V488" stroke="${COLOR}" stroke-width="44" stroke-linecap="round"/>` +
      `<path d="M240 432C258 368 316 340 400 348C388 420 328 452 240 432ZM208 392C190 344 142 320 64 330C76 390 130 416 208 392Z" fill="${COLOR}"/>`,
  },
  "mp-tanit": {
    width: 448,
    body:
      `<circle cx="224" cy="88" r="72" fill="${COLOR}"/>` +
      `<path d="M56 160V200C56 222 74 240 96 240H352C374 240 392 222 392 200V160" fill="none" stroke="${COLOR}" stroke-width="48" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="M206 288C214 274 234 274 242 288L392 472C400 488 390 504 372 504H76C58 504 48 488 56 472Z" fill="${COLOR}"/>`,
  },
  "mp-top-hat": {
    width: 512,
    body:
      `<mask id="band"><rect width="512" height="512" fill="#fff"/><path d="M0 312H512" stroke="#000" stroke-width="32"/></mask>` +
      `<path d="M144 72C144 50 162 32 184 32H328C350 32 368 50 368 72V360H144Z" fill="${COLOR}" mask="url(#band)"/>` +
      `<path d="M16 400C16 384 30 376 48 376H464C482 376 496 384 496 400C496 432 448 464 400 464H112C64 464 16 432 16 400Z" fill="${COLOR}"/>`,
  },
  "mp-torch": {
    width: 384,
    body: `<path d="M192 8C224 56 296 104 296 176C296 236 250 280 192 280C134 280 88 236 88 176C88 136 112 104 136 80C140 120 160 144 176 148C164 96 172 48 192 8ZM64 304H320C334 304 342 320 334 332L292 392H92L50 332C42 320 50 304 64 304ZM128 416H256L228 488C224 500 214 504 200 504H184C170 504 160 500 156 488Z" fill="${COLOR}"/>`,
  },
  "mp-treble-clef": {
    width: 320,
    body:
      `<path d="M136 432C112 476 172 500 190 462C204 432 186 250 176 120C170 50 204 20 226 40C252 64 226 148 160 206C92 264 54 312 70 372C88 436 196 438 222 382C244 332 210 280 160 290C122 298 112 344 138 362" fill="none" stroke="${COLOR}" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<circle cx="144" cy="448" r="34" fill="${COLOR}"/>`,
  },
} as const satisfies Readonly<Record<string, OwnIcon>>;
