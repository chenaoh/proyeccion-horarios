const URL_PATTERN = /https?:\/\/[^\s<>"')\]]+/gi;

export function splitSupportMaterial(raw: string): { text: string; links: string[] } {
  const links: string[] = [];
  const without = raw.replace(URL_PATTERN, (match) => {
    links.push(match.replace(/[.,;:)]+$/g, ""));
    return "";
  });
  const text = without
    .replace(/[ \t]+\n/g, "\n")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return { text, links: [...new Set(links)] };
}
