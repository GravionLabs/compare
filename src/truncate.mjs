export const truncate = (text, max) =>
  text.length <= max ? text : `${text.slice(0, Math.max(0, max - 1))}…`;
