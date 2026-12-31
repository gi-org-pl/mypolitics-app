import type { Renderer, Tokens } from "marked";

import { escapeXml } from "../text/escapeXml";

// A narrow window shows each row of a table as a block, with the name of the
// column above every value (`data-label`, `LEGAL_DOCUMENT_BODY_CLASS_NAME`).
// A table laid out as blocks is no longer a table to a screen reader, so the
// roles are written out.
export function renderLegalTable(
  this: Renderer,
  { header, rows }: Tokens.Table,
): string {
  const labels = header.map(({ tokens }) =>
    escapeXml(this.parser.parseInline(tokens, this.parser.textRenderer).trim()),
  );
  const headerCells = header.map(
    ({ tokens }) =>
      `<th role="columnheader">${this.parser.parseInline(tokens)}</th>`,
  );
  const bodyRows = rows.map((cells) => {
    const bodyCells = cells.map(
      ({ tokens }, index) =>
        `<td role="cell" data-label="${labels[index]}">${this.parser.parseInline(tokens)}</td>`,
    );

    return `<tr role="row">${bodyCells.join("")}</tr>`;
  });

  return [
    '<table role="table">',
    `<thead role="rowgroup"><tr role="row">${headerCells.join("")}</tr></thead>`,
    `<tbody role="rowgroup">${bodyRows.join("\n")}</tbody>`,
    "</table>\n",
  ].join("\n");
}
