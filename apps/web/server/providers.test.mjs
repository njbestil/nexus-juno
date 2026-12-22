import test from "node:test";
import assert from "node:assert/strict";
import { configure } from "./providers.mjs";
import { retrieve } from "./knowledge.mjs";

test("Captain selection scopes unqualified questions to Neil's documents", () => {
  const { sources } = retrieve("What have you built?", "What have you built?", "", "Captain");
  assert.deepEqual(new Set(sources.map(s => s.path)), new Set([
    "captain/about.md", "captain/faq.md", "captain/cv/Neil_Bestil_Master_CV.docx",
  ]));
  assert.ok(sources.some(s => s.text.includes("njbestil.github.io/nj-portfolio/")));
});
const api = {
  AI_PROVIDER: "openai",
  OPENAI_API_KEY: "test-only",
  OPENAI_MODEL: "test-model",
};
test("defaults to loopback and refuses unsafe or missing configuration", () => {
  assert.equal(configure({}).bind, "127.0.0.1");
  for (const settings of [
    { AI_PROVIDER: "invalid" },
    { AI_PROVIDER: "openai" },
    { APP_ORIGIN: "https://example.org" },
    { ...api, APP_ORIGIN: "https://example.org" },
    { ...api, APP_PASSWORD: "x".repeat(25), APP_ORIGIN: "http://example.org" },
  ])
    assert.throws(() => configure(settings));
});
test("Render uses the assigned HTTPS URL and port with authentication", () => {
  const env = { ...api, RENDER_EXTERNAL_URL: "https://example.onrender.com", PORT: "10000" };
  assert.throws(() => configure(env), /APP_PASSWORD/);
  const hosted = { ...env, APP_PASSWORD: "x".repeat(25) };
  const config = configure(hosted);
  assert.equal(config.bind, "0.0.0.0");
  assert.equal(config.port, 10000);
  assert.equal(config.host, "example.onrender.com");
  assert.equal(configure({ ...hosted, APP_ORIGIN: "https://example.org" }).host, "example.org");
});
test("hosted SDK sends evidence to Responses and extracts cited text", async () => {
  const config = configure(
    { ...api, APP_PASSWORD: "x".repeat(25), APP_ORIGIN: "https://example.org" },
    async (url, options) => {
      assert.equal(String(url), "https://api.openai.com/v1/responses");
      const body = JSON.parse(options.body);
      assert.equal(body.store, false);
      assert.equal(body.input, "question and evidence");
      assert.equal(body.model, api.OPENAI_MODEL);
      return Response.json({
        object: "response",
        status: "completed",
        output: [
          {
            type: "message",
            role: "assistant",
            content: [
              { type: "output_text", text: "Answer [1]", annotations: [] },
            ],
          },
        ],
      });
    },
  );
  assert.equal(config.host, "example.org");
  assert.equal(await config.answer("question and evidence"), "Answer [1]");
});
test("an incomplete response fails without switching providers", async () => {
  const config = configure(api, async () =>
    Response.json({ object: "response", status: "incomplete", output: [] }),
  );
  await assert.rejects(config.answer("question"), /No complete/);
});

test("Captain includes the public CV and profile for career questions", () => {
  const { sources } = retrieve("tell me about neil joseph");
  assert.equal(sources[0].path, "captain/about.md");
  assert.match(sources[0].text, /Neil Joseph Bestil/);
  assert.ok(sources.some(s => s.path === "captain/faq.md"));
  const cv = sources.filter(s => s.path.endsWith("Master_CV.docx")).map(s => s.text).join(" ");
  assert.match(cv, /University of San Carlos/);
  assert.match(cv, /Visa status:/i);
  assert.match(cv, /@/);
  const followUp = retrieve("what did he study?", "what did he study?", "Neil Bestil");
  assert.ok(followUp.sources.some(s => s.path.startsWith("captain/")));
  assert.ok(!retrieve("B2B portal status").sources.some(s => s.path.startsWith("captain/")));
});
