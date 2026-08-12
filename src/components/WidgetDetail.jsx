import PropTypes from "prop-types";

export default function WidgetDetail({ widget }) {
  if (!widget) return <p>Select a widget to see details.</p>;
  return (
    <div>
      <h3>{widget.label}</h3>
      <p>id: {widget.id}</p>
    </div>
  );
}

WidgetDetail.propTypes = {
  widget: PropTypes.shape({ id: PropTypes.number, label: PropTypes.string }),
};
