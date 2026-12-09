import { PDFArray, PDFName, PDFString, type PDFPage } from "pdf-lib";

export function attachUriLink(page: PDFPage, rect: [number, number, number, number], url: string) {
  const context = page.doc.context;
  const ref = context.register(
    context.obj({
      Type: "Annot",
      Subtype: "Link",
      Rect: rect,
      Border: [0, 0, 0],
      A: {
        Type: "Action",
        S: "URI",
        URI: PDFString.of(url),
      },
    }),
  );
  const key = PDFName.of("Annots");
  const existing = page.node.lookupMaybe(key, PDFArray);
  if (existing) existing.push(ref);
  else page.node.set(key, context.obj([ref]));
}
