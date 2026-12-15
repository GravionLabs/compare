const wrapParagraph = (paragraph, width) => {
  const lines = [];
  let line = '';
  for (const word of paragraph.split(' ')) {
    if (word === '') continue;
    if (line === '') line = word;
    else if (line.length + 1 + word.length <= width) line += ` ${word}`;
    else {
      lines.push(line);
      line = word;
    }
  }
  if (line !== '') lines.push(line);
  return lines.join('\n');
};

export const wordWrap = (text, width) => {
  if (!(width >= 1)) throw new RangeError(`width must be at least 1, got ${width}`);
  return text.split('\n').map((paragraph) => wrapParagraph(paragraph, width)).join('\n');
};
