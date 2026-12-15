// A word is a run of letters or digits; an apostrophe or a hyphen between two such runs joins them.
const WORD = /[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu;

export const wordCount = (text) => text.match(WORD)?.length ?? 0;
