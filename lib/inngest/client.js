import { Inngest } from "inngest";

export const inngest = new Inngest({
  id: "fingence", // Unique app ID
  name: "Fingence",
  retryFunction: async (attempt) => ({
    delay: Math.pow(2, attempt) * 1000, // Exponential backoff
    maxAttempts: 2,
  }),
});