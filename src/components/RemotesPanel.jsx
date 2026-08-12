import PropTypes from "prop-types";
import { formatRemoteLabel, isEmbeddable } from "../lib/remotes";

export default function RemotesPanel({ remotes }) {
  return (
    <div>
      <h2>Embeddable remotes</h2>
      <ul>
        {remotes.filter(isEmbeddable).map((r) => (
          <li key={r.name}>{formatRemoteLabel(r)}</li>
        ))}
      </ul>
    </div>
  );
}

RemotesPanel.propTypes = {
  remotes: PropTypes.arrayOf(
    PropTypes.shape({ name: PropTypes.string, path: PropTypes.string, framework: PropTypes.string })
  ).isRequired,
};
