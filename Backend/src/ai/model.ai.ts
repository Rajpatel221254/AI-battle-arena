import { ChatGoogle } from "@langchain/google";
import { ChatCohere } from "@langchain/cohere";
import { ChatOpenRouter } from "@langchain/openrouter";
import config from "../config/config.js";

export const gemini = new ChatGoogle({
  model: "gemini-3.5-flash-lite",
  apiKey: config.GEMINI_API_KEY,
  temperature: 0.2,
});

export const openrouter = new ChatOpenRouter({
  model: "meta-llama/llama-3.1-8b-instruct",
  apiKey: config.OPENROUTER_API_KEY,
  temperature: 0.7,
});

export const mistral = new ChatOpenRouter({
  model: "mistralai/mistral-nemo",
  apiKey: config.OPENROUTER_API_KEY,
  temperature: 0.7,
});

export const cohere = new ChatCohere({
  model: "command-a-03-2025",
  apiKey: config.COHERE_API_KEY,
  temperature: 0.7,
});

export const mixtral = new ChatOpenRouter({
  model: "mistralai/mistral-small-24b-instruct-2501",
  apiKey: config.OPENROUTER_API_KEY,
  temperature: 0.7,
});
