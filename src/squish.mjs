// Returns `text` trimmed, with every run of whitespace inside replaced by one space.
export const squish = (text) => text.replace(/\s+/g, ' ').trim();
