import type { AvatarConfig } from "@/types/avatar";

// Test data: the avatars of the editor's V8 design (the orientations of the
// sample quiz in each style, and every part thumbnail), each as the config
// and colour it shows and the SHA-256 of its SVG as V8 has it, with the ids
// of its clip paths numbered in order. Generated from the V8 previews.
export const V8_PREVIEWS: readonly {
  name: string;
  color: string;
  config: AvatarConfig;
  sha256: string;
}[] = [
  {
    name: "rowerzysta/01",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "521ef54d55c5366d1fadf102885ab7536e956871e1f1aa190b614244b47eed4d",
  },
  {
    name: "rowerzysta/04",
    color: "#2a9d8f",
    config: {
      style: "04",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "5765e98e35af49b2e9fffd6ca0092e69e587ec13547a333273c46f6e27807ac8",
  },
  {
    name: "rowerzysta/05",
    color: "#2a9d8f",
    config: {
      style: "05",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "895c1f9ec2870404e80874d60798be51750d666da734b1dbd8c70f320f26b0d8",
  },
  {
    name: "rowerzysta/01-m",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "521ef54d55c5366d1fadf102885ab7536e956871e1f1aa190b614244b47eed4d",
  },
  {
    name: "rowerzysta/01-f",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "f",
      parts: {
        face: "oval",
        mouth: "smile",
        hairFront: "pixie",
        hairBack: "pixie",
        top: "tee",
      },
      colors: {
        skin: "skin3",
        hair: "brown",
        clothing: "greenTee",
      },
    },
    sha256: "94bdd6892a3c541bdf75b693f9c910fcda41d60fc0df7b88ac4fd0851d7afdbf",
  },
  {
    name: "europejczyk/01",
    color: "#3f7fbf",
    config: {
      style: "01",
      symbol: "eu",
      preset: "f",
      parts: {
        face: "oval",
        mouth: "smile",
        hairFront: "pixie",
        hairBack: "pixie",
        top: "tee",
      },
      colors: {
        skin: "skin3",
        hair: "brown",
        clothing: "greenTee",
      },
    },
    sha256: "ca65e5c1b8b5ba213816fd9bf8308f0ef046dca06b947872b2b9accb6cc3723f",
  },
  {
    name: "europejczyk/04",
    color: "#3f7fbf",
    config: {
      style: "04",
      symbol: "eu",
      preset: "f",
      parts: {
        face: "oval",
        mouth: "smile",
        hairFront: "pixie",
        hairBack: "pixie",
        top: "tee",
      },
      colors: {
        skin: "skin3",
        hair: "brown",
        clothing: "greenTee",
      },
    },
    sha256: "2188c0edaea80012df62ccc6ffdc35f3b5defe387691dd651d205dbc923d79c0",
  },
  {
    name: "europejczyk/05",
    color: "#3f7fbf",
    config: {
      style: "05",
      symbol: "eu",
      preset: "f",
      parts: {
        face: "oval",
        mouth: "smile",
        hairFront: "pixie",
        hairBack: "pixie",
        top: "tee",
      },
      colors: {
        skin: "skin3",
        hair: "brown",
        clothing: "greenTee",
      },
    },
    sha256: "37adc2a23b693ff6ce347e3e21b083f074025075c94879683023fc0c05e921e5",
  },
  {
    name: "europejczyk/01-m",
    color: "#3f7fbf",
    config: {
      style: "01",
      symbol: "eu",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "314fe0379a62d1b5515dbe4ad678e56065818540a115040dfa617696cd8e5092",
  },
  {
    name: "europejczyk/01-f",
    color: "#3f7fbf",
    config: {
      style: "01",
      symbol: "eu",
      preset: "f",
      parts: {
        face: "oval",
        mouth: "smile",
        hairFront: "pixie",
        hairBack: "pixie",
        top: "tee",
      },
      colors: {
        skin: "skin3",
        hair: "brown",
        clothing: "greenTee",
      },
    },
    sha256: "ca65e5c1b8b5ba213816fd9bf8308f0ef046dca06b947872b2b9accb6cc3723f",
  },
  {
    name: "podatki/01",
    color: "#4c75b2",
    config: {
      style: "01",
      symbol: "coin",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "83bd862022927ee1d02a2059a1ae9c76eb83d582e4ff901db035a8623da6f55c",
  },
  {
    name: "podatki/04",
    color: "#4c75b2",
    config: {
      style: "04",
      symbol: "coin",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "b24d7ae4e968f801b1e1db210766653dd859e1232d120f082c3ff2c5f05cfcab",
  },
  {
    name: "podatki/05",
    color: "#4c75b2",
    config: {
      style: "05",
      symbol: "coin",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "e2a9da2921d30fa3fc41b161d4fae733f8163d9e171a7fac4cf26793dc51b588",
  },
  {
    name: "podatki/01-m",
    color: "#4c75b2",
    config: {
      style: "01",
      symbol: "coin",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "83bd862022927ee1d02a2059a1ae9c76eb83d582e4ff901db035a8623da6f55c",
  },
  {
    name: "podatki/01-f",
    color: "#4c75b2",
    config: {
      style: "01",
      symbol: "coin",
      preset: "f",
      parts: {
        face: "oval",
        mouth: "smile",
        hairFront: "pixie",
        hairBack: "pixie",
        top: "tee",
      },
      colors: {
        skin: "skin3",
        hair: "brown",
        clothing: "greenTee",
      },
    },
    sha256: "fd5e1801e6a544c14e29e31728897aece94cf9b999547203f97b6e55e073bbc6",
  },
  {
    name: "part/face/oval",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "521ef54d55c5366d1fadf102885ab7536e956871e1f1aa190b614244b47eed4d",
  },
  {
    name: "part/face/square",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "square",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "14bfa70a8d32a6ad9e52e0fea43d510de2170eea330e5d7c243b3c38eac2150b",
  },
  {
    name: "part/face/round",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "round",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "b0d37adf644c36f48e06578e66bcf687e0a3a166107832896c504ff69a90cc39",
  },
  {
    name: "part/face/long",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "long",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "0f9fded7d1729957459fb4c8bb159085739aa04652bd4fe8b1f35c3957eae7f1",
  },
  {
    name: "part/skin/0",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin1",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "fde33021b10da54e5b01786f98eab7760478117ec4779834cb5e481622f34907",
  },
  {
    name: "part/skin/1",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "521ef54d55c5366d1fadf102885ab7536e956871e1f1aa190b614244b47eed4d",
  },
  {
    name: "part/skin/2",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin3",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "1d1d5c8f2c48aa98abd073440b853f9d6a0ccc6ae33ca59ac007c181d4322000",
  },
  {
    name: "part/skin/3",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin4",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "4f6616b48a7284565e787574524329f3668c2af3527c000182e02551db37b198",
  },
  {
    name: "part/skin/4",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin5",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "1dcc6315ea320d98bd209a5af5d1d86ccb59fa42282e445f2d3e7f3744f9cc57",
  },
  {
    name: "part/hairM/crop",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "521ef54d55c5366d1fadf102885ab7536e956871e1f1aa190b614244b47eed4d",
  },
  {
    name: "part/hairM/sidePart",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "sidePart",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "af73395fb11ebd09935ce164d3bd2d1a85149c0b939e396e740936c130e83b93",
  },
  {
    name: "part/hairM/quiff",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "quiff",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "9f9c2540cba20a4cb3951f72efa5a08d981592f602b2c47c640ccb60fbd032ac",
  },
  {
    name: "part/hairM/buzz",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "buzz",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "07696372afe125acfcaac4f7fdb9f28a55729c35d6054320aa6df1c865c2bd04",
  },
  {
    name: "part/hairM/slick",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "slick",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "7f5c12815deac6ad642899f5bb20a957a6deb3714ee3f00a858ee084fca7f88c",
  },
  {
    name: "part/hairM/receding",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "receding",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "6ddb8b0d81d5229465315b977c4a0cff67b8b27df9b01ff1c6ee38a463473de3",
  },
  {
    name: "part/hairM/wavy",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "wavy",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "3a76a96dc704011514e60bace8b1aabced953b1c9995311e4d43ae909bd69f0f",
  },
  {
    name: "part/hairF/bob",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "f",
      parts: {
        face: "oval",
        mouth: "smile",
        hairFront: "swept",
        hairBack: "bob",
        top: "tee",
      },
      colors: {
        skin: "skin3",
        hair: "brown",
        clothing: "greenTee",
      },
    },
    sha256: "01571a2fdf7ae0b048867505917115c967c464fc47f0e83774ae93121724a577",
  },
  {
    name: "part/hairF/long",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "f",
      parts: {
        face: "oval",
        mouth: "smile",
        hairFront: "swept",
        hairBack: "long",
        top: "tee",
      },
      colors: {
        skin: "skin3",
        hair: "brown",
        clothing: "greenTee",
      },
    },
    sha256: "c24f2b5f641f2b546e80dbc61c540550fa1ed8aff17004f9fc1cc23bb703ccd1",
  },
  {
    name: "part/hairF/wavy",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "f",
      parts: {
        face: "oval",
        mouth: "smile",
        hairFront: "swept",
        hairBack: "wavy",
        top: "tee",
      },
      colors: {
        skin: "skin3",
        hair: "brown",
        clothing: "greenTee",
      },
    },
    sha256: "cc6ca1d7da1091aa8fa43ef23be49f191b47899dfa7863605e14eeb7dbc25260",
  },
  {
    name: "part/hairF/ponytail",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "f",
      parts: {
        face: "oval",
        mouth: "smile",
        hairFront: "swept",
        hairBack: "ponytail",
        top: "tee",
      },
      colors: {
        skin: "skin3",
        hair: "brown",
        clothing: "greenTee",
      },
    },
    sha256: "69388d6077713ed6b80b68d101943312ef538620f383893c9c20a8bffc00b865",
  },
  {
    name: "part/hairF/bun",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "f",
      parts: {
        face: "oval",
        mouth: "smile",
        hairFront: "swept",
        hairBack: "bun",
        top: "tee",
      },
      colors: {
        skin: "skin3",
        hair: "brown",
        clothing: "greenTee",
      },
    },
    sha256: "e6a38ed540b710d8984886cb1447e81200921982f52ed78eb506f3715e8ec5d5",
  },
  {
    name: "part/hairF/pixie",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "f",
      parts: {
        face: "oval",
        mouth: "smile",
        hairFront: "pixie",
        hairBack: "pixie",
        top: "tee",
      },
      colors: {
        skin: "skin3",
        hair: "brown",
        clothing: "greenTee",
      },
    },
    sha256: "94bdd6892a3c541bdf75b693f9c910fcda41d60fc0df7b88ac4fd0851d7afdbf",
  },
  {
    name: "part/hairColor/platinum",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "platinum",
        clothing: "greenTee",
      },
    },
    sha256: "c766db04cd71987163f9624f9ff291a0fd197ce7e538366737baf49f2138a80c",
  },
  {
    name: "part/hairColor/blonde",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "blonde",
        clothing: "greenTee",
      },
    },
    sha256: "ed1511970a2b6c77434a6a1cd4976d68e35897f1fa845f6932afda0251754cbd",
  },
  {
    name: "part/hairColor/darkBlonde",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "521ef54d55c5366d1fadf102885ab7536e956871e1f1aa190b614244b47eed4d",
  },
  {
    name: "part/hairColor/lightBrown",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "lightBrown",
        clothing: "greenTee",
      },
    },
    sha256: "5997917b00fe3c95caa5fda6265e17d2a73d4427f084f4a07616686f9812ad63",
  },
  {
    name: "part/hairColor/brown",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "brown",
        clothing: "greenTee",
      },
    },
    sha256: "127e567e5ba12591bfde7caa0f018027ee12664e68c26fd0e2f0dbbb61e7e3cf",
  },
  {
    name: "part/hairColor/dark",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "dark",
        clothing: "greenTee",
      },
    },
    sha256: "fafa37b7467742e396cae7a85b74a486f0ebe99e35f1a216dc5c6b58a1dd6ffd",
  },
  {
    name: "part/hairColor/salt",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "salt",
        clothing: "greenTee",
      },
    },
    sha256: "9c777b9190e104e726e8cf6b97ca5268c066284c882d7db997ab191d1a76fb8d",
  },
  {
    name: "part/hairColor/grey",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "grey",
        clothing: "greenTee",
      },
    },
    sha256: "6c3a522443f28d7dc95d937700d59d586e2bea1f1d12c26444f64940830a7816",
  },
  {
    name: "part/facial/none",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "5dc944acd5cc84bb930b42fca04b53d99be21c65fa65e45fd21b71961f7a919f",
  },
  {
    name: "part/facial/stubble",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "521ef54d55c5366d1fadf102885ab7536e956871e1f1aa190b614244b47eed4d",
  },
  {
    name: "part/facial/beard",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "beard",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "5ead721ea260e1982ef69de5368bb6055d797ff5bc7d3569364c9ad5a364128f",
  },
  {
    name: "part/facial/shortBeard",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "shortBeard",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "972a1a2c9bd8a056b16017b3414bede3f3b24cfa7ec837b0754e1ba10e503209",
  },
  {
    name: "part/facial/moustache",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "moustache",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "9b79252ec4fe0b7476727d4e7f7850a6d5e017aa00c4b3fb2fb185c66f042d9a",
  },
  {
    name: "part/facial/handlebar",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "handlebar",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "71ae495210a9ae6f49f6a38a5d4a48f599ffaa5abc2ee4fb64eb5a97205e686b",
  },
  {
    name: "part/glasses/none",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "521ef54d55c5366d1fadf102885ab7536e956871e1f1aa190b614244b47eed4d",
  },
  {
    name: "part/glasses/rect",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
        glasses: "rect",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "199a61db6d0cb632f7aebfc5de00be533b6ef818e7b34aa7c50dacd9f0ada772",
  },
  {
    name: "part/glasses/round",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
        glasses: "round",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "95eaa62ab93ac53eb569a132ef84142854104b1f8954ecb92c99914a4bc806dc",
  },
  {
    name: "part/earrings/none",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "521ef54d55c5366d1fadf102885ab7536e956871e1f1aa190b614244b47eed4d",
  },
  {
    name: "part/earrings/stud",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
        earrings: "stud",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
        earrings: "gold",
      },
    },
    sha256: "4f8fe4c07c3a867e49ce310048559b33c0abb7d828715169dc746fe9a2aef083",
  },
  {
    name: "part/earrings/drop",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
        earrings: "drop",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
        earrings: "gold",
      },
    },
    sha256: "80d4821abb9e8b6e2073c22a3ef6e4d4118b4ea889b6d7f7f5799ff7a11e6d3b",
  },
  {
    name: "part/top/tee",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
        clothingInner: "white",
      },
    },
    sha256: "521ef54d55c5366d1fadf102885ab7536e956871e1f1aa190b614244b47eed4d",
  },
  {
    name: "part/top/vtee",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "vtee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
        clothingInner: "white",
      },
    },
    sha256: "789b2cf3ba49631dfa2e5c61a812254073d681a71af0edf57be1124ec4866fe4",
  },
  {
    name: "part/top/shirt",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "shirt",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
        clothingInner: "white",
      },
    },
    sha256: "cc96886d61554f83571cc0efdef85a6b03ac1e9a1020005479505f70e6cd2d5e",
  },
  {
    name: "part/top/polo",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "polo",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
        clothingInner: "white",
      },
    },
    sha256: "54cf5be1fe3071beda2f1eab9bbe049c9afe6710072d16df5cb90323fc244a9e",
  },
  {
    name: "part/top/sweater",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "sweater",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
        clothingInner: "white",
      },
    },
    sha256: "fc456187121c6afd2559d6e46841833b1a45c6ba07cbc8bf861543ebfc96206e",
  },
  {
    name: "part/top/suit",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "suit",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "navy",
        clothingInner: "white",
      },
    },
    sha256: "29f32ab8bc65ae6dc8deaa37a9155e3deea1b2ca9e454f500fa0e535b3f7b497",
  },
  {
    name: "part/top/blazer",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "blazer",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "navy",
        clothingInner: "white",
      },
    },
    sha256: "189f44da53567463dfd752db2b3fcb07af1d46810b27bd692848933edb1e9f9e",
  },
  {
    name: "part/top/overshirt",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "overshirt",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
        clothingInner: "white",
      },
    },
    sha256: "c53ebd4c81963a3d978d5ab13c703cc44e2e7c4e0cffeefb42d102b367e32e0f",
  },
  {
    name: "part/top/scoop",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "scoop",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
        clothingInner: "white",
      },
    },
    sha256: "dfeb8d1fa1e5d5191073d6a8a96d93a9ef6f2efc225ec28c83a1d56911cb51a2",
  },
  {
    name: "part/top/folk",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "folk",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
        clothingInner: "white",
      },
    },
    sha256: "a13890ea1f7d6e87a80d2328cc7a52fa6a8a24479d3187fde84b679ce2eff7cc",
  },
  {
    name: "part/neck/none",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "shirt",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "white",
      },
    },
    sha256: "723622c71fd2636f0fefb175a53759ec52e99de557ae2ece73ede71eeb63d68c",
  },
  {
    name: "part/neck/tie",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "shirt",
        neck: "tie",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "white",
        neck: "black",
      },
    },
    sha256: "578be49010cd5293d9dfdb102861e647989a9105c3e9cab583fb16e638073f6f",
  },
  {
    name: "part/neck/stripedTie",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "shirt",
        neck: "stripedTie",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "white",
        neck: "black",
      },
    },
    sha256: "3a14abf1ec71d5a8bf691f29e1f9f1c7d318a5c1e2b56b45fee47aa28dfb1213",
  },
  {
    name: "part/neck/darkTie",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "shirt",
        neck: "darkTie",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "white",
        neck: "black",
      },
    },
    sha256: "ffab920426ee07d809ecb47b19d80b894fa30a59068c43f140229d95e0880119",
  },
  {
    name: "part/neck/bowtie",
    color: "#2a9d8f",
    config: {
      style: "01",
      symbol: "bicycle",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "shirt",
        neck: "bowtie",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "white",
        neck: "black",
      },
    },
    sha256: "e2a12c00e9371dbb1a53f4bd23e288933ac8105c44c91344a50d5fc9c27678bf",
  },
  {
    name: "part04/face/oval",
    color: "#3f7fbf",
    config: {
      style: "04",
      symbol: "eu",
      preset: "f",
      parts: {
        face: "oval",
        mouth: "smile",
        hairFront: "pixie",
        hairBack: "pixie",
        top: "tee",
      },
      colors: {
        skin: "skin3",
        hair: "brown",
        clothing: "greenTee",
      },
    },
    sha256: "2188c0edaea80012df62ccc6ffdc35f3b5defe387691dd651d205dbc923d79c0",
  },
  {
    name: "part04/face/square",
    color: "#3f7fbf",
    config: {
      style: "04",
      symbol: "eu",
      preset: "f",
      parts: {
        face: "square",
        mouth: "smile",
        hairFront: "pixie",
        hairBack: "pixie",
        top: "tee",
      },
      colors: {
        skin: "skin3",
        hair: "brown",
        clothing: "greenTee",
      },
    },
    sha256: "5c952f2a486c8089b63fd696cc0194871f9b4f808fe779b98fcdb0ff0e6c9f4e",
  },
  {
    name: "part04/face/round",
    color: "#3f7fbf",
    config: {
      style: "04",
      symbol: "eu",
      preset: "f",
      parts: {
        face: "round",
        mouth: "smile",
        hairFront: "pixie",
        hairBack: "pixie",
        top: "tee",
      },
      colors: {
        skin: "skin3",
        hair: "brown",
        clothing: "greenTee",
      },
    },
    sha256: "99f12ac289fe2416e46f5811b8faed65c3ad01a7275ce752d144031393c42ad6",
  },
  {
    name: "part04/face/long",
    color: "#3f7fbf",
    config: {
      style: "04",
      symbol: "eu",
      preset: "f",
      parts: {
        face: "long",
        mouth: "smile",
        hairFront: "pixie",
        hairBack: "pixie",
        top: "tee",
      },
      colors: {
        skin: "skin3",
        hair: "brown",
        clothing: "greenTee",
      },
    },
    sha256: "a7b48b411fc38aa1c721ae514a081387eabd56f3f6e88297ef19a8cd106404fc",
  },
  {
    name: "part04/hairF/bob",
    color: "#3f7fbf",
    config: {
      style: "04",
      symbol: "eu",
      preset: "f",
      parts: {
        face: "oval",
        mouth: "smile",
        hairFront: "swept",
        hairBack: "bob",
        top: "tee",
      },
      colors: {
        skin: "skin3",
        hair: "brown",
        clothing: "greenTee",
      },
    },
    sha256: "d3c459d7b4863beaa4e03531f7638a94f80509285973dd1e7311fd544bac57da",
  },
  {
    name: "part04/hairF/long",
    color: "#3f7fbf",
    config: {
      style: "04",
      symbol: "eu",
      preset: "f",
      parts: {
        face: "oval",
        mouth: "smile",
        hairFront: "swept",
        hairBack: "long",
        top: "tee",
      },
      colors: {
        skin: "skin3",
        hair: "brown",
        clothing: "greenTee",
      },
    },
    sha256: "b70d8be1c9c98f04809725c357fd31283a08a05626c90125e4fb694f918ed280",
  },
  {
    name: "part04/hairF/wavy",
    color: "#3f7fbf",
    config: {
      style: "04",
      symbol: "eu",
      preset: "f",
      parts: {
        face: "oval",
        mouth: "smile",
        hairFront: "swept",
        hairBack: "wavy",
        top: "tee",
      },
      colors: {
        skin: "skin3",
        hair: "brown",
        clothing: "greenTee",
      },
    },
    sha256: "78856d88887a8cd71a360b4933cc5bc1788fc76ca282047d2a99c3a23a699c14",
  },
  {
    name: "part04/hairF/ponytail",
    color: "#3f7fbf",
    config: {
      style: "04",
      symbol: "eu",
      preset: "f",
      parts: {
        face: "oval",
        mouth: "smile",
        hairFront: "swept",
        hairBack: "ponytail",
        top: "tee",
      },
      colors: {
        skin: "skin3",
        hair: "brown",
        clothing: "greenTee",
      },
    },
    sha256: "cf44db5347ee535167bfe9e78bbac0e692b377d934b7fb506b02c03627d8e0c3",
  },
  {
    name: "part04/hairF/bun",
    color: "#3f7fbf",
    config: {
      style: "04",
      symbol: "eu",
      preset: "f",
      parts: {
        face: "oval",
        mouth: "smile",
        hairFront: "swept",
        hairBack: "bun",
        top: "tee",
      },
      colors: {
        skin: "skin3",
        hair: "brown",
        clothing: "greenTee",
      },
    },
    sha256: "923f58ca7a54315a6aabac04c4152d4384a3c2c19cf016063f780519e667e809",
  },
  {
    name: "part04/hairF/pixie",
    color: "#3f7fbf",
    config: {
      style: "04",
      symbol: "eu",
      preset: "f",
      parts: {
        face: "oval",
        mouth: "smile",
        hairFront: "pixie",
        hairBack: "pixie",
        top: "tee",
      },
      colors: {
        skin: "skin3",
        hair: "brown",
        clothing: "greenTee",
      },
    },
    sha256: "2188c0edaea80012df62ccc6ffdc35f3b5defe387691dd651d205dbc923d79c0",
  },
  {
    name: "part04/hairM/crop",
    color: "#3f7fbf",
    config: {
      style: "04",
      symbol: "eu",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "059dbe7348ec77b7d5fc06b413fdff149a813701633d5d4c5fcae4d87fded09f",
  },
  {
    name: "part04/hairM/sidePart",
    color: "#3f7fbf",
    config: {
      style: "04",
      symbol: "eu",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "sidePart",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "81503fcb070429b0ea354b22c988c706eac4b80c3dbc10bf235358eb115700a5",
  },
  {
    name: "part04/hairM/quiff",
    color: "#3f7fbf",
    config: {
      style: "04",
      symbol: "eu",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "quiff",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "0b8a0364ff62e5985b9cc5a668349483b4428eb146771ee50f3d1768b33a9123",
  },
  {
    name: "part04/hairM/buzz",
    color: "#3f7fbf",
    config: {
      style: "04",
      symbol: "eu",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "buzz",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "7c03687508aae80bb76be48dfa36b2b540edd5b4c23a3b9d08cac97f02f02f1c",
  },
  {
    name: "part04/hairM/slick",
    color: "#3f7fbf",
    config: {
      style: "04",
      symbol: "eu",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "slick",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "cf354c43c0e710c49744ff098a95b1455c8ec2a2986c588c665ed9c0bc3a0c30",
  },
  {
    name: "part04/hairM/receding",
    color: "#3f7fbf",
    config: {
      style: "04",
      symbol: "eu",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "receding",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "d367ac088058d6cc4bffa09b6428fb051e5c2c8412eee0cdd7bd7816858038c4",
  },
  {
    name: "part04/hairM/wavy",
    color: "#3f7fbf",
    config: {
      style: "04",
      symbol: "eu",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "wavy",
        facialHair: "stubble",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "97a39c47fd1b22bfdb18ae00a49cb3d0aef956abf64c0429730232288f106cbd",
  },
  {
    name: "part04/facial/none",
    color: "#3f7fbf",
    config: {
      style: "04",
      symbol: "eu",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "059dbe7348ec77b7d5fc06b413fdff149a813701633d5d4c5fcae4d87fded09f",
  },
  {
    name: "part04/facial/beard",
    color: "#3f7fbf",
    config: {
      style: "04",
      symbol: "eu",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "beard",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "e4c3e8cfc4681adf59d0eccb85a0891d75d08881615d8c40d23b079ccb9d2f16",
  },
  {
    name: "part04/facial/shortBeard",
    color: "#3f7fbf",
    config: {
      style: "04",
      symbol: "eu",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "shortBeard",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "50e464c0a8a22322081b65ad560c54456b0a04a89444ddd6537faeb1ed19b3fb",
  },
  {
    name: "part04/facial/moustache",
    color: "#3f7fbf",
    config: {
      style: "04",
      symbol: "eu",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "moustache",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "b771ba0a83f6c342f14cd9afc34d6918de5602208f3d1a17671a0f50f67de99a",
  },
  {
    name: "part04/facial/handlebar",
    color: "#3f7fbf",
    config: {
      style: "04",
      symbol: "eu",
      preset: "m",
      parts: {
        face: "oval",
        mouth: "smile",
        hair: "crop",
        facialHair: "handlebar",
        top: "tee",
      },
      colors: {
        skin: "skin2",
        hair: "darkBlonde",
        clothing: "greenTee",
      },
    },
    sha256: "6b9a66e53d8a7124b2bb633b9fe94f22f09a5629549c045f35858d2682a7e9c8",
  },
];

// Test data: the approved avatar system's identities (see
// avatarIdentities.fixtures.ts) in styles 01, 04 and 05, by "slug/style", as
// the SHA-256 of their SVG with numbered ids. Generated from the system.
export const AVATAR_SYSTEM_PREVIEWS: Readonly<Record<string, string>> = {
  "miedzynarodowy-socjalista-m/01":
    "cf264612b86c6c01e82a3164f6230557907eb16ccc98120a9ede9546e86c1643",
  "miedzynarodowy-socjalista-m/04":
    "834bb3a67d336a0a7c12d5b6a971f72f94753e05e4f12d7c6872984d74afc02f",
  "miedzynarodowy-socjalista-m/05":
    "f36d919eb3150822dcd91c44d45d4338debe4ca2e9969a8fbaa5a47ca8ef9f7d",
  "miedzynarodowy-socjalista-f/01":
    "0ee40b4fa319ff61de894b4d9db8a7a8e4b4e56a0326fe047e9bfe460dffc3a8",
  "miedzynarodowy-socjalista-f/04":
    "5ba278963047119f4b210f2d8df0923e759d8ac1828cc64e712078746ad7fcaa",
  "miedzynarodowy-socjalista-f/05":
    "f36d919eb3150822dcd91c44d45d4338debe4ca2e9969a8fbaa5a47ca8ef9f7d",
  "zielony-postepowiec-m/01":
    "ee8f6609014f64e2bbc54c4b495b7cf407fbc29cc311013bfce81935c12cb795",
  "zielony-postepowiec-m/04":
    "4e40c5cf18074675ab5947ff8e5515ff03114a20122ec5f5d6426141e5384612",
  "zielony-postepowiec-m/05":
    "8d3a7570ac219612e582ad76b18b44790885ea98a559ccb92f66aeaacdad215e",
  "zielony-postepowiec-f/01":
    "a21b727bf3d45cbf40bbb13169b288b3a742a67c0f99355ec55859c75a3d70cc",
  "zielony-postepowiec-f/04":
    "8661c76db3e22d3cf486b69e09179beb54646e67fd21e10ffa3f8cbbe4e89c79",
  "zielony-postepowiec-f/05":
    "8d3a7570ac219612e582ad76b18b44790885ea98a559ccb92f66aeaacdad215e",
  "postepowy-obywatel-m/01":
    "8c2815534d5ba6161ea3072b9c8c6df2cfe0fbd2ff7b832613fa3a4116b8c4b9",
  "postepowy-obywatel-m/04":
    "a10ca00de86353462c6b6c7c553ccaf5cb13549a93796e1097813fa5a6229a3e",
  "postepowy-obywatel-m/05":
    "81b0225a6edb96260efc286ada097088b66300c728f9c960957709525b5e8492",
  "postepowy-obywatel-f/01":
    "ac01427118ffd876143fa5e7209ca93bfe226d4f62469409fe272b5e98ac1722",
  "postepowy-obywatel-f/04":
    "79a5edc37c21cbb1cde63697af49e3f6bc6cf07443fca91e929ff5fee59f3aa5",
  "postepowy-obywatel-f/05":
    "81b0225a6edb96260efc286ada097088b66300c728f9c960957709525b5e8492",
  "postepowy-pragmatyk-m/01":
    "828cb6d831e842d27deecaede586d9a2c890a0f080585cc83988c6413405db24",
  "postepowy-pragmatyk-m/04":
    "6a3194e2a35f853976e697861274710bd6b9bf876c4053d391e8e08a2093d3a5",
  "postepowy-pragmatyk-m/05":
    "3191c935ed083365577ca1eba97c9508b653531c744f69a4f2e33051d488e1aa",
  "postepowy-pragmatyk-f/01":
    "5243dd65225afa67a461889e56d6c0607dcad5142d022d7c9b3349f806199755",
  "postepowy-pragmatyk-f/04":
    "9be7f7622438d09d0318907fcb724253652c3586186c48d587241453c257de79",
  "postepowy-pragmatyk-f/05":
    "3191c935ed083365577ca1eba97c9508b653531c744f69a4f2e33051d488e1aa",
  "euroentuzjasta-m/01":
    "8c2aaadc6ac37685c1ed0b2f7cdb10f7429743dad71868f05492515e67841a30",
  "euroentuzjasta-m/04":
    "e66161560b4f35fda4541c4941095a7801852abb3602af2cfac4c28087324f01",
  "euroentuzjasta-m/05":
    "189048a02ca8ef775971ad54da8d080bdd83ae7ce9faae158d94398fcf382df4",
  "euroentuzjasta-f/01":
    "82caf35cd0017f34ccc7ac2d2bc5e7f6c678aaa6badbfa036d839a69e7e80a87",
  "euroentuzjasta-f/04":
    "8767dbb7bca5169b59119a09cdb9152e3fa5b478c2d4f3b555e1a5995213c97f",
  "euroentuzjasta-f/05":
    "189048a02ca8ef775971ad54da8d080bdd83ae7ce9faae158d94398fcf382df4",
  "centrowy-demokrata-m/01":
    "df0a1cfc8773e967f738defc49dec50a2d4aa664374fc05335bd8cab7ebcc78a",
  "centrowy-demokrata-m/04":
    "08e16fe68aa2aca1e264608204f90918a0b824edecb8dcdf49e91af619c993c7",
  "centrowy-demokrata-m/05":
    "40b6007f974d00a897b3cab6204f5c5fdfcfb12ca76a6fb2ecbc8b36ef3b7bc1",
  "centrowy-demokrata-f/01":
    "6f48d15b9b688dd37373991e4ee3da64dad261cb156b5dc7df7128c400ac2b1b",
  "centrowy-demokrata-f/04":
    "8508a6f0c94343137c714a1878b4aaf3170297b1f637fea548cdda0f38af1469",
  "centrowy-demokrata-f/05":
    "40b6007f974d00a897b3cab6204f5c5fdfcfb12ca76a6fb2ecbc8b36ef3b7bc1",
  "spoleczny-patriota-m/01":
    "7f5874d374210182f3ae2049aa195b299a8404d677ee8594e6e660313003c228",
  "spoleczny-patriota-m/04":
    "2b70bf9aa74d3ac10e7b8650c398de2c723f3d30979347053a892a3d91c8f3f3",
  "spoleczny-patriota-m/05":
    "b055a102d18890afa6f9beb37aeca68152b1c49daebdbb1fa65513a49d2ad438",
  "spoleczny-patriota-f/01":
    "9c1f2935ac4ed6f84717f249beca2d18b4445204d9410ee7aa9cdbfb60d6cec7",
  "spoleczny-patriota-f/04":
    "a311de6ca052730a93ccbc0e29bc60a04477e94672a86717ad3bdcc4b3a01db7",
  "spoleczny-patriota-f/05":
    "b055a102d18890afa6f9beb37aeca68152b1c49daebdbb1fa65513a49d2ad438",
  "libertarianin-m/01":
    "db16e50b986b89187865ddbd38911de5f1823876b432ddfb0b8fead019c6ae31",
  "libertarianin-m/04":
    "d843e02b414c18d9cd124151dc6826081af41dfdfb61906fadd46a0627aa4aa4",
  "libertarianin-m/05":
    "a329784389cc6ec9598b36ded6867072f0c5df045d9378b439ecf57d9278ab0a",
  "libertarianin-f/01":
    "e282fb1da6326a6f11b4963f3455b9af26d96d5345cb8d2e7daf1c7090aaa66f",
  "libertarianin-f/04":
    "5abd084a10986c4b952f6aefbc12a92afe022d0d961ea179563d2d1ebc80fc43",
  "libertarianin-f/05":
    "a329784389cc6ec9598b36ded6867072f0c5df045d9378b439ecf57d9278ab0a",
  "obronca-tradycji-m/01":
    "b5261d971815945ba1b388312e3cbe15feb3ba33b1d10cc5a4e9e3073f75b748",
  "obronca-tradycji-m/04":
    "5ada97372454d2ad203703ee04638811d15ea0e717854e2459b01e520110fc54",
  "obronca-tradycji-m/05":
    "0612829284df7372def835ef63ef14e07ec58181897a237749f21946098444a0",
  "obronca-tradycji-f/01":
    "e3603547dbda48682d895cef9626920ade0fa50a08951248524cd4a8e41fb3b1",
  "obronca-tradycji-f/04":
    "d6158150686eb59c4eecfdf95209430514814040d59ab76fbabbc63fd50495c5",
  "obronca-tradycji-f/05":
    "0612829284df7372def835ef63ef14e07ec58181897a237749f21946098444a0",
  "narodowy-egalitarysta-m/01":
    "49a090f9ad213c57c7f5f9aaa9d37c73ec47f338e91309575984f33f216d99a8",
  "narodowy-egalitarysta-m/04":
    "adcedee2a6859fb39be2a2361a85f1cb6d92cfbd179e648755d5f17e8124694f",
  "narodowy-egalitarysta-m/05":
    "0c5c29c45d5760f8e026c487876f4d5d8f32ea9f2084e629830a36030347c394",
  "narodowy-egalitarysta-f/01":
    "51b957565b02f3ba0dbb1c55559c9f8dd48facd3d795290e312c22854bae262c",
  "narodowy-egalitarysta-f/04":
    "caeb149a198fb8f40902670763631eb75790c656aab11b7b37bdf67bf48558cd",
  "narodowy-egalitarysta-f/05":
    "0c5c29c45d5760f8e026c487876f4d5d8f32ea9f2084e629830a36030347c394",
  "konserwatywny-wolnosciowiec-m/01":
    "3efbed4faf09db3811cb53d64f46e42388a477615646a793f8ac8d49c6f479fe",
  "konserwatywny-wolnosciowiec-m/04":
    "ae9e03a41034b35a07cca4c7f72efb84e11e42763e7320b475b1e55ec5a8074c",
  "konserwatywny-wolnosciowiec-m/05":
    "63e03f62f1e0064db34209828fede0c4c3e0446589d5bf1173ccb33f8e56f475",
  "konserwatywny-wolnosciowiec-f/01":
    "b60ba34c1f4c9fdb1c8d8054b7088edbf47f10187bb14d87c60c1aa8d99b7114",
  "konserwatywny-wolnosciowiec-f/04":
    "09098ea286ad5d3f05b321349b8fe3b83c9cd3f9a158e7cf785ac767573adb9f",
  "konserwatywny-wolnosciowiec-f/05":
    "63e03f62f1e0064db34209828fede0c4c3e0446589d5bf1173ccb33f8e56f475",
  "radykalny-patriota-m/01":
    "c1e040f0bfcc1847c63e7e3b35e581f60e7ce08de7077ff5f826eb0b7f70d303",
  "radykalny-patriota-m/04":
    "89ebca8d6ccdad612e04eb6c025feabb3e6a0697aadcdf58012541c036c442f4",
  "radykalny-patriota-m/05":
    "5fc9891528073f14028d539de9e6ce43dde7599c60cbccd9c910c932feba9d74",
  "radykalny-patriota-f/01":
    "e7d3b1df04bf082e6ff66e04e40f7deafe7b839425e5ac804c0df58ce375831b",
  "radykalny-patriota-f/04":
    "d78bbc3d622041e97d28d52645d4dbc36514fb3abe4f102cf76557389f825bd8",
  "radykalny-patriota-f/05":
    "5fc9891528073f14028d539de9e6ce43dde7599c60cbccd9c910c932feba9d74",
  "narodowy-konserwatysta-m/01":
    "23100bffb094f2a460d0b12f0827e414baf97c7ad2c4eb1d134893a1bd7d3b65",
  "narodowy-konserwatysta-m/04":
    "01ea856d6d12175782682a8be897bfae8e9c7bf2e9fad4ecc837bbe4714bbe8a",
  "narodowy-konserwatysta-m/05":
    "ecfbcc1720c2afe941e0aa0844905387c4f98706f39ee6661bcd17528981e67b",
  "narodowy-konserwatysta-f/01":
    "a4263a9d4a6dc2942d992a0914d169caee4cc587df9c2f4cf2d55f428e557f3a",
  "narodowy-konserwatysta-f/04":
    "ed02d62f9bd3f991918be17c1cfca34efcb690d241272235ebabd5d777540b72",
  "narodowy-konserwatysta-f/05":
    "ecfbcc1720c2afe941e0aa0844905387c4f98706f39ee6661bcd17528981e67b",
  "suwerenny-patriota-m/01":
    "242315f5b4c44c9eece5035e4f037f6b225ba23d9f642ddd6619153c9d174dc3",
  "suwerenny-patriota-m/04":
    "90d4d587a7744a96ff786ca15f9118d5b15681d82ae2ccda7d501b33d1940914",
  "suwerenny-patriota-m/05":
    "be6ac9a02a64f754ed8d021fdd6e946798674c9eae388f62790dd99480727425",
  "suwerenny-patriota-f/01":
    "f784cbb9a2de7a57aa1dec047d84bf5714ddf7952ce1f28eb1548f0290afc00c",
  "suwerenny-patriota-f/04":
    "4cd909cd59fba367cc43b6ae08d8465b74a128defe1ebc37f45a53fa0179cda1",
  "suwerenny-patriota-f/05":
    "be6ac9a02a64f754ed8d021fdd6e946798674c9eae388f62790dd99480727425",
  "skrajny-tradycjonalista-m/01":
    "7d5a01f3ecea04cb5944bec1b4ebfcb57cc97784ef0e8f41c4a8688c2fd13282",
  "skrajny-tradycjonalista-m/04":
    "fdc702acd03e37958e20056220a1b0ca141c7df2230d99a3ac8596e9bb652444",
  "skrajny-tradycjonalista-m/05":
    "a31277cdddfe6a672f5c8e6e49a0da5d9948be786b47f41bc8997bbe709b9b5b",
  "skrajny-tradycjonalista-f/01":
    "f73b5d8416a865c458fc5be845bad7b24fa16cc84080d6d3688c41b740a94468",
  "skrajny-tradycjonalista-f/04":
    "7d139295af404a15514704b8d0f3436e49f9a67f1f000282177234f432ddcbfe",
  "skrajny-tradycjonalista-f/05":
    "a31277cdddfe6a672f5c8e6e49a0da5d9948be786b47f41bc8997bbe709b9b5b",
};
