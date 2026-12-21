// Returns `text` with its first character in upper case, the rest unchanged.
export const capitalize = (text) => {
  const [first = ''] = text;
  return first.toUpperCase() + text.slice(first.length);
};
