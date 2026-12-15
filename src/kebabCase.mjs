export const kebabCase = (text) =>
  (text.match(/[\p{L}\p{Nd}]+/gu) ?? [])
    .map((word) => word.toLowerCase())
    .join('-');
