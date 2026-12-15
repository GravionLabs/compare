// A character is what a person sees: a grapheme cluster, so an emoji or a letter with a combining accent counts once.
const graphemes = (text) => [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(text)];

// Fills the end of `text` with `fill` until it is `width` characters long; a longer text comes back unchanged.
export const padEnd = (text, width, fill = ' ') => {
  const fillCharacters = graphemes(fill);
  if (fillCharacters.length !== 1) {
    throw new RangeError('fill must be exactly one character');
  }
  const missing = width - graphemes(text).length;
  if (missing <= 0) {
    return text;
  }
  const padded = text + fill.repeat(missing);
  // Each fill must stay its own character: a fill that merges with the text or with its repeats gives fewer characters than `width`.
  if (graphemes(padded).length !== width) {
    throw new RangeError('fill must stay one separate character');
  }
  return padded;
};
