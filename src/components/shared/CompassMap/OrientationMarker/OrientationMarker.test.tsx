import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HATCH_CLASS_NAME } from "@/constants/hatch";
import { GLYPH_ADDRESS, PORTRAIT_ADDRESS } from "@/constants/image.fixtures";
import { MOVE_CLASS_NAME } from "@/constants/motion";
import type { NolanPosition } from "@/types/results";
import { AVATAR_IDENTITIES } from "@/utils/avatar/config/avatarIdentities.fixtures";
import { createOrientation } from "@/utils/vitest/createOrientation";
import { OrientationMarker } from "./OrientationMarker";

const at = (x: number, y: number) => ({ x, y }) as NolanPosition;
const liberal = createOrientation("liberal", "Liberał", {
  imageUrl: "https://example.com/liberal.png",
});
const friend = createOrientation("friend", "Rafał", {
  type: "person",
  color: "#00d492",
  imageUrl: "https://example.com/liberal.png",
});

const getDisc = () => screen.getByTestId("nolan-chart-comparison");
const getImage = () => screen.getByTestId("nolan-chart-comparison-image");

describe("<OrientationMarker />", () => {
  it("renders the image at the position, on the shared hatching", () => {
    render(
      <OrientationMarker orientation={liberal} position={at(-0.16, -0.36)} />,
    );

    expect(getDisc().style.getPropertyValue("--nolan-x")).toBe("42%");
    expect(getDisc().style.getPropertyValue("--nolan-y")).toBe("68%");
    expect(getDisc()).toHaveClass(...HATCH_CLASS_NAME.split(" "));
    expect(getImage().querySelector("img")).toHaveAttribute(
      "src",
      liberal.imageUrl,
    );
  });

  it("keeps the image fully on the map at an edge or a corner", () => {
    render(<OrientationMarker orientation={liberal} position={at(1, 1)} />);

    expect(getDisc().style.getPropertyValue("--nolan-x")).toBe("100%");
    expect(getDisc().style.getPropertyValue("--nolan-y")).toBe("0%");
    expect(getDisc()).toHaveClass(
      "left-[clamp(14px,var(--nolan-x),calc(100%-14px))]",
      "top-[clamp(14px,var(--nolan-y),calc(100%-14px))]",
    );
  });

  it("clips the hatched disc to the map's rounded corners", () => {
    render(<OrientationMarker orientation={liberal} position={at(1, 1)} />);

    expect(getDisc().parentElement).toHaveClass(
      "absolute",
      "inset-0",
      "overflow-hidden",
      "rounded-xl",
    );
  });

  describe("given an orientation without an image", () => {
    it("renders a neutral placeholder", () => {
      render(
        <OrientationMarker
          orientation={{ id: "friend", type: "person", name: "Rafał" }}
          position={at(0, 0)}
        />,
      );

      expect(getImage().querySelector("img")).toBeNull();
      expect(getImage()).toHaveClass("bg-gi-dark-gray");
    });

    it("does not throw without an orientation", () => {
      render(<OrientationMarker position={at(0, 0)} />);

      expect(getImage()).toHaveClass("bg-gi-dark-gray");
    });
  });

  describe("given an orientation colour", () => {
    it("applies a safe one behind the image through a custom property", () => {
      render(
        <OrientationMarker
          orientation={{ ...liberal, color: "#123456" }}
          position={at(0, 0)}
        />,
      );

      expect(getImage()).toHaveClass("bg-(--nolan-color)");
      expect(getImage().style.getPropertyValue("--nolan-color")).toBe(
        "#123456",
      );
    });

    it("ignores an unsafe one", () => {
      render(
        <OrientationMarker
          orientation={{
            id: "friend",
            type: "person",
            name: "Rafał",
            color: "url(x)",
          }}
          position={at(0, 0)}
        />,
      );

      expect(getImage()).toHaveClass("bg-gi-dark-gray");
      expect(getImage().style.getPropertyValue("--nolan-color")).toBe("");
    });
  });

  it("leaves the mark empty when the image fails to load, as without an image", () => {
    render(<OrientationMarker orientation={liberal} position={at(0, 0)} />);

    fireEvent.error(getImage().querySelector("img") as HTMLImageElement);

    expect(getImage().querySelector("img")).toBeNull();
    expect(getImage()).toHaveClass("[&>[aria-hidden=true]]:hidden");
    expect(
      getImage().querySelectorAll(":scope > [aria-hidden=true]"),
    ).toHaveLength(getImage().children.length);
  });
});

