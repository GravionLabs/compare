export function capitalize(text) {
  if (text === '') return text;
  const [first] = text;
  return first.toUpperCase() + text.slice(first.length);
}
