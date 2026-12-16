export function formatList(items, conjunction = "and") {
  const kept = items.filter((item) => item.trim() !== "");
  if (kept.length <= 1) return kept[0] ?? "";
  return `${kept.slice(0, -1).join(", ")} ${conjunction} ${kept.at(-1)}`;
}
