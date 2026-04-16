/**
 * Format a timestamp string into a relative time description.
 * e.g. "Just now", "3h ago", "2d ago"
 */
export function formatRelativeTime(ts: string): string {
  const diff = Date.now() - new Date(ts).getTime();
  const h = Math.floor(diff / 3600000);
  const d = Math.floor(diff / 86400000);
  if (h < 1) return 'Just now';
  if (h < 24) return `${h}h ago`;
  return `${d}d ago`;
}

/**
 * Convert a dot-separated action string into a human-readable label.
 * e.g. "user.created" → "User Created"
 */
export function getActionLabel(action: string): string {
  return action
    .split('.')
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join(' ');
}
