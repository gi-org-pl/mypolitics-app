import type { AvatarConfig } from "@/types/avatar";

// Test data: the avatars of the editor's V8 design (the orientations of the
// sample quiz in styles 01 and 04, and every part thumbnail), each as the
// config and colour it shows and the SHA-256 of its figure as V8 has it: the
// SVG without the badge (drawn from the app's icon set since #874), with the
// ids of its clip paths numbered in order. Generated from the V8 previews;
// with the old badge put back, each drawing still gives the hash of its V8
// preview.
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
    sha256: "208f0c1c95e1cd543673018da3a140e0e6f6f3ff6fc23fc777ef3c6fe2bbf258",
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
    sha256: "14ca5acadbf241007f43a1b7d02239604c97aa96fd849e7cbf1bf51dad5b21f0",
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
    sha256: "208f0c1c95e1cd543673018da3a140e0e6f6f3ff6fc23fc777ef3c6fe2bbf258",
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
    sha256: "61c3c56c56d1d240f1006b7120eea07bb883eec703ce3b40e66f18a8def66fc4",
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
    sha256: "8be36b8d12b9c27ca0df811395696f4a731326bb28369c7baccfa675a11c6a7b",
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
    sha256: "d5cf38b0091abbe3fa66f10c54b3364555f1861362cac41d79f845464e358f3a",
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
    sha256: "d12743c00895ba8cdc2d40a8ebcce0cdd98e03040141f801a5685a50a616bdfb",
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
    sha256: "8be36b8d12b9c27ca0df811395696f4a731326bb28369c7baccfa675a11c6a7b",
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
    sha256: "0b66f4a631893059625cd7869b7e5e5f2f721932cbbe5cdc396d768e000ea714",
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
    sha256: "4bd82c2a122782bcd8c98063238fb904ff57a38636b0dc81e10efe7dc1d5431e",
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
    sha256: "0b66f4a631893059625cd7869b7e5e5f2f721932cbbe5cdc396d768e000ea714",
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
    sha256: "5cf5f9a5d676b5bc81b74d18ea8c9ea2c9526585410b1cebba024e037e57014f",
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
    sha256: "208f0c1c95e1cd543673018da3a140e0e6f6f3ff6fc23fc777ef3c6fe2bbf258",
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
    sha256: "dca0d67c9c2df6ab7d06432008e60c9a26097567f04e5bd53548f3388fff5631",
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
    sha256: "32fd7176129a16b133e6e02e983cac146e615686e27f942ae9a5b97b31d6756a",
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
    sha256: "b1c8f3d4eb4d5ca3ca7294fc1c45a6f7122d09bac57c71f920968dd9985ad9e7",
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
    sha256: "8571e464c30700bd25541e832b0b06671a7af93b3786ee61d51cb8f5581a0666",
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
    sha256: "208f0c1c95e1cd543673018da3a140e0e6f6f3ff6fc23fc777ef3c6fe2bbf258",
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
    sha256: "8765c9b65a60e62cbdca35c716fe06b2415fe246085f27ce0d141c81501c3f4c",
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
    sha256: "eedffb4a06d4da43235040406d1abe4673f791ce739fde7ad54eed6ff5f8909c",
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
    sha256: "ab2483905b5917823146a3cb2585138deb1f7bbddfb694ec2fa5db166af6c69a",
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
    sha256: "208f0c1c95e1cd543673018da3a140e0e6f6f3ff6fc23fc777ef3c6fe2bbf258",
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
    sha256: "176dfd6563dd7f49ad7aa35f22b33725caa94b1fbc66445b09bd7340bf90a013",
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
    sha256: "fa5b47b51f90efb530e315078a562d02823941ee31e6679709d56af5add25234",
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
    sha256: "362295e7bb8d39d094dfc86fa2ea69f45154f2bfd665f5ce34731a1c3f6b1e0a",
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
    sha256: "0c23c7697f095b4593f74da264702467ab0ae2c7813df30f0404fd3743cb52a0",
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
    sha256: "8a082705515d870931552d3cc7e84b335d166bb972d6c60072ee6e421c426bef",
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
    sha256: "f1cf4d997d5a341a58e1bd4640038b75ecded0ebcf2ceadd762a3b5a2e809258",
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
    sha256: "d8894e097170f173dcbfd1f3b408857fcb8d46c05d143171c654041d514f2f37",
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
    sha256: "4094c61604c6b7a4ccb27a64d7992436467e9a83e57392412c3bf3ec5ee0b47b",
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
    sha256: "0084b660019a238536786b09c3d7a43673be5c109f78c25dd48dcfe758b3d88f",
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
    sha256: "c3c2957e07ed5d39822367e356b22cea57fc831a0eda9b62568f068051251b47",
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
    sha256: "c15dcb66bee11bfe83ece6f86c885b39bb62b214b106db345c31e4866bef25b4",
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
    sha256: "61c3c56c56d1d240f1006b7120eea07bb883eec703ce3b40e66f18a8def66fc4",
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
    sha256: "ec9e7aee3f5d9c027a9065023b11dd32e7601ac636c248443cb69c31957143e3",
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
    sha256: "b511b7639577797697a109177d30299b7f289e08e15e54a37a74b8caf58cf5fc",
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
    sha256: "208f0c1c95e1cd543673018da3a140e0e6f6f3ff6fc23fc777ef3c6fe2bbf258",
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
    sha256: "ebd654c41439da4ac1bb8ebd6d9b91e235046d9093d39d4cfe19bfd68d472c67",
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
    sha256: "4fd303baea0b6849287f1a5590fc8bd3d8d3673e1cc48d90e79b0c2ab4448e4d",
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
    sha256: "dd316290492f3817f2c58a54e05f7687e03eb829655aba7c91362e2db55ade8a",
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
    sha256: "772625128a4a94270afb0f7faf54a0e353ea56dd126fa86ae0bb0a2394346fb8",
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
    sha256: "e6791d94c333efc4e90522bac1dfb1db3e6f3eb6d96738096a4cae101e6f12c0",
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
    sha256: "1dfe7c73629147bafad563c30567e7eff8d290346e90d3aa9729b3a2d2c4d233",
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
    sha256: "208f0c1c95e1cd543673018da3a140e0e6f6f3ff6fc23fc777ef3c6fe2bbf258",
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
    sha256: "ecc8b76c31880f7ec1a5ff9be24583683ad475695766e9c3196d97f367b6e7e2",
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
    sha256: "7c8b2bfc9fb7eca698451400ee2622c1620d08726ef2ae1bddda3f9f8529a2b3",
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
    sha256: "a6933fa2624eab2dd32ba0f61f9aad0edd0a15ccc3160cdf8447f5cc651df139",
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
    sha256: "46105c16b445d37c51136bc564694c1a0dbbecbb2db5d748b64f9f6b18484d81",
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
    sha256: "208f0c1c95e1cd543673018da3a140e0e6f6f3ff6fc23fc777ef3c6fe2bbf258",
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
    sha256: "d4a40aaf4ab935a2822e5d59756b16c49411d35bca68690001a2fc2aa9584a3c",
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
    sha256: "dbcd1fbe4d389d4f4b824b0ca5084918aa38a399c385b661bd02ecfa662c035b",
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
    sha256: "208f0c1c95e1cd543673018da3a140e0e6f6f3ff6fc23fc777ef3c6fe2bbf258",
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
    sha256: "b61c8eb2cca0ce245954625b837006c5aebbbc5b40e6977499bcf95e90878875",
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
    sha256: "ead68c6e1a26e500f4d7a895aebe360a4958bf0a16ab4fc8745f790ff6bcfb61",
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
    sha256: "208f0c1c95e1cd543673018da3a140e0e6f6f3ff6fc23fc777ef3c6fe2bbf258",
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
    sha256: "41d456ff8ba04f18861af55dec6e931647db814a4a520bc94a5bb0be8d20df4e",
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
    sha256: "7e4b0d8b3ef726435c4d71a27a84daaad15e589d3078def669bc32b4281d1053",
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
    sha256: "31ca1938a124f28a7fa115b1da9b5a679e96758466d7f5eff222124dd3bd890d",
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
    sha256: "8438c9c368090c363330ba9690291f6c74bec6ae5510a1e83eec81ca83ab2a19",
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
    sha256: "cfecb11c53e5a74b996727d4f74374e0a1e5f270f6cf73c288e65baaa355262b",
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
    sha256: "688abe21af6f1e4caf750440e79a4581e820fadc844b9008feff03f05be91dfd",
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
    sha256: "d8098e102882629ad3693a9856c317e116d45143b6de138e74096cae71042965",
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
    sha256: "6a18519e98a2ae6562843fafd4ea857c3cf313e9441b26fb5f68aac2d8a6cf52",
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
    sha256: "888d463935a0375b5e4aa46a2c426e2ef0c1c79cb781dffb5ca323709bbb89da",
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
    sha256: "0e548b09c8e46bca377d65ab88c8e46a277ffc245d14b7f679825fde687f5adc",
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
    sha256: "400b3190156d0332ad2ff13a14250cbd08834307c6157fa8d1ec02032fb045b5",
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
    sha256: "a10ccfda99e6f02098359789a5e4220e9b29bb7ac1f3788343f4c11853e1aa8b",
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
    sha256: "c8e782f6af8ac45c2cc7bbad8154b3bb9f6c0c59e89930b9b9f66ccde50153ae",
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
    sha256: "914b44a384953e5a026663ad710a57e110f64fc476b2c4c0fd3d8db2359284f4",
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
    sha256: "d5cf38b0091abbe3fa66f10c54b3364555f1861362cac41d79f845464e358f3a",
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
    sha256: "f19e9c636c8be0933540801cb294684ba2c33a6a63f4db78bd02a7e15d7d1ff9",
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
    sha256: "cc7fd55e752748e6daa3516a1e1bffbca4cd667841d748a83431c5c304204bb7",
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
    sha256: "c5df017035c0e06c4bbbcced61f8ea8514f0dfa712fa28e34f725b16b082c12a",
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
    sha256: "08ad3d2280cb20ca53ae6e6cb368d1472806534be370457500076567b5504e7f",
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
    sha256: "c1bd6322d7685798a6adca010065b91126d45630a036e2a186f4f5daadf9379a",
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
    sha256: "4e17bdd5fff7d281fbb0a044de4aef5656cc02905c070b8349345511b6fbbdb8",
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
    sha256: "2136efd20bf25a79ff1466f11cb9a24837fc5e28c082f4dad07de167d5b61706",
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
    sha256: "6633cb6b475183a35bf420b9bbaf9a01536cbbb8202496d02b11f77d6da8c029",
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
    sha256: "d5cf38b0091abbe3fa66f10c54b3364555f1861362cac41d79f845464e358f3a",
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
    sha256: "5446e200b941a00d844e72db02ec0405c694ecf8a7f8c87a19a61bc3ec0eeb21",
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
    sha256: "abda18c0853233fddb16902ee67b6453e035bebb5f6d1ed179bb784603c4ad5d",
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
    sha256: "d245b309f8dcdffedc714ef8f3e64376d6404fc98a46d7424a4a43a016b79d46",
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
    sha256: "7a335f34f737e0a4ac96a4426ea8714c998b8e76feab002b14d9c71233a1d65d",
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
    sha256: "9febf12d0eafd767410773d0764969402c11e4fda9590bda3cc30f6c00527aed",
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
    sha256: "645dbf366caaf1f8a6152ee8162f65d813614d32ee82246075662a78e68111eb",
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
    sha256: "0f467c10719d4c21fc3ebe98816c2b8e6d26befd4460093cbbc28a04b27f51d7",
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
    sha256: "5446e200b941a00d844e72db02ec0405c694ecf8a7f8c87a19a61bc3ec0eeb21",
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
    sha256: "abd46c3d456c760adcc4a7a86d307e3275067ccde6d93829d62e519ae99dc201",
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
    sha256: "56e99c412a43391274efb90846da7a4443774c70234ef730bcf2aa0652b46a40",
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
    sha256: "3d479fad766e2521a1b2318bbceb7ff976e28c12e6ccbdebcccfc3c7ee292670",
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
    sha256: "0a7f4a6e2d85bae579bce7eba9631579c0e590e015d86373d613a5b9d55e4fda",
  },
];

