export const titleCase = (text) =>
  text
    .split(' ')
    .map((word) => word.toLowerCase().replace(/^./u, (first) => first.toUpperCase()))
    .join(' ');
