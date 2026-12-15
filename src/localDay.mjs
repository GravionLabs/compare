const twoDigits = (n) => String(n).padStart(2, '0');

// The calendar day of a Date in the local time zone of the process, as YYYY-MM-DD.
export const localDay = (date) =>
  `${String(date.getFullYear()).padStart(4, '0')}-${twoDigits(date.getMonth() + 1)}-${twoDigits(date.getDate())}`;
