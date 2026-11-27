/**
 * Serialize structured data for an inline <script type="application/ld+json">.
 *
 * JSON.stringify leaves `<` untouched, so a value containing `</script>`
 * closes the element and the remainder is parsed as HTML. Escaping `<` as a
 * JSON unicode escape keeps the value inert while `JSON.parse` still reads it
 * back unchanged.
 */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
