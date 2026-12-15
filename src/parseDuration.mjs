const PATTERN = /^(?:(\d+)d)?(?: *(\d+)h)?(?: *(\d+)m(?!s))?(?: *(\d+)s)?(?: *(\d+)ms)?$/;
const MS_PER_UNIT = [86400000, 3600000, 60000, 1000, 1];

export const parseDuration = (text) => {
  const match = PATTERN.exec(text);
  if (!match || match.slice(1).every((part) => part === undefined)) {
    throw new SyntaxError(`Invalid duration ${JSON.stringify(text)}`);
  }
  return match
    .slice(1)
    .reduce((total, part, index) => total + Number(part ?? 0) * MS_PER_UNIT[index], 0);
};
