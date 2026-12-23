import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renders the LLM cost comparison", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<html lang="ja">/i);
  assert.match(html, /<title>LLM Cost/);
  assert.match(html, /LLM Cost Comparison/);
  assert.match(html, /GPT-6 Astra/);
  assert.match(html, /GPT-6\.2 Astra/);
  assert.match(html, /GPT-6\.2 Sol/);
  assert.match(html, /GPT-6\.2 AstraとGPT-6\.2 SolはStandard・1回の入力272K以下/);
  assert.match(html, /12時間保持はAstra \$20・Sol \$5/);
  assert.match(html, /GPT-6\.1 Terra/);
  assert.match(html, /GPT-6 Sol/);
  assert.match(html, /GPT-6 Luna/);
  assert.match(html, /GPT-6\.3 Astra/);
  assert.match(html, /GPT-6\.3 AstraはStandard・1回の入力272K以下/);
  assert.doesNotMatch(html, /GPT-5/);
  assert.doesNotMatch(html, /GPT-5\.4 Pro/);
  assert.doesNotMatch(html, /GPT-5\.4 mini/);
  assert.doesNotMatch(html, /GPT-5\.4 nano/);
  assert.match(html, /DeepSeek V4 Pro 0813 \(Off-peak\)/);
  assert.match(html, /DeepSeek V4 Pro 0813 \(Peak\)/);
  assert.match(html, /DeepSeek V4\.1 Flash \(Off-peak\)/);
  assert.match(html, /DeepSeek V4\.1 Flash \(Peak\)/);
  assert.match(html, /V4 Proは2026-09-14 13:00 JST以降/);
  assert.match(html, /Claude Opus 5/);
  assert.match(html, /Claude Opus 5\.5/);
  assert.doesNotMatch(html, /Claude (?:Opus|Sonnet|Haiku) 4(?:\D|$)/);
  assert.match(html, /Claude Fable 5\.1/);
  assert.match(html, /Claude Fable 5\.2/);
  assert.match(html, /Muse Ember 1\.1/);
  assert.match(html, /Muse Ember 1\.1はMeta Model APIの通常料金です/);
  assert.match(html, /Muse Ember 1\.0 \(≤200k\/回\)/);
  assert.match(html, /Muse Ember 1\.0 \(&gt;200k\/回\)/);
  assert.match(html, /Claude Sonnet 5/);
  assert.doesNotMatch(html, /Gemini 3\.7 Flash/);
  assert.doesNotMatch(html, /Gemini 3\.6 Flash/);
  assert.doesNotMatch(html, /Gemini 3\.5 Flash-Lite/);
  assert.match(html, /Kimi K3/);
  assert.match(html, /Kimi K3\.1 Pro/);
  assert.match(html, /Kimi K3\.2 Flash/);
  assert.doesNotMatch(html, /Kimi K2/);
  assert.match(html, /Claude Opus 5\.6/);
  assert.match(html, /Claude Sonnet 5\.6/);
  assert.doesNotMatch(html, /Gemini 4 Argon|MiniMax M2\.7/);
  assert.match(html, /Gemini 4 Carbon/);
  assert.match(html, /Gemini 4 Neon/);
  assert.match(html, /gemini-4-neon/);
  assert.match(html, /Gemini 4 Hydrogen/);
  assert.match(html, /Amazon Ergo 1\.0/);
  assert.match(html, /Amazon Ergo 1\.0はAmazon BedrockのStandard・Global cross-Region inferenceの単価です/);
  assert.match(html, /gemini-4-hydrogen/);
  assert.match(html, /Gemini Helium/);
  assert.match(html, /gemini-helium/);
  assert.doesNotMatch(html, /限定提供・導入予定料金/);
  assert.doesNotMatch(html, /Gemini 4 Carbonは有料APIで提供中|Gemini 4 Carbon[^<]*導入料金/);
  assert.doesNotMatch(html, /Carbonの単価は自動更新対象外|一般提供は未確認|終了日は未公表/);
  assert.doesNotMatch(html, /GPT-5\.4/);
  assert.doesNotMatch(html, /Gemini 3\.[56]/);
  assert.doesNotMatch(html, /Qwen3\.6/);
  assert.match(html, /Qwen3\.7 Max/);
  assert.match(html, /Qwen3\.7 Plus/);
  assert.doesNotMatch(html, /Gemini 3\.1 Pro|Gemini 3 Flash|Gemini 3\.1 Flash-Lite/);
  assert.doesNotMatch(html, /gemini-3-flash|gemini-3\.1-/);
  assert.match(html, /MiniMax M4/);
  assert.match(html, /MiniMax M4はPay-as-you-goのAPI料金です/);
  assert.match(html, /MiniMax M3はPay-as-you-goのStandard・1回の入力512K以下の単価です/);
  assert.match(html, /Muse Wonder 1\.0/);
  assert.doesNotMatch(html, /Muse Wonder Full/);
  assert.doesNotMatch(html, /rates-muse-wonder-full/);
  assert.match(html, /Muse Spark 1\.2/);
  assert.match(html, /Muse Spark 1\.3/);
  assert.doesNotMatch(html, /Muse Spark 1\.1/);
  assert.match(html, /Grok 4\.7/);
  assert.doesNotMatch(html, /Grok 4\.3/);
  assert.match(html, /Qwen3\.8 Max/);
  assert.match(html, /Qwen3\.8 Flash/);
  assert.match(html, /GLM-5\.4/);
  assert.match(html, /GLM-5\.3/);
  assert.match(html, /GLM-5\.3 Flash/);
  assert.match(html, /Last updated:/);
  assert.match(html, /タスク単価/);
  assert.match(html, /月額/);
  assert.match(html, /トークン単価/);
  assert.match(html, /100万 tokensあたり/);
  assert.match(html, /未キャッシュ入力/);
  assert.match(html, /キャッシュ書込/);
  assert.match(html, /キャッシュ読込/);
  assert.match(html, /aria-sort="descending"/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/);
});

