// Returns the words of `text` in reverse order, joined by one space; runs of whitespace separate words and leading or trailing whitespace is dropped.
export const reverseWords = (text) => text.split(/\s+/).filter((word) => word !== '').reverse().join(' ');
