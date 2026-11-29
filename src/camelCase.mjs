const capitalize = (word) => word.replace(/^./u, (first) => first.toUpperCase());

export const camelCase = (text) =>
  (text.match(/[\p{L}\p{Nd}]+/gu) ?? [])
    .map((word) => word.toLowerCase())
    .map((word, index) => (index === 0 ? word : capitalize(word)))
    .join('');
