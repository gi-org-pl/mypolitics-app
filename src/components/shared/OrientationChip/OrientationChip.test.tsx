import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GLYPH_ADDRESS, PORTRAIT_ADDRESS } from "@/constants/image.fixtures";
import type { AvatarValue } from "@/types/avatar";
import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { renderWithI18n } from "@/utils/vitest/renderWithI18n";
import { OrientationChip } from "./OrientationChip";

// An icon the app writes into the address - a glyph.
const IMAGE_URL = GLYPH_ADDRESS;
const LONG_NAME =
  "Radykalizm społeczno-gospodarczy z bardzo długą nazwą autorską";

describe("<OrientationChip />", () => {
  describe("given no look", () => {
    it("renders emphasised", () => {
      render(<OrientationChip name="Radykalizm" color="#924747" />);

      expect(screen.getByTestId("orientation-chip")).toHaveAttribute(
        "data-look",
        "emphasised",
      );
    });
  });

  describe("given the emphasised look", () => {
    it("fills the chip with the orientation colour through a custom property", () => {
      render(
        <OrientationChip
          name="Radykalizm"
          imageUrl={IMAGE_URL}
          color="#924747"
          look="emphasised"
        />,
      );

      const chip = screen.getByTestId("orientation-chip");

      expect(chip.style.getPropertyValue("--chip-color")).toBe("#924747");
      expect(chip).toHaveClass("bg-(--chip-color)", "text-white");
      expect(chip).not.toHaveClass("border");
    });

    it("renders the image untouched next to the name", () => {
      render(
        <OrientationChip
          name="Radykalizm"
          imageUrl={IMAGE_URL}
          color="#924747"
        />,
      );

      const image = screen.getByTestId("orientation-chip-image");

      expect(image).toHaveAttribute("src", IMAGE_URL);
      expect(image).toHaveAttribute("alt", "");
      expect(image).not.toHaveClass("brightness-0");
      expect(screen.getByText("Radykalizm")).toBeInTheDocument();
    });

    it("falls back to the neutral fill without a colour", () => {
      render(<OrientationChip name="Radykalizm" />);

      const chip = screen.getByTestId("orientation-chip");

      expect(chip.style.getPropertyValue("--chip-color")).toBe("");
      expect(chip).toHaveClass("bg-gi-dark-gray", "text-white");
    });

    it("falls back to the neutral fill for an unsafe colour", () => {
      render(
        <OrientationChip name="Radykalizm" color="red; background: url(x)" />,
      );

      const chip = screen.getByTestId("orientation-chip");

      expect(chip.style.getPropertyValue("--chip-color")).toBe("");
      expect(chip).toHaveClass("bg-gi-dark-gray");
      expect(chip).not.toHaveClass("bg-(--chip-color)");
    });
  });

  describe("given the emphasised look and a light colour", () => {
    it.each(["#fff176", "#ecf0f2"])(
      "renders the name in the dark text colour on %s",
      (color) => {
        render(<OrientationChip name="Radykalizm" color={color} />);

        const chip = screen.getByTestId("orientation-chip");

        expect(chip.style.getPropertyValue("--chip-color")).toBe(color);
        expect(chip).toHaveClass("bg-(--chip-color)", "text-gi-primary");
        expect(chip).not.toHaveClass("text-white");
      },
    );

    it("darkens the image together with the name", () => {
      render(
        <OrientationChip
          name="Radykalizm"
          imageUrl={IMAGE_URL}
          color="#fff176"
        />,
      );

      const image = screen.getByTestId("orientation-chip-image");

      expect(image).toHaveClass("brightness-0");
      expect(image).not.toHaveClass("opacity-20");
    });
  });

  describe("given the quiet look", () => {
    it("outlines the chip and mutes its content", () => {
      render(
        <OrientationChip
          name="Radykalizm"
          imageUrl={IMAGE_URL}
          color="#924747"
          look="quiet"
        />,
      );

      const chip = screen.getByTestId("orientation-chip");

      expect(chip).toHaveClass("border", "border-gi-ash", "text-gi-dark-ash");
      expect(chip).not.toHaveClass("bg-(--chip-color)", "bg-gi-dark-gray");
      expect(screen.getByTestId("orientation-chip-image")).toHaveClass(
        "brightness-0",
        "opacity-20",
      );
    });

    it("does not apply the orientation colour", () => {
      render(
        <OrientationChip name="Radykalizm" color="#924747" look="quiet" />,
      );

      expect(
        screen
          .getByTestId("orientation-chip")
          .style.getPropertyValue("--chip-color"),
      ).toBe("");
    });

    it("looks the same for a light colour", () => {
      render(
        <OrientationChip
          name="Radykalizm"
          imageUrl={IMAGE_URL}
          color="#fff176"
          look="quiet"
        />,
      );

      expect(screen.getByTestId("orientation-chip")).toHaveClass(
        "text-gi-dark-ash",
      );
      expect(screen.getByTestId("orientation-chip-image")).toHaveClass(
        "brightness-0",
        "opacity-20",
      );
    });
  });

  describe("given the neutral look", () => {
    it("renders the name alone, with no image and no colour", () => {
      render(
        <OrientationChip
          name="Liberalizm / Konserwatyzm"
          imageUrl={IMAGE_URL}
          color="#924747"
          look="neutral"
        />,
      );

      const chip = screen.getByTestId("orientation-chip");

      expect(chip).toHaveTextContent("Liberalizm / Konserwatyzm");
      expect(chip).toHaveClass("border", "border-gi-ash", "text-gi-primary");
      expect(chip).not.toHaveClass("bg-(--chip-color)", "bg-gi-dark-gray");
      expect(chip.style.getPropertyValue("--chip-color")).toBe("");
      expect(
        screen.queryByTestId("orientation-chip-image"),
      ).not.toBeInTheDocument();
    });

    it("renders nothing without a name, even with an image", () => {
      const { container } = render(
        <OrientationChip imageUrl={IMAGE_URL} look="neutral" />,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });

  describe("given no image", () => {
    it("renders the name alone", () => {
      render(<OrientationChip name="Radykalizm" color="#924747" />);

      expect(screen.getByText("Radykalizm")).toBeInTheDocument();
      expect(
        screen.queryByTestId("orientation-chip-image"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given an image that fails to load", () => {
    it("renders the name alone, as without an image", () => {
      render(
        <OrientationChip
          name="Radykalizm"
          imageUrl={IMAGE_URL}
          color="#924747"
        />,
      );

      fireEvent.error(screen.getByTestId("orientation-chip-image"));

      expect(screen.getByText("Radykalizm")).toBeInTheDocument();
      expect(
        screen.queryByTestId("orientation-chip-image"),
      ).not.toBeInTheDocument();
      expect(screen.getByTestId("orientation-chip").children).toHaveLength(1);
    });

    it("does so in the quiet look as well", () => {
      render(
        <OrientationChip name="Radykalizm" imageUrl={IMAGE_URL} look="quiet" />,
      );

      fireEvent.error(screen.getByTestId("orientation-chip-image"));

      expect(screen.getByText("Radykalizm")).toBeInTheDocument();
      expect(
        screen.queryByTestId("orientation-chip-image"),
      ).not.toBeInTheDocument();
    });

    it("renders nothing when there is no name either", () => {
      const { container } = render(<OrientationChip imageUrl={IMAGE_URL} />);

      fireEvent.error(screen.getByTestId("orientation-chip-image"));

      expect(container).toBeEmptyDOMElement();
    });

    it("draws an image again when the address changes", () => {
      const { rerender } = render(
        <OrientationChip name="Radykalizm" imageUrl={IMAGE_URL} />,
      );

      fireEvent.error(screen.getByTestId("orientation-chip-image"));
      rerender(
        <OrientationChip
          name="Radykalizm"
          imageUrl="https://example.com/other.svg"
        />,
      );

      expect(screen.getByTestId("orientation-chip-image")).toHaveAttribute(
        "src",
        "https://example.com/other.svg",
      );
    });
  });

  describe("given no name", () => {
    it.each([undefined, "", "   "])(
      "renders the image alone for %j",
      (name) => {
        render(<OrientationChip name={name} imageUrl={IMAGE_URL} />);

        const chip = screen.getByTestId("orientation-chip");

        expect(chip).toHaveTextContent("");
        expect(chip.querySelector("span")).toBeNull();
        expect(
          screen.getByTestId("orientation-chip-image"),
        ).toBeInTheDocument();
      },
    );

    it("renders nothing when there is no image either", () => {
      const { container } = render(<OrientationChip name=" " />);

      expect(container).toBeEmptyDOMElement();
    });

    it("renders nothing for a name that is not a string", () => {
      const { container } = render(
        <OrientationChip name={42 as unknown as string} />,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });

  describe("given an orientation without a name", () => {
    it("shows the image alone", () => {
      const { name, imageUrl, color } = createOrientation(
        "radicalism",
        undefined,
        {
          imageUrl: IMAGE_URL,
          color: "#47924c",
        },
      );

      render(<OrientationChip name={name} imageUrl={imageUrl} color={color} />);

      const chip = screen.getByTestId("orientation-chip");

      expect(chip).toHaveTextContent("");
      expect(chip.querySelector("span")).toBeNull();
      expect(screen.getByTestId("orientation-chip-image")).toHaveAttribute(
        "src",
        IMAGE_URL,
      );
    });
  });

  describe("given a long name", () => {
    it("truncates it and keeps the full text for assistive technology", () => {
      render(<OrientationChip name={LONG_NAME} />);

      const name = screen.getByText(LONG_NAME);

      expect(name).toHaveClass("truncate");
      expect(screen.getByTestId("orientation-chip")).toHaveClass(
        "w-full",
        "min-w-0",
      );
    });
  });

  describe("given a second name", () => {
    it("names both, each in its own box, the name first", () => {
      renderWithI18n(
        <OrientationChip
          name="Liberalizm"
          secondName="Konserwatyzm"
          look="neutral"
        />,
      );

      const pair = screen.getByTestId("orientation-chip-name-pair");

      expect(screen.getByTestId("orientation-chip")).toContainElement(pair);
      expect(pair.textContent).toBe("Liberalizm / Konserwatyzm");
      expect(screen.getByText("Liberalizm")).toHaveClass("truncate");
      expect(screen.getByText("Konserwatyzm")).toHaveClass("truncate");
    });

    it("writes the second name on a single line", () => {
      renderWithI18n(
        <OrientationChip name="Liberalizm" secondName={" Konser\nwatyzm  "} />,
      );

      expect(screen.getByText("Konser watyzm")).toBeInTheDocument();
    });

    it.each([undefined, "", "   "])(
      "renders the name alone for a second name of %j",
      (secondName) => {
        render(<OrientationChip name="Liberalizm" secondName={secondName} />);

        expect(screen.getByTestId("orientation-chip").textContent).toBe(
          "Liberalizm",
        );
        expect(
          screen.queryByTestId("orientation-chip-name-pair"),
        ).not.toBeInTheDocument();
      },
    );

    it("does not show the second name without a name", () => {
      const { container } = render(
        <OrientationChip secondName="Konserwatyzm" look="neutral" />,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });

  describe("given a short name", () => {
    it("renders it next to the name, to be shown on a narrow chip", () => {
      render(<OrientationChip name="Radykalizm" shortName="Rad." />);

      const chip = screen.getByTestId("orientation-chip");
      const shortName = screen.getByTestId("orientation-chip-short-name");

      expect(chip).toContainElement(shortName);
      expect(shortName).toHaveTextContent(/^Rad\.$/);
      expect(shortName).toHaveAttribute("aria-hidden", "true");
      expect(screen.getByText("Radykalizm")).toHaveClass(
        "@max-[240px]:sr-only",
      );
    });

    it("writes the short name on a single line", () => {
      render(<OrientationChip name="Radykalizm" shortName={"  Ra\ndyk. "} />);

      expect(
        screen.getByTestId("orientation-chip-short-name").textContent,
      ).toBe("Ra dyk.");
    });

    it.each([undefined, "", "   "])(
      "renders the name alone for a short name of %j",
      (shortName) => {
        render(<OrientationChip name="Radykalizm" shortName={shortName} />);

        expect(screen.getByTestId("orientation-chip").textContent).toBe(
          "Radykalizm",
        );
        expect(
          screen.queryByTestId("orientation-chip-short-name"),
        ).not.toBeInTheDocument();
      },
    );

    it("does not show the short name without a name", () => {
      render(<OrientationChip imageUrl={IMAGE_URL} shortName="Rad." />);

      expect(screen.getByTestId("orientation-chip")).toHaveTextContent("");
      expect(
        screen.queryByTestId("orientation-chip-short-name"),
      ).not.toBeInTheDocument();
    });
  });

  describe("given a name with line breaks", () => {
    it("collapses it into one line", () => {
      render(<OrientationChip name={"  Radykalizm\n\nspołeczny "} />);

      expect(screen.getByTestId("orientation-chip").textContent).toBe(
        "Radykalizm społeczny",
      );
    });
  });

  describe("interaction", () => {
    it("is never interactive", () => {
      render(
        <OrientationChip
          name="Radykalizm"
          imageUrl={IMAGE_URL}
          color="#924747"
        />,
      );

      const chip = screen.getByTestId("orientation-chip");

      expect(screen.queryByRole("button")).not.toBeInTheDocument();
      expect(screen.queryByRole("link")).not.toBeInTheDocument();
      expect(chip).not.toHaveAttribute("tabindex");
    });
  });
});

describe("<OrientationChip />", () => {
  describe("given an image that is a glyph", () => {
    it("draws it whole in the place of the icon, at its own size", () => {
      render(<OrientationChip name="Progresywizm" imageUrl={GLYPH_ADDRESS} />);

      expect(screen.getByTestId("orientation-chip-image")).toHaveClass(
        "size-8",
        "object-scale-down",
      );
      expect(screen.getByTestId("orientation-chip-image")).not.toHaveClass(
        "object-cover",
      );
    });
  });

  describe("given an image that is a picture", () => {
    it("lets it cover the place of the icon", () => {
      render(
        <OrientationChip
          name="Społeczny patriota"
          imageUrl={PORTRAIT_ADDRESS}
        />,
      );

      expect(screen.getByTestId("orientation-chip-image")).toHaveClass(
        "object-cover",
      );
    });

    it("draws it as a disc with no margin on the side of the name, so the gap of the chip stays", () => {
      render(
        <OrientationChip
          name="Samoobrona Rzeczpospolitej Polskiej"
          imageUrl={PORTRAIT_ADDRESS}
        />,
      );

      const image = screen.getByTestId("orientation-chip-image");

      expect(screen.getByTestId("orientation-chip")).toHaveClass("gap-2");
      expect(image).toHaveClass("-ml-2", "size-7", "rounded-full");
      expect(image.className).not.toMatch(/(^|\s)-m[xr]-/);
    });

    it("does not darken it on a light colour", () => {
      render(
        <OrientationChip
          name="Społeczny patriota"
          imageUrl={PORTRAIT_ADDRESS}
          color="#fff176"
        />,
      );

      expect(screen.getByTestId("orientation-chip-image")).not.toHaveClass(
        "brightness-0",
      );
    });
  });

  describe("given an avatar", () => {
    const avatar: AvatarValue = {
      kind: "drawing",
      config: AVATAR_IDENTITIES[0].config,
    };

    it("draws the avatar beside the name instead of the image", () => {
      render(
        <OrientationChip
          name="Międzynarodowy socjalista"
          imageUrl={IMAGE_URL}
          color="#945BA4"
          avatar={avatar}
        />,
      );

      expect(screen.getByTestId("orientation-chip-avatar")).toBeTruthy();
      expect(screen.getByTestId("avatar-renderer")).toHaveClass("size-7");
      expect(screen.queryByTestId("orientation-chip-image")).toBeNull();
    });

    it("mutes it in the quiet look", () => {
      render(<OrientationChip name="X" avatar={avatar} look="quiet" />);

      expect(screen.getByTestId("orientation-chip-avatar")).toHaveClass(
        "opacity-40",
        "grayscale",
      );
    });

    it("draws it alone, without a name", () => {
      render(<OrientationChip avatar={avatar} />);

      expect(screen.getByTestId("avatar-renderer")).toBeTruthy();
    });

    it("leaves it out in the neutral look", () => {
      render(<OrientationChip name="Remis" avatar={avatar} look="neutral" />);

      expect(screen.queryByTestId("avatar-renderer")).toBeNull();
    });
  });
});
