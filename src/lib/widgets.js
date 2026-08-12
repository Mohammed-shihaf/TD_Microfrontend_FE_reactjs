// Pure widget-list logic - real business rules, independently testable.
export function classifyWidgetCount(count) {
  if (count <= 0) return "empty";
  if (count < 5) return "small";
  if (count < 20) return "medium";
  return "large";
}

export function sortWidgetsByLabel(widgets) {
  return [...widgets].sort((a, b) => a.label.localeCompare(b.label));
}

export function findWidgetById(widgets, id) {
  return widgets.find((w) => w.id === id);
}
