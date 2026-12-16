// Fills the start of `text` with `fill` until it is `width` characters long; a text of `width` characters or more comes back unchanged.
export const padStart = (text, width, fill = ' ') => {
  const missing = width - text.length;
  if (missing <= 0) {
    return text;
  }
  return fill.repeat(Math.ceil(missing / fill.length)).slice(0, missing) + text;
};
