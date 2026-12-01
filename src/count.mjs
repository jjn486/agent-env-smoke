// wordCount: counts words separated by runs of whitespace; empty or whitespace-only input yields 0.
export function wordCount(text) {
  const trimmed = String(text).trim();
  return trimmed === '' ? 0 : trimmed.split(/\s+/).length;
}
