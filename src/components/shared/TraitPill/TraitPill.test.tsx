import { fireEvent, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FOCUS_CLASS_NAME } from "@/constants/focus";
import { HATCH_CLASS_NAME, HATCH_LIGHT_CLASS_NAME } from "@/constants/hatch";
import { GLYPH_ADDRESS, PORTRAIT_ADDRESS } from "@/constants/image.fixtures";
import { FADE_IN_CLASS_NAME } from "@/constants/motion";
import type { Orientation } from "@/types/orientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { TraitPill } from "./TraitPill";

// An icon the app writes into the address - a glyph.
const IMAGE_URL = GLYPH_ADDRESS;
const LONG_NAME =
  "Radykalizm społeczno-gospodarczy z bardzo długą nazwą autorską";

const anarchism: Orientation = {
  id: "anarchism",
  type: "ideology",
  name: "Anarchizm",
  imageUrl: IMAGE_URL,
  color: "#192430",
};

const friend: Orientation = {
  id: "friend",
  type: "person",
  name: "Ania",
  imageUrl: "https://example.com/ania.png",
};

const getPill = () => screen.getByTestId("trait-pill");

const getBody = () => screen.getByTestId("trait-pill-body");

describe("<TraitPill />", () => {
  describe("given a trait the taker holds", () => {
    it("renders one item named by the trait", () => {
      renderWithI18n(<TraitPill orientation={anarchism} holder="taker" />);

      expect(screen.getAllByTestId("trait-pill")).toHaveLength(1);
      expect(getPill()).toHaveTextContent(/^Anarchizm$/);
      expect(screen.getByText("Anarchizm")).not.toHaveAttribute("aria-hidden");
    });

    it("is not a list item", () => {
      renderWithI18n(<TraitPill orientation={anarchism} holder="taker" />);

      expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
      expect(screen.queryByRole("list")).not.toBeInTheDocument();
      expect(getPill().tagName).toBe("DIV");
      expect(getPill()).not.toHaveAttribute("role");
    });

    it("fills the pill with the trait colour through a custom property", () => {
      renderWithI18n(<TraitPill orientation={anarchism} holder="taker" />);

      expect(getBody().style.getPropertyValue("--trait-color")).toBe("#192430");
      expect(getBody()).toHaveClass("bg-(--trait-color)", "text-white");
      expect(getBody()).not.toHaveClass(HATCH_LIGHT_CLASS_NAME);
    });

    it("renders the icon as decoration, before the name", () => {
      renderWithI18n(<TraitPill orientation={anarchism} holder="taker" />);

      const image = screen.getByTestId("trait-pill-image");

      expect(image).toHaveAttribute("src", IMAGE_URL);
      expect(image).toHaveAttribute("alt", "");
      expect(image).not.toHaveClass("brightness-0");
      expect(image.nextElementSibling).toHaveTextContent("Anarchizm");
    });

    it("renders the name alone when the icon fails to load, as without an icon", () => {
      renderWithI18n(<TraitPill orientation={anarchism} />);

      fireEvent.error(screen.getByTestId("trait-pill-image"));

      expect(screen.queryByTestId("trait-pill-image")).not.toBeInTheDocument();
      expect(getBody().children).toHaveLength(1);
      expect(getBody()).toHaveTextContent(/^Anarchizm$/);
    });

    it("renders no avatar, even when the other side is passed", () => {
      renderWithI18n(
        <TraitPill
          orientation={anarchism}
          holder="taker"
          otherOrientation={friend}
        />,
      );

      expect(screen.queryByTestId("trait-pill-avatar")).not.toBeInTheDocument();
      expect(getPill()).toHaveTextContent(/^Anarchizm$/);
    });
  });

  describe("given no holder", () => {
    it("renders the pill of a trait the taker holds", () => {
      renderWithI18n(
        <TraitPill orientation={anarchism} otherOrientation={friend} />,
      );

      expect(getPill()).toHaveAttribute("data-holder", "taker");
      expect(getBody()).toHaveClass("bg-(--trait-color)", "text-white");
      expect(getBody()).not.toHaveClass(HATCH_LIGHT_CLASS_NAME);
      expect(screen.queryByTestId("trait-pill-avatar")).not.toBeInTheDocument();
      expect(getPill()).toHaveTextContent(/^Anarchizm$/);
    });
  });

  describe("given a trait without an icon", () => {
    it("renders the name alone", () => {
      renderWithI18n(
        <TraitPill orientation={{ ...anarchism, imageUrl: undefined }} />,
      );

      expect(screen.getByText("Anarchizm")).toBeInTheDocument();
      expect(screen.queryByTestId("trait-pill-image")).not.toBeInTheDocument();
    });
  });

  describe("given a trait both hold", () => {
    it("renders a solid pill with the other side avatar", () => {
      renderWithI18n(
        <TraitPill
          orientation={anarchism}
          holder="both"
          otherOrientation={friend}
        />,
      );

      expect(getBody()).not.toHaveClass(HATCH_LIGHT_CLASS_NAME);
      expect(
        screen.getByTestId("trait-pill-avatar").querySelector("img"),
      ).toHaveAttribute("src", friend.imageUrl);
    });

    it("fills the avatar with the colour of its border while it draws an image", () => {
      renderWithI18n(
        <TraitPill
          orientation={anarchism}
          holder="both"
          otherOrientation={friend}
        />,
      );

      expect(screen.getByTestId("trait-pill-avatar")).toHaveClass(
        "border",
        "border-gi-primary",
        "bg-gi-ash",
        "has-[>img]:bg-gi-primary",
      );
    });

    it("leaves the light background under the placeholder of an image that fails to load", () => {
      renderWithI18n(
        <TraitPill
          orientation={anarchism}
          holder="both"
          otherOrientation={friend}
        />,
      );

      const avatar = screen.getByTestId("trait-pill-avatar");

      fireEvent.error(avatar.querySelector("img") as HTMLImageElement);

      expect(avatar.querySelector("img")).toBeNull();
      expect(avatar.querySelector("svg")).not.toBeNull();
      expect(avatar).toHaveClass("bg-gi-ash");
      expect(avatar).not.toHaveClass("bg-gi-primary");
    });

    it("says in words that it is shared", () => {
      renderWithI18n(
        <TraitPill
          orientation={anarchism}
          holder="both"
          otherOrientation={friend}
        />,
      );

      expect(
        screen.getByText("Anarchizm - wspólna z: Ania"),
      ).toBeInTheDocument();
      expect(screen.getByText("Anarchizm")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });
  });

  describe("given a trait only the other side holds", () => {
    it("renders a hatched pill with their avatar", () => {
      renderWithI18n(
        <TraitPill
          orientation={anarchism}
          holder="other"
          otherOrientation={friend}
        />,
      );

      expect(getBody()).toHaveClass(
        HATCH_LIGHT_CLASS_NAME,
        "bg-(--trait-color)",
      );
      expect(getBody()).not.toHaveClass(HATCH_CLASS_NAME);
      expect(screen.getByTestId("trait-pill-avatar")).toBeInTheDocument();
    });

    it("says in words that it is only theirs", () => {
      renderWithI18n(
        <TraitPill
          orientation={anarchism}
          holder="other"
          otherOrientation={friend}
        />,
      );

      expect(screen.getByText("Anarchizm - tylko Ania")).toBeInTheDocument();
    });
  });

  describe("given the other side has no avatar", () => {
    it("renders a placeholder in the same place", () => {
      renderWithI18n(
        <TraitPill
          orientation={anarchism}
          holder="both"
          otherOrientation={{ ...friend, imageUrl: undefined }}
        />,
      );

      const avatar = screen.getByTestId("trait-pill-avatar");

      expect(avatar.querySelector("img")).toBeNull();
      expect(avatar.querySelector("svg")).not.toBeNull();
    });

    it("keeps the light background under the placeholder", () => {
      renderWithI18n(
        <TraitPill
          orientation={anarchism}
          holder="both"
          otherOrientation={{ ...friend, imageUrl: undefined }}
        />,
      );

      const avatar = screen.getByTestId("trait-pill-avatar");

      expect(avatar).toHaveClass("border", "border-gi-primary", "bg-gi-ash");
      expect(avatar).not.toHaveClass("bg-gi-primary");
    });
  });

  describe("given no other side", () => {
    it("renders a trait marked as theirs like the taker own", () => {
      renderWithI18n(<TraitPill orientation={anarchism} holder="other" />);

      expect(getBody()).not.toHaveClass(HATCH_LIGHT_CLASS_NAME);
      expect(screen.queryByTestId("trait-pill-avatar")).not.toBeInTheDocument();
      expect(getPill()).toHaveTextContent(/^Anarchizm$/);
    });
  });

  describe("given a trait without a colour", () => {
    it.each([undefined, "red; background: url(x)"])(
      "uses the neutral colour for %j",
      (color) => {
        renderWithI18n(<TraitPill orientation={{ ...anarchism, color }} />);

        expect(getBody().style.getPropertyValue("--trait-color")).toBe("");
        expect(getBody()).toHaveClass("bg-gi-dark-gray", "text-white");
        expect(getBody()).not.toHaveClass("bg-(--trait-color)");
      },
    );
  });

  describe("given a trait with a light colour", () => {
    it("renders the label and the icon in a dark tone", () => {
      renderWithI18n(
        <TraitPill orientation={{ ...anarchism, color: "#ffe066" }} />,
      );

      expect(getBody()).toHaveClass("text-gi-primary");
      expect(getBody()).not.toHaveClass("text-white");
      expect(screen.getByTestId("trait-pill-image")).toHaveClass(
        "brightness-0",
      );
    });
  });

  describe("given a light trait only the other side holds", () => {
    it.each(["#fff176", "#ecf0f2"])(
      "hatches the %s pill in the tone opposite to its dark label",
      (color) => {
        renderWithI18n(
          <TraitPill
            orientation={{ ...anarchism, color }}
            holder="other"
            otherOrientation={friend}
          />,
        );

        expect(getBody()).toHaveClass(
          HATCH_CLASS_NAME,
          "bg-(--trait-color)",
          "text-gi-primary",
        );
        expect(getBody()).not.toHaveClass(HATCH_LIGHT_CLASS_NAME);
        expect(screen.getByTestId("trait-pill-image")).toHaveClass(
          "brightness-0",
        );
      },
    );

    it("keeps a pill without a colour on the hatching for a light label", () => {
      renderWithI18n(
        <TraitPill
          orientation={{ ...anarchism, color: undefined }}
          holder="other"
          otherOrientation={friend}
        />,
      );

      expect(getBody()).toHaveClass(
        HATCH_LIGHT_CLASS_NAME,
        "bg-gi-dark-gray",
        "text-white",
      );
    });
  });

  describe("given a long name", () => {
    it("truncates it to one line and keeps the full text", () => {
      renderWithI18n(
        <TraitPill orientation={{ ...anarchism, name: LONG_NAME }} />,
      );

      expect(screen.getByText(LONG_NAME)).toHaveClass("truncate", "min-w-0");
      expect(getPill()).toHaveClass("max-w-full", "min-w-0");
    });
  });

  describe("given a name with line breaks and doubled spaces", () => {
    it("collapses it to one line", () => {
      renderWithI18n(
        <TraitPill orientation={{ ...anarchism, name: " Pro\n\nEuro  2 " }} />,
      );

      expect(getPill().textContent).toBe("Pro Euro 2");
    });
  });

  describe("interaction", () => {
    it("is not interactive without `onOpen`", () => {
      renderWithI18n(
        <TraitPill
          orientation={anarchism}
          holder="both"
          otherOrientation={friend}
        />,
      );

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
      expect(getPill()).not.toHaveAttribute("tabindex");
      expect(getPill().querySelector("[tabindex]")).toBeNull();
    });

    it("is a button named by the trait that calls `onOpen` when pressed", () => {
      const onOpen = vi.fn();

      renderWithI18n(<TraitPill orientation={anarchism} onOpen={onOpen} />);

      const button = screen.getByRole("button", { name: "Anarchizm" });

      expect(button).toBe(getPill());
      expect(button).toHaveAttribute("type", "button");
      expect(button).toHaveAttribute("aria-haspopup", "dialog");
      expect(button).toHaveClass(
        "cursor-pointer",
        ...FOCUS_CLASS_NAME.split(" "),
      );
      expect(getBody()).toHaveClass(
        "group-hover:brightness-90",
        "group-active:brightness-75",
      );

      fireEvent.click(button);

      expect(onOpen).toHaveBeenCalledTimes(1);
    });

    it("keeps the description of the holder in the name of the button", () => {
      renderWithI18n(
        <TraitPill
          orientation={anarchism}
          holder="other"
          otherOrientation={friend}
          onOpen={() => {}}
        />,
      );

      expect(screen.getByRole("button")).toHaveAccessibleName(
        expect.stringContaining("Anarchizm"),
      );
    });
  });
});

describe("<TraitPill />", () => {
  describe("given a trait whose image is a glyph", () => {
    it("draws it whole in the place of the icon, at its own size", () => {
      renderWithI18n(
        <TraitPill orientation={{ ...anarchism, imageUrl: GLYPH_ADDRESS }} />,
      );

      expect(screen.getByTestId("trait-pill-image")).toHaveClass(
        "size-8",
        "object-scale-down",
      );
      expect(screen.getByTestId("trait-pill-image")).not.toHaveClass(
        "object-cover",
      );
    });
  });

  describe("given a trait whose image is a picture", () => {
    it("lets it cover the place of the icon", () => {
      renderWithI18n(
        <TraitPill
          orientation={{ ...anarchism, imageUrl: PORTRAIT_ADDRESS }}
        />,
      );

      expect(screen.getByTestId("trait-pill-image")).toHaveClass(
        "object-cover",
      );
    });
  });

  describe("given the other side of a comparison whose image is a glyph", () => {
    it("draws it whole on the avatar of the other side", () => {
      renderWithI18n(
        <TraitPill
          orientation={anarchism}
          holder="both"
          otherOrientation={{ ...friend, imageUrl: GLYPH_ADDRESS }}
        />,
      );

      expect(screen.getByTestId("trait-pill-avatar")).toHaveClass(
        "[&>img]:object-scale-down",
      );
    });

    it("draws it on the other side's colour", () => {
      renderWithI18n(
        <TraitPill
          orientation={anarchism}
          holder="both"
          otherOrientation={{
            ...friend,
            imageUrl: GLYPH_ADDRESS,
            color: "#8D99AE",
          }}
        />,
      );

      const avatar = screen.getByTestId("trait-pill-avatar");

      expect(avatar).toHaveClass("has-[>img]:bg-(--trait-avatar-color)");
      expect(avatar).not.toHaveClass("has-[>img]:bg-gi-primary");
      expect(avatar.style.getPropertyValue("--trait-avatar-color")).toBe(
        "#8D99AE",
      );
    });

    it("lets a picture cover the avatar", () => {
      renderWithI18n(
        <TraitPill
          orientation={anarchism}
          holder="both"
          otherOrientation={friend}
        />,
      );

      expect(screen.getByTestId("trait-pill-avatar")).not.toHaveClass(
        "[&>img]:object-scale-down",
      );
    });
  });

  describe("when a comparison puts the other side on the pill", () => {
    it("fades their avatar in", () => {
      renderWithI18n(
        <TraitPill
          orientation={anarchism}
          holder="both"
          otherOrientation={friend}
        />,
      );

      expect(screen.getByTestId("trait-pill-avatar")).toHaveClass(
        ...FADE_IN_CLASS_NAME.split(" "),
      );
    });
  });
});

describe("<TraitPill />", () => {
  describe("given a trait whose image is a picture", () => {
    it("draws it as a disc with no margin on the side of the name", () => {
      renderWithI18n(
        <TraitPill
          orientation={{ ...anarchism, imageUrl: PORTRAIT_ADDRESS }}
        />,
      );

      const image = screen.getByTestId("trait-pill-image");

      expect(image).toHaveClass("-ml-2", "size-7", "rounded-full");
      expect(image.className).not.toMatch(/(^|\s)-m[xr]-/);
    });
  });
});

describe("<TraitPill />", () => {
  const withAvatar = (
    orientation: Orientation,
    emoji: string,
  ): Orientation => ({
    ...orientation,
    avatar: { kind: "emoji", emoji },
  });

  describe("given a trait with an avatar", () => {
    it("draws the avatar before the name, in place of the image", () => {
      renderWithI18n(<TraitPill orientation={withAvatar(anarchism, "🏴")} />);

      const avatar = screen.getByTestId("trait-pill-orientation-avatar");

      expect(avatar).toHaveTextContent("🏴");
      expect(avatar.nextElementSibling).toHaveTextContent("Anarchizm");
      expect(screen.queryByTestId("trait-pill-image")).not.toBeInTheDocument();
    });
  });

  describe("given the other side of a comparison with an avatar", () => {
    const other = withAvatar(
      { id: "liberalism", type: "ideology", name: "Liberalizm" },
      "🗽",
    );

    it("draws their avatar on the pill of a shared trait, not the placeholder", () => {
      renderWithI18n(
        <TraitPill
          orientation={anarchism}
          holder="both"
          otherOrientation={other}
        />,
      );

      const avatar = screen.getByTestId("trait-pill-avatar");

      expect(avatar).toHaveTextContent("🗽");
      expect(avatar.querySelector("svg")).toBeNull();
    });

    it("draws no avatar of theirs on a trait only the taker holds", () => {
      renderWithI18n(
        <TraitPill
          orientation={anarchism}
          holder="taker"
          otherOrientation={other}
        />,
      );

      expect(screen.queryByTestId("trait-pill-avatar")).not.toBeInTheDocument();
    });
  });
});
