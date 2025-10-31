import { defineConfig } from 'mastra';

export default defineConfig({
  ai: {
    openai: process.env.OPENAI_API_KEY
  },
  tools: {
    // We'll define our movie search tool here
  }
});