test("GPT-6.3 and 6.2 entries keep the official four-rate ordering", async () => {
  const data = JSON.parse(await readFile(new URL("../data/pricing.json", import.meta.url), "utf8"));
  for (const id of ["gpt-6.3-astra", "gpt-6.2-astra", "gpt-6.2-sol"]) {
    const matches = data.models.filter((model) => model.id === id);
    assert.equal(matches.length, 1);
    const model = matches[0];
    assert.equal(model.provider, "OpenAI");
    assert.equal(model.source, `https://developers.openai.com/api/docs/models/${id}`);
    assert.ok(Object.values(model.pricing).every((rate) => Number.isFinite(rate) && rate > 0));
  }
});

test("Amazon Ergo entry uses the official AWS pricing page", async () => {
  const data = JSON.parse(await readFile(new URL("../data/pricing.json", import.meta.url), "utf8"));
  const model = data.models.find((entry) => entry.id === "amazon-ergo-1.0");
  assert.equal(model.provider, "Amazon");
  assert.equal(model.source, "https://aws.amazon.com/products/ergo/pricing/");
});

test("MiniMax M4 entry uses the official MiniMax pricing page", async () => {
  const data = JSON.parse(await readFile(new URL("../data/pricing.json", import.meta.url), "utf8"));
  const model = data.models.find((entry) => entry.id === "minimax-m4");
  assert.equal(model.provider, "MiniMax");
  assert.deepEqual(model.pricing, { input: 0.8, output: 3.1, cacheWrite: 0.8, cacheRead: 0.05 });
  assert.ok(!data.models.some((entry) => /^gemini-3(?:\.1)?-/.test(entry.id)));
});

test("Muse Ember 1.1 uses Meta's official standard rates", async () => {
  const data = JSON.parse(await readFile(new URL("../data/pricing.json", import.meta.url), "utf8"));
  const model = data.models.find((entry) => entry.id === "muse-ember-1.1");
  assert.equal(model.provider, "Meta");
  assert.equal(model.source, "https://dev.meta.ai/resources/blog/build-with-muse-ember-1-1");
  assert.deepEqual(model.pricing, { input: 0.07, output: 0.35, cacheWrite: 0.07, cacheRead: 0.002 });
});

test("MiniMax M3 uses the official pay-as-you-go Standard rates up to 512K input", async () => {
  const data = JSON.parse(await readFile(new URL("../data/pricing.json", import.meta.url), "utf8"));
  const model = data.models.find((entry) => entry.id === "minimax-m3");
  assert.equal(model.provider, "MiniMax");
  assert.equal(model.source, "https://platform.minimax.io/docs/guides/pricing-paygo");
  assert.deepEqual(model.pricing, { input: 0.3, output: 1.2, cacheWrite: 0.3, cacheRead: 0.06 });
});

test("daily automatic pricing updates are removed", async () => {
  const { readdir } = await import("node:fs/promises");
  const workflows = await readdir(new URL("../.github/workflows/", import.meta.url));
  assert.deepEqual(workflows, ["deploy-pages.yml"]);
  const pkg = JSON.parse(await readFile(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(pkg.scripts["update:pricing"], undefined);
});

test("GPT-6.3 Astra uses official OpenAI rates and no GPT-5 models remain", async () => {
  const data = JSON.parse(await readFile(new URL("../data/pricing.json", import.meta.url), "utf8"));
  const model = data.models.find((entry) => entry.id === "gpt-6.3-astra");
  assert.deepEqual(model.pricing, { input: 8, output: 40, cacheWrite: 10, cacheRead: 0.4 });
  assert.ok(!data.models.some((entry) => /^gpt-5/.test(entry.id)));
});
