// Validator for the Boost X 20261227 entry.
// Runs with no arguments by reading POSTS.json beside this file.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ACCOUNT_HANDLE = "@patriagiwa";
const EXPECTED_POST_URLS = [
  "https://x.com/patriagiwa/status/2137583700556873972",
  "https://x.com/patriagiwa/status/2137583850238939646",
  "https://x.com/patriagiwa/status/2137583989338898787",
  "https://x.com/patriagiwa/status/2137584139721470357",
];
const POST_URL_PATTERN = /^https:\/\/x\.com\/patriagiwa\/status\/(\d+)$/;

function failValidation(reason) {
  console.error(`validation failed: ${reason}`);
  process.exit(1);
}

function urlFromPostEntry(entry) {
  if (typeof entry === "string") return entry;
  if (entry !== null && typeof entry === "object") {
    for (const field of ["url", "href", "link", "postUrl"]) {
      if (typeof entry[field] === "string") return entry[field];
    }
  }
  return null;
}

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const dataFilePath = process.argv[2]
  ? resolve(process.cwd(), process.argv[2])
  : join(scriptDirectory, "POSTS.json");

let rawText;
try {
  rawText = readFileSync(dataFilePath, "utf8");
} catch (readError) {
  failValidation(`cannot read data file ${dataFilePath}: ${readError.message}`);
}

let parsedData;
try {
  parsedData = JSON.parse(rawText);
} catch (parseError) {
  failValidation(`data file is not valid JSON: ${parseError.message}`);
}

if (parsedData === null || typeof parsedData !== "object" || Array.isArray(parsedData)) {
  failValidation("data must be an object with a posts array, not a bare array");
}
if (!Array.isArray(parsedData.posts)) {
  failValidation("data.posts must be an array of post entries");
}

const foundUrls = parsedData.posts.map(urlFromPostEntry);
if (foundUrls.length !== 4) {
  failValidation(`expected exactly 4 posts, found ${foundUrls.length}`);
}
for (const candidateUrl of foundUrls) {
  if (candidateUrl === null || !POST_URL_PATTERN.test(candidateUrl)) {
    failValidation(`post URL has an unexpected shape: ${String(candidateUrl)}`);
  }
}
if (new Set(foundUrls).size !== foundUrls.length) {
  failValidation("the four post URLs must all be unique");
}
for (const expectedUrl of EXPECTED_POST_URLS) {
  if (!foundUrls.includes(expectedUrl)) {
    failValidation(`missing expected post URL: ${expectedUrl}`);
  }
}

const reportLines = [
  "Boost X 20261227 validation",
  `account: ${ACCOUNT_HANDLE}`,
  `count: ${EXPECTED_POST_URLS.length}`,
];
EXPECTED_POST_URLS.forEach((postUrl, position) => {
  const numericPostId = POST_URL_PATTERN.exec(postUrl)[1];
  reportLines.push(`post ${position + 1}: ${postUrl} (id: ${numericPostId})`);
});
reportLines.push("status: validation passed");

const reportText = `${reportLines.join("\n")}\n`;
process.stdout.write(reportText);

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR;
if (outputDirectory) {
  try {
    mkdirSync(outputDirectory, { recursive: true });
    writeFileSync(join(outputDirectory, "output.txt"), reportText, "utf8");
  } catch {
    // A failed side write never overrides the stdout result.
  }
}