// Test data: the approved avatar system's identities (see
// avatarIdentities.fixtures.ts) in styles 01 and 04, by "slug/style", as the
// SHA-256 of their figure - the SVG without the badge - with numbered ids.
// Generated from the system as the V8 previews above.
export const AVATAR_SYSTEM_PREVIEWS: Readonly<Record<string, string>> = {
  "miedzynarodowy-socjalista-m/01":
    "b6695a1202b3d6d4ea2bcd3dcc15aa04b8724b9fb8698fe9f1add93becfcd3d7",
  "miedzynarodowy-socjalista-m/04":
    "90d7180d3eb2ad6aa163d1766bc716944a5511aeb83cdc0d34f5bdda48cba5f1",
  "miedzynarodowy-socjalista-f/01":
    "ff5e1c5f4b9e9baa6b7d387557e7a0e802482454efcd917c2e62df20bb187e22",
  "miedzynarodowy-socjalista-f/04":
    "e7acc3c208e4e316d47a558740746e30593cf9271290305d631b481b43cb6d64",
  "zielony-postepowiec-m/01":
    "8a194074fc92229c17544e4f8f6e08160361a7c066d674ff69962944c09980f1",
  "zielony-postepowiec-m/04":
    "dd210a953a1314fa9fee1046320a9fbe3af2b2c1e9a0d23eb5b81b02bb87c8bc",
  "zielony-postepowiec-f/01":
    "27c5d5b37064c16f25fd74e962188aa4df2168c130df9ffa974c96b2908bf2ec",
  "zielony-postepowiec-f/04":
    "d4c3a5795030abb9793e2b1e933f5db90ec2984a5e7e4e2c45516351f503c02a",
  "postepowy-obywatel-m/01":
    "00f5592c966610d6f8906d8ac16b88abc68739a5f76830e7631a10c5955e7838",
  "postepowy-obywatel-m/04":
    "1d0630dafddd9ee089ee44130ecd5c143809f4af9f7e6048c450ab6787b2056c",
  "postepowy-obywatel-f/01":
    "50ab79400e82a5260e0ea5b1958831bed276ca187ed5800db0a46f8aad652a27",
  "postepowy-obywatel-f/04":
    "35960850786d5833be1d874e277d230ac5879b0664126934d64eb3ac30b77387",
  "postepowy-pragmatyk-m/01":
    "d95fb26c691a86ccda078326bf9f482872c8c5b2ea1090d7287dee00234d86d2",
  "postepowy-pragmatyk-m/04":
    "8ff7da713fb52cc404380b68ac37dd53e905a1564543f2d1cfbca318d135606e",
  "postepowy-pragmatyk-f/01":
    "d4b5d9b4f0ae1efa672c0374f95cc9536740b7d37e6be7ea9a44f5049260733c",
  "postepowy-pragmatyk-f/04":
    "48a0bb4fe18e223341d1fae72d57f74d9c15c8d0d91210dadd0d5a34cb5893e9",
  "euroentuzjasta-m/01":
    "e0084d3cd22ea07db117518fa125f20ef69a32a9b0564eb791376d81872cd8c6",
  "euroentuzjasta-m/04":
    "047bc3b9f445e551067cd4cee1173de8df7db66c008550bf279dad5305e4f5cb",
  "euroentuzjasta-f/01":
    "affdaaaeb311a819b5416b5d0ffdf030c71bd69da195046e717ae22cf5a64eb6",
  "euroentuzjasta-f/04":
    "2a71a52bcc328eb83ffb92c76c7ceb0483612790bde0773692bccb77cf8c1698",
  "centrowy-demokrata-m/01":
    "86a5e31f74c72ee6b468b5349ba4074f2ce9fe3157d2da67899656f5623be847",
  "centrowy-demokrata-m/04":
    "925f3d11abac28e8f6f963abd067ec1f1203cccd9011fc8a2ad6d665d9cbcaa7",
  "centrowy-demokrata-f/01":
    "966b479cac9f52e7263b9341f458a90d2869cf29f4a2a38f0f598ec866bae55b",
  "centrowy-demokrata-f/04":
    "eb84c0b0f776bf9dcb8f3cc4be04594021ea43e9ad2dee80bedb8696c6a390dc",
  "spoleczny-patriota-m/01":
    "3cb5ab1ddabc07417a9b96496ac1ff53112c34c08f5c5702a199da8d06139b4b",
  "spoleczny-patriota-m/04":
    "df6744d7573e99edf926255bbfcf9ede6c7de997b2aa27d95148679c6a8fff4c",
  "spoleczny-patriota-f/01":
    "ca08a9e38bbc85021773fa776f474c1ee2790fe2f01788c1ee58f61d843a5872",
  "spoleczny-patriota-f/04":
    "c4ea0d7ccd7101f638c2dc99a9dee316e7278d670d3de0c98ef1064c6ebf6e44",
  "libertarianin-m/01":
    "7bbdce6119a84419aee60d6ad21bddec0e1f1ecbec4a27e74eaa028a834fe69e",
  "libertarianin-m/04":
    "1c1d9d719f7c77e13d32be2125cde43aa2b4dd6eb1aa35614632ba7e5909342b",
  "libertarianin-f/01":
    "1f0236d90c921daf596f0d3b5e79cbf313ee2710ba5f83b239a88b081cbb5341",
  "libertarianin-f/04":
    "53f53d278f742547c8798ca20091960231b8abeb44317440413922faf3c23e9a",
  "obronca-tradycji-m/01":
    "8f24eb29fceebc105d717fbdbb5273b981039a53cfe8644968fd7a66288f49d2",
  "obronca-tradycji-m/04":
    "0ae8a9195c327d9bd5bbc0b676d3a0720c069040ab23be9802d54b179189812f",
  "obronca-tradycji-f/01":
    "49c9dba0c8e248c8e034e3a0db5e5406c85d5f9678dfe7fbb5f4538631473d4b",
  "obronca-tradycji-f/04":
    "6e1d37658babae921055a55f925cccdf3a4025c961437234cd689f17437e2eff",
  "narodowy-egalitarysta-m/01":
    "287b375690b9ddf57eb66deb26e6f853765f5b0b4db8210fe6d4451286e409ef",
  "narodowy-egalitarysta-m/04":
    "be254f8166161a27104d71f2d10b37f0a99544d78746bbcc57886fe0d5ef955e",
  "narodowy-egalitarysta-f/01":
    "cc68874b4b28fcf3bf2bab6fc8784bc91b8f1b1b6dc7bb6daf59b3b123169ade",
  "narodowy-egalitarysta-f/04":
    "ff152f4507423a600d05a4948f0fd7f25632ce6a90b00b87916040cfe425f457",
  "konserwatywny-wolnosciowiec-m/01":
    "7d74977d0271f7f80753dde50647c4e8236565d5e32674f6962676541a0f514f",
  "konserwatywny-wolnosciowiec-m/04":
    "fe546b55a1531f4cd239835b6e584d94847fd85ffdaa1d31c5e5269f0b0223c7",
  "konserwatywny-wolnosciowiec-f/01":
    "de4439a363e8074d0f0a5eabf6c3e79bf1f42d24d520f54a9fc40a54740f2fdc",
  "konserwatywny-wolnosciowiec-f/04":
    "e6b0b2061d0de9b795828aac1d4d02ad6114b6a0c0750c43d5a5448d136d124f",
  "radykalny-patriota-m/01":
    "f3faa33f0616c7d21fe2d5e65b825e5ed59f1363fcb86307473d9b2beb2323a9",
  "radykalny-patriota-m/04":
    "dd210a953a1314fa9fee1046320a9fbe3af2b2c1e9a0d23eb5b81b02bb87c8bc",
  "radykalny-patriota-f/01":
    "506c7db0f5a53c8ba831cf128765d38fedf0765494f6e70322909739db5eda3a",
  "radykalny-patriota-f/04":
    "d4c3a5795030abb9793e2b1e933f5db90ec2984a5e7e4e2c45516351f503c02a",
  "narodowy-konserwatysta-m/01":
    "767d71cd00316077880de7fdb29aa65ff2a8dd58a925ae85a1d9cf5fde57d13f",
  "narodowy-konserwatysta-m/04":
    "96c1d6a4872aa78c822a88cf580692b44ad0f85f5c673d375d81282bfb7e5e1c",
  "narodowy-konserwatysta-f/01":
    "78d0bef2ca592e82d6bb86d67a485cd6e104c0d99595079aaa7e5a4881ca7250",
  "narodowy-konserwatysta-f/04":
    "99e7482dcf6d1b84aa9c8b7427cf44ca0707d82ed4da520847abdc6859aac66e",
  "suwerenny-patriota-m/01":
    "7a791bb9865f0db2f910806c67091c69b84ab3abf6b4ff657dd1f405cc702e79",
  "suwerenny-patriota-m/04":
    "9f8eb4720429554f89ef9577ad16cad779a4c446e28b6ef95d5d5bc5735c27f0",
  "suwerenny-patriota-f/01":
    "1aee00f929c7e24aba54a139d3348d5234c128576ec89dd743824ddcab49cd9d",
  "suwerenny-patriota-f/04":
    "69f8df4f9d991096cf4b1b90c92ea91da579d93406b29997702e8903c21032ef",
  "skrajny-tradycjonalista-m/01":
    "0fd58fa2fd178177b2ae92b4a7aa2215bd181bc637c62a9d947861983f2d06d6",
  "skrajny-tradycjonalista-m/04":
    "90390212a80eedaf5cf96dd90f1324e3f914dcc1d724251f81e09f5ab129475f",
  "skrajny-tradycjonalista-f/01":
    "d03264ca3e0237cccbb5ea448184c5adccc20d17f908202ee3eefa019beafadc",
  "skrajny-tradycjonalista-f/04":
    "08dea8e4f5fee73be61e760e4bfec66763a41e7c52cc0772b607e62a8b463b83",
};
