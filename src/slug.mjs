const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const GERMAN = {
  ä: 'ae', ö: 'oe', ü: 'ue', Ä: 'Ae', Ö: 'Oe', Ü: 'Ue', ß: 'ss',
};

// A non-string second argument (e.g. the index passed by Array.prototype.map) keeps the dash.
export const slug = (text, separator = '-') => {
  const joiner = typeof separator === 'string' ? separator : '-';
  const sep = escapeRegExp(joiner);
  return text
    .replace(/[äöüÄÖÜß]/g, (c) => GERMAN[c])
    .toLowerCase()
    .replace(/[^\p{L}\p{Nd}]+/gu, () => joiner)
    .replace(new RegExp(`^(?:${sep})+|(?:${sep})+$`, 'g'), '');
};
