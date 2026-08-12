import { useEffect, useState } from "react";
import WidgetList from "./components/WidgetList";
import WidgetDetail from "./components/WidgetDetail";
import RemotesPanel from "./components/RemotesPanel";
import { findWidgetById, classifyWidgetCount } from "./lib/widgets";

// Micro-Frontend shell (standalone): fetches widgets + the remotes
// registry from the TD_Microfrontend_BE_nodejs backend. In the
// connected repo, this shell also embeds the Angular remote live via
// <iframe src="/angular-remote/">.
export default function App() {
  const [widgets, setWidgets] = useState([]);
  const [remotes, setRemotes] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    fetch("/api/widgets").then((r) => r.json()).then((d) => setWidgets(d.widgets)).catch(() => {});
    fetch("/api/remotes").then((r) => r.json()).then((d) => setRemotes(d.remotes)).catch(() => {});
  }, []);

  const selected = findWidgetById(widgets, selectedId);

  return (
    <div>
      <h1>Micro-Frontend Shell (React) — standalone</h1>
      <p>{widgets.length} widgets ({classifyWidgetCount(widgets.length)})</p>
      <WidgetList widgets={widgets} selectedId={selectedId} onSelect={setSelectedId} />
      <WidgetDetail widget={selected} />
      <RemotesPanel remotes={remotes} />
    </div>
  );
}
