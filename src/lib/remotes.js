// Pure remote-registry formatting logic.
export function formatRemoteLabel(remote) {
  return `${remote.name} (${remote.framework})`;
}

export function isEmbeddable(remote) {
  return typeof remote.path === "string" && remote.path.startsWith("/");
}
