export const capitalize = (text) => {
  if (text === '') return text;
  const first = String.fromCodePoint(text.codePointAt(0));
  return first.toUpperCase() + text.slice(first.length);
};
