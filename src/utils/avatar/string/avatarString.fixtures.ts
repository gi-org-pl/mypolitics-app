import type { AvatarConfig } from "@/types/avatar";

// The examples of the specification ("Orientation image and avatar"), as
// strings and as the avatars they describe.
export const SOCIALIST: AvatarConfig = {
  style: "01",
  symbol: "rose",
  preset: "m",
  parts: {
    face: "square",
    mouth: "neutral",
    hair: "sidePart",
    facialHair: "beard",
    top: "suit",
    neck: "tie",
  },
  colors: { skin: "skin3", hair: "brown", clothing: "beige", neck: "black" },
};

export const EVERY_SLOT: AvatarConfig = {
  style: "01",
  symbol: "eagle",
  preset: "f",
  parts: {
    face: "oval",
    mouth: "lips",
    hairFront: "cap",
    hairBack: "bun",
    glasses: "round",
    earrings: "drop",
    top: "uniform",
    neck: "bowtie",
  },
  colors: {
    skin: "skin1",
    hair: "platinum",
    clothing: "olive",
    clothingInner: "white",
    collar: "oliveDark",
    trim: "gold",
    neck: "athRed",
    earrings: "turquoise",
  },
};

export const AVATAR_STRING_EXAMPLES = {
  flag: "1;1;1:1f1f5-1f1f1",
  farmer: "1;1;1:1f469-1f3fd-200d-1f33e",
  rose: "1;3;1:1",
  socialist: "1;2;3:1;4:2;5:1;6:2;9:2;12:7;13:1;14:3;15:5;17:3;21:14",
  silhouette: "1;2;1:2;3:1;4:2;6:2;9:2",
  everySlot:
    "1;2;2:2;3:15;5:3;7:4;8:5;10:2;11:2;12:12;13:4;14:1;15:1;17:7;18:1;19:8;20:17;21:19;22:18",
  futureKind: "1;4;1:4e-4b;2:2",
} as const;
