export const snakeCase = (text) =>
  (text.match(/[\p{L}\p{Nd}]+/gu) ?? [])
    .map((word) => word.toLowerCase())
    .join('_');
