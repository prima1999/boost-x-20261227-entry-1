import { readFileSync } from "node:fs";

// Validator for the Boost X daily entry dated 27 December 2026.
// The input file stores four quote post URLs inside one JSON object.
// The output report is deterministic for a fixed input file.

const EXPECTED_COUNT = 4;
const ACCOUNT_HANDLE = "@patriagiwa";
const POST_PATTERN = /^https:\/\/x\.com\/patriagiwa\/status\/(\d+)$/;

function fail(message: string): never {
  throw new Error(message);
}

function loadPosts(path: string): string[] {
  const raw: string = readFileSync(path, "utf8");
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail("POSTS.json must hold one JSON object with a posts field");
  }
  const record = parsed as Record<string, unknown>;
  const posts: unknown = record.posts;
  if (!Array.isArray(posts)) {
    fail("the posts field of POSTS.json must be an array of URLs");
  }
  const urls: string[] = [];
  for (const item of posts) {
    if (typeof item !== "string") {
      fail("every entry in posts must be a string URL");
    }
    urls.push(item);
  }
  return urls;
}

function validatePosts(urls: string[]): string[] {
  if (urls.length !== EXPECTED_COUNT) {
    fail(`expected ${EXPECTED_COUNT} quote post URLs, found ${urls.length}`);
  }
  const ids: string[] = [];
  const seen = new Set<string>();
  for (const url of urls) {
    const match = POST_PATTERN.exec(url);
    if (match === null) {
      fail(`invalid quote post URL: ${url}`);
    }
    const id: string = match[1];
    if (seen.has(id)) {
      fail(`duplicate quote post id: ${id}`);
    }
    seen.add(id);
    ids.push(id);
  }
  return ids;
}

function renderReport(urls: string[], ids: string[]): string {
  const lines: string[] = [];
  lines.push("Boost X daily 20261227 - validated quote posts");
  lines.push(`quote post count: ${urls.length}`);
  for (let index = 0; index < urls.length; index += 1) {
    lines.push(`${index + 1}. ${urls[index]} (post id ${ids[index]})`);
  }
  lines.push(`posting account: ${ACCOUNT_HANDLE}`);
  lines.push("validation status: every quote post URL passed");
  return lines.join("\n") + "\n";
}

function main(): void {
  const path: string = process.argv[2] ?? "POSTS.json";
  const urls: string[] = loadPosts(path);
  const ids: string[] = validatePosts(urls);
  process.stdout.write(renderReport(urls, ids));
}

main();
