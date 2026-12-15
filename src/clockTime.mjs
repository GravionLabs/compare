const twoDigits = (n) => String(n).padStart(2, '0');

// The time of day of a Date on the clock of the machine, as HH:MM (24-hour).
export const clockTime = (date) => `${twoDigits(date.getHours())}:${twoDigits(date.getMinutes())}`;
