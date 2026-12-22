export const config = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || "/api",
} as const;

export const AI_MODELS = [
  {
    value: "mixtral",
    label: "Mixtral",
    modelId: "mistralai/mistral-small-24b",
    color: "#f97316",
  },
  {
    value: "cohere",
    label: "Cohere",
    modelId: "command-a-03-2025",
    color: "#8b5cf6",
  },
  {
    value: "mistral",
    label: "Mistral",
    modelId: "mistralai/mistral-nemo",
    color: "#3b82f6",
  },
  {
    value: "openrouter",
    label: "OpenRouter",
    modelId: "meta-llama/llama-3.1-8b",
    color: "#10b981",
  },
] as const;

export const PROMPT_PRESETS = [
  {
    label: "Reverse Linked List",
    prompt:
      "Implement an in-place iterative algorithm to reverse a singly linked list in O(n) time and O(1) space. Include edge-case handling for empty and single-node lists.",
  },
  {
    label: "SQL Query Optimization",
    prompt:
      "Optimize a PostgreSQL query joining orders (50M rows) and customers (2M rows) where filtering by created_at >= NOW() - INTERVAL '30 days' triggers a sequential scan.",
  },
  {
    label: "Rate Limiter Design",
    prompt:
      "Write a thread-safe, in-memory token bucket rate limiter in TypeScript or Python supporting per-user burst limits and automatic token refill without background threads.",
  },
] as const;
