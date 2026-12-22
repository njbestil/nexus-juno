import OpenAI from "openai";
import { spawn } from "node:child_process";
import { tmpdir } from "node:os";

export function configure(env, transport) {
  const provider = env.AI_PROVIDER ?? "codex";
  if (!["codex", "openai"].includes(provider))
    throw Error("Invalid AI_PROVIDER");
  const port = Number(env.PORT ?? 4180);
  if (!Number.isInteger(port) || port < 1 || port > 65535)
    throw Error("Invalid PORT");
  const local = "http://127.0.0.1:" + port;
  const origin = env.APP_ORIGIN || env.RENDER_EXTERNAL_URL || local;
  const hosted = origin !== local;
  const url = new URL(origin);
  if (
    hosted &&
    (url.protocol !== "https:" ||
      url.origin !== origin ||
      provider !== "openai")
  )
    throw Error("Hosted mode requires an HTTPS origin and AI_PROVIDER=openai");
  if (hosted && (!env.APP_PASSWORD || env.APP_PASSWORD.length < 20))
    throw Error("Set a strong APP_PASSWORD of at least 20 characters");
  const config = {
    port,
    origin,
    host: url.host,
    bind: hosted ? "0.0.0.0" : "127.0.0.1",
    password: hosted ? env.APP_PASSWORD : null,
  };
  if (provider === "codex") return { ...config, answer: codex };
  if (!env.OPENAI_API_KEY?.trim() || !env.OPENAI_MODEL?.trim())
    throw Error("OpenAI requires OPENAI_API_KEY and OPENAI_MODEL");
  const client = new OpenAI({
    apiKey: env.OPENAI_API_KEY,
    baseURL: "https://api.openai.com/v1",
    timeout: 90000,
    maxRetries: 0,
    fetch: transport ?? globalThis.fetch,
  });
  return {
    ...config,
    async answer(prompt) {
      const result = await client.responses.create({
        model: env.OPENAI_MODEL,
        input: prompt,
        store: false,
        max_output_tokens: 2500,
      });
      if (result.status !== "completed" || !result.output_text?.trim())
        throw Error("No complete answer");
      return result.output_text.trim();
    },
  };
}
async function codex(prompt) {
  return await new Promise((resolve, reject) => {
    const child = spawn(
      "codex",
      [
        "exec",
        "--ignore-user-config",
        "--ephemeral",
        "--disable",
        "shell_tool",
        "--disable",
        "unified_exec",
        "--disable",
        "apps",
        "--disable",
        "multi_agent",
        "-c",
        'web_search="disabled"',
        "--skip-git-repo-check",
        "--sandbox",
        "read-only",
        "-",
      ],
      {
        cwd: tmpdir(),
        windowsHide: true,
        timeout: 90000,
        stdio: ["pipe", "pipe", "ignore"],
      },
    );
    let answer = "";
    child.stdout.setEncoding("utf8").on("data", (s) => (answer += s));
    child.on("error", reject);
    child.stdin.on("error", reject);
    child.on("close", (code) =>
      code === 0 && answer.trim() ? resolve(answer.trim()) : reject(),
    );
    child.stdin.end(prompt);
  });
}
