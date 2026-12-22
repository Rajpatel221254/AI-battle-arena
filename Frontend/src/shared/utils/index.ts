/**
 * Format a date string into a human-readable format.
 */
export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * Format a date string into compact relative time (e.g. "2h ago", "3d ago").
 */
export function formatRelativeTime(dateStr: string): string {
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diffMs / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

/**
 * Capitalize the first letter of a string.
 */
export function capitalize(str: string): string {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Truncate text to a given length with ellipsis.
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + "…";
}

/**
 * Get the indicator color associated with an AI model.
 */
export function getModelColor(model: string): string {
  const colors: Record<string, string> = {
    mixtral: "#f97316",
    cohere: "#8b5cf6",
    mistral: "#3b82f6",
    openrouter: "#10b981",
  };
  return colors[model] || "#71717a";
}

/**
 * Get winner display text.
 */
export function getWinnerText(winner: string): string {
  if (winner === "tie") return "Tie Evaluation";
  return `${capitalize(winner)} Wins`;
}