describe("<OrientationMarker />", () => {
  describe("given an orientation whose image is a glyph", () => {
    it("draws it whole on the marker, at its own size", () => {
      render(
        <OrientationMarker
          orientation={{ ...liberal, imageUrl: GLYPH_ADDRESS }}
          position={at(0, 0)}
        />,
      );

      expect(getImage()).toHaveClass("[&>img]:object-scale-down");
    });
  });

  describe("given an orientation whose image is a picture", () => {
    it("lets it cover the marker", () => {
      render(
        <OrientationMarker
          orientation={{ ...liberal, imageUrl: PORTRAIT_ADDRESS }}
          position={at(0, 0)}
        />,
      );

      expect(getImage()).not.toHaveClass("[&>img]:object-scale-down");
    });
  });

  describe("when the compared position changes", () => {
    it("moves the marker there, and fades it in when it appears", () => {
      render(<OrientationMarker orientation={liberal} position={at(0, 0)} />);

      expect(getDisc()).toHaveClass(...MOVE_CLASS_NAME.split(" "));
    });
  });

  it("draws an orientation's avatar in the marker, in place of its image", () => {
    render(
      <OrientationMarker
        orientation={{
          ...liberal,
          avatar: {
            kind: "drawing" as const,
            config: AVATAR_IDENTITIES[0].config,
          },
        }}
        position={at(0.5, 0.5)}
      />,
    );

    expect(getImage()).toHaveClass("size-6", "rounded-full");
    expect(
      getImage().querySelector("[data-testid=avatar-renderer]"),
    ).toBeTruthy();
  });

  describe("given a friend", () => {
    it("draws the person glyph on the friend's tint, not their image", () => {
      render(<OrientationMarker orientation={friend} position={at(0, 0)} />);

      expect(getImage().querySelector("img")).toBeNull();
      expect(getImage()).toHaveStyle({ "--nolan-color": "#00d492" });
    });
  });

  describe("given the halo layer", () => {
    it("draws the hatched disc alone", () => {
      render(
        <OrientationMarker
          orientation={liberal}
          position={at(0, 0)}
          layer="halo"
        />,
      );

      expect(getDisc()).toBeEmptyDOMElement();
    });
  });

  describe("given the marker layer", () => {
    it("draws the image alone, where the marker layout put it", () => {
      render(
        <OrientationMarker
          orientation={liberal}
          position={at(0, 0)}
          markerPosition={at(0.5, 0)}
          layer="marker"
        />,
      );

      const marker = screen.getByTestId("nolan-chart-comparison-marker");

      expect(screen.queryByTestId("nolan-chart-comparison")).toBeNull();
      expect(marker.style.getPropertyValue("--nolan-x")).toBe("75%");
      expect(marker).toContainElement(getImage());
    });
  });

  describe("given a side whose region the map draws", () => {
    it("leaves out the halo and draws the image alone on its point", () => {
      render(
        <OrientationMarker
          orientation={friend}
          position={at(0, 0)}
          hasHalo={false}
        />,
      );

      expect(screen.queryByTestId("nolan-chart-comparison")).toBeNull();
      expect(
        screen.getByTestId("nolan-chart-comparison-marker"),
      ).toContainElement(getImage());
    });

    it("draws nothing on the halo layer", () => {
      const { container } = render(
        <OrientationMarker
          orientation={friend}
          position={at(0, 0)}
          layer="halo"
          hasHalo={false}
        />,
      );

      expect(container).toBeEmptyDOMElement();
    });
  });
});
