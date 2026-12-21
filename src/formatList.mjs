// Returns the items joined for a sentence, e.g. "a, b and c"; empty or whitespace-only items are skipped.
export const formatList = (items, conjunction = 'and') => {
  const kept = items.filter((item) => item.trim() !== '');
  if (kept.length <= 1) return kept.join('');
  return `${kept.slice(0, -1).join(', ')} ${conjunction} ${kept[kept.length - 1]}`;
};
