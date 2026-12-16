// Returns `text` trimmed, with every run of whitespace inside it replaced by one space.
export const squish = (text) => text.trim().replace(/\s+/g, ' ');
