import PropTypes from "prop-types";
import { sortWidgetsByLabel } from "../lib/widgets";

export default function WidgetList({ widgets, selectedId, onSelect }) {
  const sorted = sortWidgetsByLabel(widgets);
  return (
    <ul>
      {sorted.map((w) => (
        <li key={w.id}>
          <button onClick={() => onSelect(w.id)} aria-pressed={w.id === selectedId}>
            {w.label}
          </button>
        </li>
      ))}
    </ul>
  );
}

WidgetList.propTypes = {
  widgets: PropTypes.arrayOf(PropTypes.shape({ id: PropTypes.number, label: PropTypes.string })).isRequired,
  selectedId: PropTypes.number,
  onSelect: PropTypes.func.isRequired,
};
