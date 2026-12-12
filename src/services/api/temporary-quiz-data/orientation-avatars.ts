import type { AvatarConfig, AvatarValue } from "@/types/avatar";
import type { QuizBundleAvatars } from "@/types/quiz-mock";

// TEMPORARY: the avatars the old quizzes get in place of their generic icons
// (#542), by quiz slug, then by orientation type and Polish name. The bundle
// generator (`toQuizBundle`) writes each as the orientation's avatar string;
// an orientation not named here keeps its image - the logos of parties and
// candidates, real photos, and the names no symbol fits (listed in #542).
// The quizzes that are not official draw their ideologies with icons instead
// (`orientation-icons.ts`); of them only the types of man of test-meskosci
// keep avatars. Read only by the generator's test, which writes the bundles.

const symbol = (name: string): AvatarValue => ({
  kind: "drawing",
  config: { style: "05", symbol: name, preset: "m", parts: {}, colors: {} },
});

// A man of the figure style (01): the parts and colours as drawn, the symbol
// as his badge or, for a piece of clothing, as worn.
const man = (
  badge: string,
  parts: AvatarConfig["parts"],
  colors: AvatarConfig["colors"],
): AvatarValue => ({
  kind: "drawing",
  config: { style: "01", symbol: badge, preset: "m", parts, colors },
});

export const TEMPORARY_ORIENTATION_AVATARS: Record<string, QuizBundleAvatars> =
  {
    "eurowyborczy-2024": {
      IDEOLOGY: {
        "Pro-Euro": symbol("eu"),
        "Anty-Euro": symbol("brokenChain"),
        Federalizm: symbol("nodes"),
        Paneuropeizm: symbol("globe"),
        Eurosceptycyzm: symbol("plflag"),
      },
    },
    "test-meskosci": {
      // The six types of man the quiz ends with.
      PARTY: {
        Simp: man(
          "heart",
          {
            face: "round",
            mouth: "smile",
            hair: "crop",
            glasses: "round",
            top: "sweater",
          },
          { skin: "skin1", hair: "lightBrown", clothing: "lightBlue" },
        ),
        Mizogin: man(
          "chain",
          {
            face: "square",
            mouth: "neutral",
            hair: "slick",
            facialHair: "stubble",
            top: "suit",
            neck: "darkTie",
          },
          { skin: "skin2", hair: "dark", clothing: "black" },
        ),
        Galant: man(
          "bowtie",
          {
            face: "oval",
            mouth: "smile",
            hair: "sidePart",
            facialHair: "moustache",
            top: "suit",
          },
          { skin: "skin3", hair: "brown", clothing: "navy" },
        ),
        Dres: man(
          "fist",
          {
            face: "square",
            mouth: "neutral",
            hair: "buzz",
            facialHair: "stubble",
            top: "tee",
          },
          { skin: "skin2", hair: "dark", clothing: "slate" },
        ),
        Spermiarz: man(
          "flame",
          {
            face: "long",
            mouth: "smile",
            hair: "quiff",
            facialHair: "handlebar",
            top: "openShirt",
          },
          { skin: "skin4", hair: "dark", clothing: "athRed" },
        ),
        Luzak: man(
          "wave",
          {
            face: "oval",
            mouth: "smile",
            hair: "wavy",
            facialHair: "shortBeard",
            top: "overshirt",
          },
          { skin: "skin2", hair: "blonde", clothing: "khaki" },
        ),
      },
    },
    "wyborczy-2023": {
      IDEOLOGY: {
        Liberalizm: symbol("torch"),
        Libertarianizm: symbol("torch"),
        "Konserwatyzmy liberalizm": symbol("scroll"),
        Konserwatyzm: symbol("scroll"),
        Nacjonalizm: symbol("plflag"),
        Socjalliberalizm: symbol("rose"),
        Socjaldemokracja: symbol("ballot"),
        "Gospodarcza prawica": symbol("coin"),
        "Obyczajowa prawica": symbol("eagle"),
        Prawica: symbol("eagle"),
        "Gospodarcza lewica": symbol("people"),
        "Obyczajowa lewica": symbol("rose"),
        Lewica: symbol("rose"),
      },
    },
  };
