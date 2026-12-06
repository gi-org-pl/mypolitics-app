import type { MessageDescriptor } from "@lingui/core";
import { msg } from "@lingui/core/macro";

// The tabs of the part editor in their order, by the `tab` the part and
// colour slots name (AVATAR_PART_SLOTS, AVATAR_COLOR_SLOTS).
export const AVATAR_PART_TABS: readonly {
  id: string;
  label: MessageDescriptor;
}[] = [
  { id: "face", label: msg`Twarz` },
  { id: "skin", label: msg`Skóra` },
  { id: "hair", label: msg`Włosy` },
  { id: "facialHair", label: msg`Zarost` },
  { id: "glasses", label: msg`Okulary` },
  { id: "earrings", label: msg`Kolczyki` },
  { id: "top", label: msg`Ubranie` },
  { id: "neck", label: msg`Szyja` },
];

// The name of each row of a tab: a part slot or a colour slot.
export const AVATAR_SLOT_LABELS: Readonly<Record<string, MessageDescriptor>> = {
  face: msg`Kształt twarzy`,
  mouth: msg`Usta`,
  hair: msg`Fryzura`,
  hairFront: msg`Włosy z przodu`,
  hairBack: msg`Włosy z tyłu`,
  facialHair: msg`Zarost`,
  glasses: msg`Okulary`,
  earrings: msg`Kolczyki`,
  top: msg`Ubranie`,
  neck: msg`Na szyi`,
  "color.skin": msg`Odcień skóry`,
  "color.hair": msg`Kolor włosów`,
  "color.facialHair": msg`Kolor zarostu`,
  "color.clothing": msg`Kolor ubrania`,
  "color.clothingInner": msg`Kolor pod spodem`,
  "color.collar": msg`Kolor kołnierzyka`,
  "color.trim": msg`Kolor wykończenia`,
  "color.neck": msg`Kolor krawata lub muchy`,
  "color.earrings": msg`Kolor kolczyków`,
};

// The name of each part, by its slot and id. An optional part left out is
// named by NO_PART_LABEL.
export const AVATAR_PART_LABELS: Readonly<
  Record<string, Readonly<Record<string, MessageDescriptor>>>
> = {
  face: {
    oval: msg`Owalna`,
    square: msg`Kwadratowa`,
    round: msg`Okrągła`,
    long: msg`Pociągła`,
  },
  mouth: {
    neutral: msg`Neutralne`,
    smile: msg`Uśmiech`,
    lips: msg`Pomalowane`,
  },
  hair: {
    crop: msg`Krótkie`,
    sidePart: msg`Z przedziałkiem`,
    quiff: msg`Z czubem`,
    buzz: msg`Na jeża`,
    slick: msg`Zaczesane do tyłu`,
    receding: msg`Z zakolami`,
    wavy: msg`Falowane`,
  },
  hairFront: {
    swept: msg`Zaczesane na bok`,
    fringe: msg`Grzywka`,
    part: msg`Przedziałek`,
    cap: msg`Gładko ułożone`,
    pixie: msg`Pixie`,
  },
  hairBack: {
    bob: msg`Bob`,
    long: msg`Długie`,
    wavy: msg`Falowane`,
    ponytail: msg`Kucyk`,
    bun: msg`Kok`,
    pixie: msg`Pixie`,
  },
  facialHair: {
    stubble: msg`Kilkudniowy`,
    beard: msg`Broda`,
    shortBeard: msg`Krótka broda`,
    moustache: msg`Wąsy`,
    handlebar: msg`Podkręcone wąsy`,
  },
  glasses: { rect: msg`Prostokątne`, round: msg`Okrągłe` },
  earrings: { stud: msg`Wkręty`, drop: msg`Wiszące` },
  top: {
    tee: msg`T-shirt`,
    vtee: msg`T-shirt w serek`,
    shirt: msg`Koszula`,
    openShirt: msg`Rozpięta koszula`,
    polo: msg`Polo`,
    sweater: msg`Sweter`,
    suit: msg`Garnitur`,
    blazer: msg`Marynarka`,
    scoop: msg`Bluzka z dekoltem`,
    folk: msg`Strój ludowy`,
    gingham: msg`Koszula w kratkę`,
    uniform: msg`Mundur`,
    overshirt: msg`Koszula wierzchnia`,
  },
  neck: {
    tie: msg`Krawat`,
    stripedTie: msg`Krawat w paski`,
    darkTie: msg`Ciemny krawat`,
    bowtie: msg`Mucha`,
  },
};

export const NO_PART_LABEL = msg`Brak`;

// The option of a colour the preset does not set: no colour of its own, the
// part's default.
export const DEFAULT_SWATCH = "default";

export const DEFAULT_SWATCH_LABEL = msg`Bez własnego koloru`;

