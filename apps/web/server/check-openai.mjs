import { configure } from "./providers.mjs";

// Explicit operator check only. Never load application data or log response bodies.
try {
  if (process.env.AI_PROVIDER !== "openai") throw Error("OpenAI mode required");
  const { answer } = configure(process.env);
  await answer("Reply with just OK.");
  console.log("OpenAI Responses returned a completed text response.");
} catch (error) {
  console.error("OpenAI check failed:", error.status ?? error.name);
  process.exitCode = 1;
}
