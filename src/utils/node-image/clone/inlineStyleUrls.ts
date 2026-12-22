import { getCssUrls } from "../getCssUrls";
import { readUrlAsDataUri } from "../readUrlAsDataUri";

// The properties an element of the app has an image in.
const PROPERTIES = ["background-image", "mask-image"];

// Writes on the copy of an element the images its style names, as data URIs:
// an SVG drawn as an image may load nothing by address. An image that cannot
// be read is left as it is, and is not drawn.
export const inlineStyleUrls = async (
  source: Element,
  copy: HTMLElement | SVGElement,
): Promise<void> => {
  const style = getComputedStyle(source);

  for (const property of PROPERTIES) {
    let value = style.getPropertyValue(property);

    for (const url of getCssUrls(value)) {
      const dataUri = url.startsWith("data:")
        ? undefined
        : await readUrlAsDataUri(url);

      if (dataUri) {
        value = value.replace(url, dataUri);
        copy.style.setProperty(property, value);
      }
    }
  }
};
