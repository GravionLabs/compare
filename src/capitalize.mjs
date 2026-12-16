export function capitalize(text) {
  if (text.length === 0) return text;
  const first = String.fromCodePoint(text.codePointAt(0));
  return first.toUpperCase() + text.slice(first.length);
}