// The name of each swatch, by its id.
export const AVATAR_SWATCH_LABELS: Readonly<Record<string, MessageDescriptor>> =
  {
    skin1: msg`Najjaśniejszy`,
    skin2: msg`Jasny`,
    skin3: msg`Średni`,
    skin4: msg`Ciemniejszy`,
    skin5: msg`Najciemniejszy`,
    platinum: msg`Platynowy`,
    blonde: msg`Blond`,
    darkBlonde: msg`Ciemny blond`,
    lightBrown: msg`Jasnobrązowy`,
    brown: msg`Brązowy`,
    dark: msg`Ciemny`,
    salt: msg`Szpakowaty`,
    grey: msg`Siwy`,
    white: msg`Biały`,
    cream: msg`Kremowy`,
    beige: msg`Beżowy`,
    sand: msg`Piaskowy`,
    khaki: msg`Khaki`,
    khakiDark: msg`Ciemne khaki`,
    olive: msg`Oliwkowy`,
    oliveDark: msg`Ciemnooliwkowy`,
    greenTee: msg`Zielony`,
    lightBlue: msg`Błękitny`,
    blueTee: msg`Niebieski`,
    navy: msg`Granatowy`,
    slate: msg`Grafitowy`,
    black: msg`Czarny`,
    dash: msg`Jasnoszary`,
    yellow: msg`Żółty`,
    gold: msg`Złoty`,
    turquoise: msg`Turkusowy`,
    athRed: msg`Czerwony`,
  };

// The head: the name of the look on the left, the presets and the random
// action on the right.
export const PARTS_HEAD_CLASS_NAME = "flex w-full flex-wrap items-center gap-2";

// The random action: the outlined pill of the editor's other actions, 36 px
// tall.
export const RANDOM_BUTTON_CLASS_NAME =
  "flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-gi-light-gray-dark bg-white px-3 text-sm leading-4.5 font-bold text-gi-primary hover:bg-gi-ash";

// The tabs as pills in rows, 6 px apart, each as wide as its name: the pill
// look of the app's other tab lists (src/constants/tabs.ts) at the size of
// the design's part chips - 32 px tall, 14 px type.
export const PART_TABS_CLASS_NAME =
  "flex! w-full! flex-wrap gap-1.5 [&>[role=tab]]:whitespace-nowrap [&>[role=tab]]:rounded-full [&>[role=tab]]:border [&>[role=tab]]:border-gi-primary/10 [&>[role=tab]]:px-3 [&>[role=tab]]:py-1.5 [&>[role=tab]]:text-sm [&>[role=tab]]:leading-4.5 [&>[role=tab][aria-selected=false]:hover]:bg-gi-ash";

// A row of thumbnails, 8 px apart, wrapping.
export const THUMBNAILS_CLASS_NAME = "flex w-full flex-wrap gap-2";

// A thumbnail: the 48 px avatar in a 56 px ring. The radio inside it is
// hidden, so the thumbnail shows the keyboard focus for it.
export const THUMBNAIL_CLASS_NAME =
  "flex size-14 shrink-0 cursor-pointer items-center justify-center rounded-full has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-gi-primary";

// The chosen one has a 2 px dark ring, the others a 1 px light one.
export const CHOSEN_THUMBNAIL_CLASS_NAME = "border-2 border-gi-primary";

export const OTHER_THUMBNAIL_CLASS_NAME =
  "border border-gi-dark-ash hover:bg-gi-ash";

// A row of swatches, 4 px apart, wrapping.
export const SWATCHES_CLASS_NAME = "flex w-full flex-wrap gap-1";

// A swatch: a 24 px dot of the colour in a 32 px ring, drawn only round the
// chosen one. A white swatch has a light edge so it shows on white.
export const SWATCH_CLASS_NAME =
  "flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-gi-primary";

export const CHOSEN_SWATCH_CLASS_NAME = "border-gi-primary";

export const OTHER_SWATCH_CLASS_NAME = "border-transparent";

// No colour of its own: an empty dot with a dashed edge.
export const DEFAULT_SWATCH_DOT_CLASS_NAME =
  "size-6 rounded-full border-2 border-dashed border-gi-primary/40 bg-white";

export const SWATCH_DOT_CLASS_NAME =
  "size-6 rounded-full bg-(--swatch) ring-1 ring-gi-primary/10 forced-colors:border forced-colors:border-[CanvasText]";

// M / K: two 40 px segments of the shared segmented track.
export const PRESET_CHOICE_CLASS_NAME = "w-21 shrink-0";

// Athena's Tabs names a tab "tab-<value>": the tabs of the part editor take
// this prefix so their ids differ from any other tab of the page.
export const TAB_VALUE_PREFIX = "avatar-part-";

// A row of swatches with its name above it, 6 px apart.
export const SWATCH_ROW_CLASS_NAME = "flex w-full flex-col gap-1.5";

export const SWATCH_NAME_CLASS_NAME =
  "text-sm leading-4.5 font-bold text-gi-primary/70";
