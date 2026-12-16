export function capitalize(text) {
  const [first = ""] = text;
  return first.toUpperCase() + text.slice(first.length);
}
