import { inlineImage } from "./inlineImage";
import { inlineStyleUrls } from "./inlineStyleUrls";

// What an element takes from the page around it, which its copy no longer
// has around it.
const INHERITED_PROPERTIES = [
  "color",
  "font-family",
  "font-size",
  "font-weight",
  "letter-spacing",
  "line-height",
  "text-align",
];

// A copy of an element that needs nothing from the page but its stylesheet:
// what it inherits is written on it, and every image in it - of an `<img>`,
// a mask or a background - is a data URI.
export const createStandaloneClone = async (
  node: HTMLElement,
): Promise<HTMLElement> => {
  const clone = node.cloneNode(true) as HTMLElement;
  const style = getComputedStyle(node);

  for (const property of INHERITED_PROPERTIES) {
    clone.style.setProperty(property, style.getPropertyValue(property));
  }

  const sources = [node, ...node.querySelectorAll<HTMLElement>("*")];
  const copies = [clone, ...clone.querySelectorAll<HTMLElement>("*")];

  await Promise.all(
    sources.map((source, index) =>
      source instanceof HTMLImageElement
        ? inlineImage(source, copies[index] as HTMLImageElement)
        : inlineStyleUrls(source, copies[index]),
    ),
  );

  return clone;
};
